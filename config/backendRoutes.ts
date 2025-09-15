const BackendRoutes = {
    base_url: "http://localhost:8000",
    root: "/",
    auth: {
        default: "/api/auth",
        login: "/api/auth/login",
        register: "/api/auth/register",
        me: "/api/auth/me",
    }
}
export default BackendRoutes;