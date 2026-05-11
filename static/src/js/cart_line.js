import { patch } from '@web/core/utils/patch';
import { CartLine } from '@website_sale/interactions/cart_line'; // Path to original file
import { Interaction } from '@web/public/interaction';
import { browser } from '@web/core/browser/browser';
import { registry } from '@web/core/registry';
import { rpc } from '@web/core/network/rpc';
import { redirect } from '@web/core/utils/urls';
import wSaleUtils from '@website_sale/js/website_sale_utils';


patch(CartLine.prototype, {

    /**
     * @param {Event} ev
     * @param {HTMLElement} currentTargetEl
     */
    async changeQuantity(ev, currentTargetEl) {
        await this._changeQuantity(currentTargetEl);
    },

    /**
     * @param {Event} ev
     * @param {HTMLElement} currentTargetEl
     */
    async incOrDecQuantity(ev, currentTargetEl) {
        console.log("INCREWMMMMMMMMMM")
        const input = currentTargetEl.closest('.css_quantity').querySelector('input.js_quantity');
        const maxQuantity = parseFloat(input.dataset.max || Infinity);
        const oldQuantity = parseFloat(input.value || 0);
        const newQuantity = parseFloat(currentTargetEl.querySelector('i').classList.contains('oi-minus'))
            ? Math.min(Math.max(oldQuantity - 0.1, 0), maxQuantity)
            : Math.min(oldQuantity + 0.1, maxQuantity);
        if (oldQuantity !== newQuantity) {
            input.value = parseFloat(newQuantity);
            await this._changeQuantity(input);
        }
    },

    /**
     * @param {Event} ev
     */
    async deleteProduct(ev) {
        const input = ev.currentTarget.closest('.o_cart_product')
            .querySelector('.css_quantity > input.js_quantity');
        input.value = 0;
        await this._changeQuantity(input);
    },

    async _changeQuantity(input) {
        console.log("CHANGEEEEEEEEEEEE")
        let quantity = parseFloat(input.value || 0);
        if (isNaN(quantity)) quantity = 1.0;
        const lineId = parseFloat(input.dataset.lineId);
        const data = await this.waitFor(rpc('/shop/cart/update', {
            line_id: lineId,
            product_id: parseInt(input.dataset.productId),
            quantity: parseFloat(quantity),
        }));
        console.log(data,"data....")

        if (!data.cart_quantity) {
            // Ensure the last cart removal is recorded.
            browser.sessionStorage.setItem('website_sale_cart_quantity', 0);
            return redirect('/shop/cart');
        }
        input.value = parseFloat(data.quantity);
        this.el.querySelectorAll(`.js_quantity[data-line-id="${lineId}"]`).forEach(input =>
            input.value = parseFloat(data.quantity)
        );

        const cart = this.el.closest('#shop_cart');
        // `updateCartNavBar` regenerates the cart lines and `updateQuickReorderSidebar`
        // regenerates the quick reorder products, so we need to stop and start interactions
        // to make sure the regenerated cart lines and reorder products are properly handled.
        this.services['public.interactions'].stopInteractions(cart);
        wSaleUtils.updateCartNavBar(data);
        wSaleUtils.updateQuickReorderSidebar(data);
        this.services['public.interactions'].startInteractions(cart);
        wSaleUtils.showWarning(data.warning);
        // Propagate the change to the express checkout forms.
        this.env.bus.trigger('cart_amount_changed', [data.amount, data.minor_amount]);
    }
})