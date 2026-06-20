import { routes } from './routes'

const server = Bun.serve({
    port: 3000,
    routes,
    fetch(req) {
        return new Response("OK")
    }
});

console.log(server.port);