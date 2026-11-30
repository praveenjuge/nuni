import { createCsrfMiddleware, createStart } from "@tanstack/react-start"
import { authkitMiddleware } from "@workos/authkit-tanstack-react-start"

// Registering a start instance turns off Start's default CSRF check on server
// functions, so it is added back, before any session work.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
})

// Keeps the WorkOS session fresh on every dashboard request. Pages decide
// themselves whether they need a signed-in user.
export const startInstance = createStart(() => ({
  requestMiddleware: [csrfMiddleware, authkitMiddleware()],
}))
