# CS Dashboard UI - AI Agent Instructions

## Project Overview
**CS Dashboard** is a React 18 dashboard application for managing government schemes and civil services data. It integrates with a backend API, Keycloak authentication, and Superset analytics dashboards.

**Key Tech Stack:** React 18, Redux (with thunk middleware), Axios, Formik + Yup validation, Ant Design, React Bootstrap, React Router v5

---

## Architecture Patterns

### Redux Store Structure
- **Location:** [src/Components/utils/store/store.js](src/Components/utils/store/store.js)
- **Root Reducer:** [src/Components/utils/Reducers/rootReducers.js](src/Components/utils/Reducers/rootReducers.js)
- Three main reducers: `spinner`, `loginDetails`, `userAccountReducer`
- Uses Redux Thunk for async actions; composed with Redux DevTools for debugging
- **Pattern:** Dispatch `SHOW_SPINNER` and `HIDE_SPINNER` via Axios interceptors to manage loading states globally

### Service Layer Organization
**All HTTP communication goes through [src/Services/CommonServices/](src/Services/CommonServices/):**

1. **ajaxService.js** – Core AJAX methods (`CommonAjaxGetRequestWithParams`, `CommonAjaxPostRequest`, `CommonAjaxRefreshToken`)
2. **axiosLoaderServices.js** – Custom Axios instance with token injection and spinner dispatch
3. **AjaxUrl.js** – Centralized API endpoint constants (400+ endpoints for Masters, Reports, etc.)
4. **ConfigService.js** – Environment-based API URLs (dev, test, prod)
5. **CommonAjaxApiUtils.js** – Advanced utilities (cross-domain storage, error handling)
6. **commonFunctions.js** – 1600+ line utility file with UI components, formatters, and helpers (icons, alignment components, number formatting)

**Master Service Pattern:** Services like `CSActivities.js`, `RoleMaster.js`, `ServiceMaster.js` encapsulate domain logic (GET/POST/PUT/DELETE operations) for specific features.

### Component Structure
- **Functional components with hooks** – All components use `useState`, `useEffect`, and Redux selectors
- **Custom Input Components** – [src/Components/utils/CustomInputs.js](src/Components/utils/CustomInputs.js) provides reusable form controls
- **Form Validation** – Uses Formik + Yup for schema validation on all master data forms
- **Header Pattern** – [src/Components/Header/FormHeader.js](src/Components/Header/FormHeader.js) provides consistent title/navigation bars

### API & URL Configuration
- **Config patterns:** Environment variables controlled in [src/Services/CommonServices/ConfigService.js](src/Services/CommonServices/ConfigService.js)
- **URL Endpoints:** All endpoints defined in [src/Services/CommonServices/AjaxUrl.js](src/Services/CommonServices/AjaxUrl.js) as named constants (prefix with GET/SAVE/UPDATE/DELETE)
- **Token Management:** Bearer token stored in localStorage, injected via Axios request interceptor, refreshed via `REFRESH_TOKEN_URL`

---

## Critical Developer Workflows

### Local Development
```bash
npm start          # Dev server on http://localhost:3000
npm test           # Launch Jest test runner (watch mode)
npm run build      # Production build to /build folder
```

### Debugging & Monitoring
- **Redux DevTools:** Redux DevTools Extension enabled in store setup – inspect state, dispatch actions, time-travel debug
- **Console logging:** Conditional `console.log(res.status)` in ajaxService.js (200 status confirmation)
- **API Testing:** Axios interceptors in [src/App.js](src/App.js) expose request/response lifecycle

### Build & Deployment
- **Standard CRA:** Standard Create React App build pipeline (Webpack, Babel, ESLint)
- **Environment switching:** Comment/uncomment URL blocks in ConfigService.js and UIURLS.js for dev/test/prod

---

## Project-Specific Conventions

### Naming & File Organization
- **Services:** Group by domain (`MasterServices/`, `LoginServices/`, `Reports/`) – one file per master/feature
- **Components:** Nested in folders (e.g., `Header/`, `Home/`) with `.js` files (no .jsx extension)
- **Constants:** All API endpoints as UPPERCASE named exports in AjaxUrl.js (e.g., `GET_ROLE_MST`, `SAVE_SERVICE_MST`)
- **Styles:** Split into feature-specific CSS files (e.g., `Sidebar.css`, `LandingPage.css`) alongside global `csdash.css`

