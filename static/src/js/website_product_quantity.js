import { patch } from "@web/core/utils/patch";
import { WebsiteSale } from '@website_sale/interactions/website_sale';

patch(WebsiteSale.prototype, {
    onChangeQuantity(ev) {
        const input = ev.currentTarget.closest('.input-group').querySelector('input');
        const min = parseFloat(input.dataset.min || 0);
        const max = parseFloat(input.dataset.max || Infinity);
        const previousQty = parseFloat(input.value || 0);
        const quantity = Number(((ev.currentTarget.name === 'remove_one' ? -0.1 : 0.1) + previousQty).toFixed(1));

        console.log(quantity,"quantity")
        const newQty = quantity > min ? (quantity < max ? quantity : max) : min;
        console.log(newQty,"newQty")
        if (newQty !== previousQty) {
            input.value = newQty;

            // Trigger `onChangeAddQuantity`.
            input.dispatchEvent(new Event('change', {bubbles: true}));
            console.log(input,"input")
        }
    }
})