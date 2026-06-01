

import RootLayout from  "./Components/RootLayout";
import HomePage from "./Pages/HomePage";
import UsersPage from  "./Pages/UsersPage";
import LoginPage from "./Pages/LoginPage";
import LibrariesPage from "./Pages/LibrariesPage";
import RequireAdmin from "./Components/RequireAdmin";

import {
     createRootRoute,
     createRoute,
     createRouter,
     createBrowserHistory } from "@tanstack/react-router";  

const rootRoute = createRootRoute({
    component: RootLayout,
});

const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: HomePage,
}); 

const usersRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/users",
    component: () => (
        <RequireAdmin>
            <UsersPage />
        </RequireAdmin>
    ),
}); 

const loginRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/login",
    component: LoginPage,
});

const librariesRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/libraries",
    component: () => (
        <RequireAdmin>
            <LibrariesPage />
        </RequireAdmin>
    ),
});

rootRoute.addChildren([
    homeRoute,
    usersRoute,
    loginRoute,
    librariesRoute,
]);


const router = createRouter({
    routeTree: rootRoute,
    history: createBrowserHistory(),
    defaultErrorComponent: () => <div>Something went wrong</div>,
});

export default router;
