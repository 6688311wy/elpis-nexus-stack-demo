const { serverStart } = require('@6688311wy/elpis');

// 启动elpis服务
const app = serverStart({
    name: 'elpis-nexus-stack-demo',
    homePage: '/view/project-list',
});

// 测试代码
// console.log('middlewares', app.middlewares);
// console.log('routerSchema', app.routerSchema);
// console.log('controller', app.controller);
// console.log('services', app.services);
// console.log('config', app.config);
// console.log('extend-logger', app.logger);
// console.log('extend-demo', app.demo);

