{

    'name': 'Website Decimal Quantity',
    'version': '1.0',
    'application': True,
    'depends': ['base','mail','hr','product','sale','contacts','purchase','website_sale',],
    'data':[
        # 'security/security_groups.xml',
        # 'security/ir.model.access.csv',
        # 'views/sale_order_views.xml',
    ],
'assets': {
            # 'web.assets_backend': [
            #     'website_decimal_quantity/static/src/js/action_manager.js',
            # ],
            'web.assets_frontend': [
           'website_decimal_quantity/static/src/js/website_product_quantity.js',
            # 'website_decimal_quantity/static/src/js/cart_service.js',
            # 'website_decimal_quantity/static/src/js/cart_line.js',
            # 'website_decimal_quantity/static/src/js/checkout.js',
            ],

    }
}