### Data Flow Pattern
1. **Component dispatches Redux action** → 
2. **Action calls Master Service** → 
3. **Master Service calls CommonAjaxGetRequestWithParams or axiosLoaderServices** → 
4. **Response updates Redux state** → 
5. **Component re-renders via useSelector**

### Error Handling & User Feedback
- **Sweetalert2:** Used for success/error dialogs via `Sweetalert()` function in commonFunctions.js
- **Toast notifications:** `ToastContainer` from react-toastify in RouteShield
- **API errors:** Centralized in `failureResponse()` (ajaxService.js) – logs to Sweetalert
- **Session handling:** Cross-domain storage via [cross-domain-storage](https://www.npmjs.com/package/cross-domain-storage) for shared session state

### Form & Data Validation Patterns
- **Formik integration:** All master forms use Formik for state management + Yup schemas
- **Custom validators:** See commonFunctions.js for custom formatters (INR conversion, currency alignment)
- **Rich text editing:** TinyMCE for WYSIWYG content via @tinymce/tinymce-react
- **File uploads:** Excel handling via `sheetjs-style` and `xlsx-populate` for bulk operations

### UI Components & Icon System
- **Icon library:** 40+ exported icon components from commonFunctions.js (PDF_ICON, EDIT_ICON, DELETE_ICON, etc.)
- **Alignment utilities:** `NumberAlign`, `CenterAlign`, `LeftAlign` for table cells
- **Bootstrap Grid:** Row/Col from react-bootstrap for responsive layouts
- **Ant Design:** Used for Popconfirm dialogs and Tooltip components

---

## Cross-Component Communication

### Redux Selectors
- **Login State:** `useSelector(state => state?.loginDetails)` for auth info
- **User Account:** `useSelector(state => state?.userAccountReducer)` for session validation
- **Spinner State:** `useSelector(state => state?.spinner)` for loading indicator

### Route Protection
- [src/Components/utils/routes/RouteShield.js](src/Components/utils/routes/RouteShield.js) checks `isSessionExist` flag before rendering child routes
- [src/Components/utils/routes/ChildRoutes.js](src/Components/utils/routes/ChildRoutes.js) defines protected routes

### Multi-Environment Support
- **6 configurable environments** in ConfigService.js (localhost, dev HERB/NIDHI, test, prod with commented/uncommented blocks)
- **Keycloak integration:** Login domain separate from API domain (enables SSO)
- **Superset embedding:** Dashboard ID and URL swapped per environment

---

## Key Dependencies & Integration Points

| Dependency | Purpose | Location |
|-----------|---------|----------|
| React Router v5 | Client-side routing | App.js, RouteShield.js |
| Redux + Thunk | State management | store/store.js, Reducers/ |
| Axios | HTTP client | axiosLoaderServices.js, ajaxService.js |
| Formik + Yup | Form validation | MasterServices/*.js |
| Ant Design 5.22 | UI components (Popconfirm, Tooltip) | commonFunctions.js |
| React Bootstrap | Grid/layout | Header.js, RouteShield.js |
| React Table 7.8 | Data tables | Tables/, Reports/ |
| TinyMCE | Rich text editor | MasterServices/DynamicTextBoxes.js |
| Superset SDK | Dashboard embedding | @superset-ui/embedded-sdk |
| Keycloak | Authentication | LoginServices/ |
| Excel libraries | Data export/import | commonFunctions.js, XLSX utils |

---

## When Adding Features

1. **New master data form?** Create `ItemXxxMaster.js` in MasterServices/, add endpoints to AjaxUrl.js, use Formik+Yup validation
2. **New table/report?** Use react-table with Bootstrap styling, leverage `CommonAjaxGetRequestWithParams` for data
3. **New API call?** Define endpoint constant in AjaxUrl.js, call via appropriate service method, dispatch Redux action
4. **New environment?** Add URL block in ConfigService.js and UIURLS.js, ensure Superset domain matches
5. **Styling?** Create feature CSS file in Assets/Styles/, import globally in App.js or locally in component

---

## Gotchas & Known Patterns

- **Token refresh:** Call `refreshToken()` when 401 responses occur; stored in localStorage as "token"
- **Cross-domain session:** Watch for localStorage vs cross-domain-storage usage – both exist
- **Spinner dispatch:** Axios interceptors auto-dispatch spinner; avoid manual spinner dispatch unless custom flow
- **URL endpoints:** 400+ endpoints spread across AjaxUrl.js – always search before adding duplicates
- **React Router v5:** Uses `<Switch>` and `<Route>` (not Routes/Route from v6)
- **CSS cascade:** csdash.css is global baseline; feature CSS extends/overrides it
