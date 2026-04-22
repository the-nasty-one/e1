import { z } from 'zod'

export const envSchema = z.object({
    api_proxy_change_origin: z.string().optional(),

    // api configurations
    api_version: z.string().optional(), // api version

    // not all api services are available in every environment, but many are shared by more than one app
    attachments_url: z.string().optional(),

    // oidc session configuration
    authority: z.string(), // oidc issuer authority
    beta_opt_in: z.boolean().optional(), // whether or not the session user subscribes to the authenticated app's beta build
    bidlog_url: z.string().optional(),
    cart_url: z.string().optional(),
    client_id: z.string(), // project client id
    client_secret: z.string(), // project secret
    dev_port: z.string().optional().default('1600').transform(Number), // vite dev server port
    epo_url: z.string().optional(),
    eventhub_url: z.string().optional(),
    feedback_url: z.string().optional(),
    identity_url: z.string().optional(),
    lcap_url: z.string().optional(),
    NODE_ENV: z // server environment
        .enum(['development', 'production', 'test'])
        .default('development'),
    notifications_url: z.string().optional(),
    orders_url: z.string().optional(),
    // server configuration
    PORT: z.string().default('1700').transform(Number), // express server port
    pdf_url: z.string().optional(),
    post_logout_redirect_uri: z.string(), // MUST BE EXACT as issuer or auth will fail
    prefab_url: z.string().optional(),
    project: z.string().optional(), // project directory name, used by shared scripts to determine which app to run commands against
    redirect_uri: z.string(), // MUST BE EXACT as issuer or authorization will fail
    redis_host: z.string().optional(), // prod session storage host
    redis_port: z.string().optional().default('6379').transform(Number), // prod session storage port
    redis_secret: z.string(), // session storage secret - must match session password
    reporting_url: z.string().optional(),
    SUPPORTS_BETA_CLAIM: z.string().optional().transform(Boolean), // if true, checks user claims to determine target build path
    scope: z.string(), // project scope
    timekeeper_url: z.string().optional(),
    vistadriver_url: z.string().optional(),
})
