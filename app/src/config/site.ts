export const pages = {
  itemList: {
    routePath: '/',
    id: 'itemList',
    isAdmin: false,
  },
  itemCreate: {
    routePath: '/item/create',
    id: 'itemCreate',
    isAdmin: true,
  },
  admin: {
    routePath: '/admin',
    id: 'admin',
    isAdmin: true,
  },
  itemEdit: {
    routePath: '/admin/edit',
    id: 'itemEdit',
    isAdmin: true,
  },
  cart: {
    routePath: '/cart',
    id: 'cart',
    isAdmin: false,
  },
  confirm: {
    routePath: '/cart/orders',
    id: 'cart',
    isAdmin: false,
  },
};
