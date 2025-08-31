# Project Rules & Implementation Guide

## How to Use This File
This file is a living build specification for the project. For every file, page, and API integration, document the following:

### For Each File (Component, Page, Service, etc.):
- **Purpose**: What is this file for?
- **Dependencies**: What other files, components, or APIs does it use?
- **Key Functions/Exports**: What are the main functions, classes, or exports?
- **How to Build**: Step-by-step instructions to create or update this file.

### For Each API Integration:
- **API Endpoint**: The URL and method (GET/POST/etc).
- **Request/Response Format**: Example payloads.
- **Where Used**: Which files/pages use this API.
- **How to Connect**: Code snippets or instructions for integration.

### For Each Page:
- **UI Components**: List all components used (custom and library).
- **Data Flow**: Describe how data is fetched, passed, and updated.
- **User Actions**: What can the user do? (CRUD, search, filter, etc.)
- **Validation & Error Handling**: How are errors and validation handled?

---

**Update Rule:** Every time a new file, page, or API is added, a new entry should be created in this file using the above template.

---

## API Integrations

### Access Type API (src/services/accessTypeAPI.js)
- **Base URL:** /token/access_type/Accesstype
- **Endpoints:**
  - GET    /token/access_type/Accesstype           (getAllAccessTypes)
  - POST   /token/access_type/Accesstype           (createAccessType)
  - PUT    /token/access_type/Accesstype/{id}      (updateAccessType)
  - DELETE /token/access_type/Accesstype/{id}      (deleteAccessType)
- **Used In:** Access Type management pages/components

### Auth API (src/services/authService.js)
- **Base URL:** http://157.66.191.31:34530/back
- **Endpoints:**
  - POST   /api/auth/register                      (signUp)
  - POST   /api/auth/login                         (signIn)
- **Used In:** SignUp, SignIn, authentication logic

### Menu Maintenance API (src/services/MenuMaintenanceAPI.js)
- **Endpoints:**
  - GET    /api1/submenu1                          (fetchMenuItems)
  - POST   /api1/Sec_menuDet/                      (addMenuItem, updateMenuItem, addSubmenuItem, updateSubmenuItem)
  - DELETE /api1/menu/{id}                         (deleteMenuItem)
  - GET    /api1/submenu1/{id}                     (getSubmenuItems)
  - POST   /api1/Sec_menuDet/                      (deleteSubmenuItem)
  - GET    /api1/getusracces1/{usrgrp}             (getByUsrGrpId)
- **Used In:** Menu and submenu maintenance pages/components

### Menu Access Control API (src/services/menuAccessControlAPI.js)
- **Endpoints:**
  - GET    /api1/getusracces1/{usrgrp}             (getByUsrGrpId)
- **Used In:** Menu Access Control page

### System Parameter API (src/services/systemParameterAPI.js)
- **Endpoints:**
  - GET    /sysparam/getSysParams/1                (getSystemParameters)
  - PUT    /sysparam/updateSysParams/1             (updateSystemParameters)
- **Used In:** System Parameter management page

### User Maintenance API (src/services/userMaintenanceAPI.js)
- **Endpoints:**
  - GET    api/getAllAppUser                       (getUsers)
  - POST   api/addOneAppUser                       (addUser)
  - PUT    /updateAppUser/{userId}                 (updateUser)
  - DELETE /deleteAppUser/{id}                     (deleteUser)
- **Used In:** User Maintenance page

### User Group Maintenance API (src/services/userGroupMaintenanceAPI.js)
- **Endpoints:**
  - GET    /api/getAllUsrGrp                       (getGroups)
  - POST   /api/addOneAppUserGroup                 (addGroup)
  - PUT    /api/updateAppUserGroup/{groupId}       (updateGroup)
  - DELETE /api/deleteAppUserGroup/{groupId}       (deleteGroup)
- **Used In:** User Group Maintenance page

### Report Builder API (src/services/reportBuilderAPI.js)
- **Base URL:** /Rpt_builder2/Rpt_builder2
- **Endpoints:**
  - POST   /Rpt_builder2/Rpt_builder2               (addSQLReport)
  - PUT    /Rpt_builder2/Rpt_builder2/{id}          (updateSQLReport)
  - DELETE /Rpt_builder2/Rpt_builder2/{id}          (deleteSQLReport)
- **Used In:** Report Builder pages/components

### Menu Service (src/services/menuService.js)
- **Note:** This is a local in-memory service for menu data, not a remote API.
- **Functions:** getMenus, addMenu, updateMenu, deleteMenu
- **Used In:** Menu-related pages/components

---

## API Payload Examples

### Access Type API Payloads

#### POST /token/access_type/Accesstype (createAccessType)
**Request Payload:**
```json
{
  "typeName": "string",
  "description": "string",
  "isActive": boolean
}
```

#### PUT /token/access_type/Accesstype/{id} (updateAccessType)
**Request Payload:**
```json
{
  "typeName": "string",
  "description": "string",
  "isActive": boolean
}
```

### Auth API Payloads

#### POST /api/auth/register (signUp)
**Request Payload:**
```json
{
  "email": "string",
  "password": "string",
  "name": "string"
}
```

#### POST /api/auth/login (signIn)
**Request Payload:**
```json
{
  "email": "string",
  "password": "string"
}
```

### Menu Maintenance API Payloads

#### POST /api1/Sec_menuDet/ (addMenuItem)
**Request Payload:**
```json
{
  "menuItemDesc": "string",
  "menuId": 0,
  "itemSeq": 0,
  "moduleName": "string",
  "main_menu_action_name": "#",
  "main_menu_icon_name": "fa-circle",
  "status": boolean
}
```

#### POST /api1/Sec_menuDet/ (updateMenuItem)
**Request Payload:**
```json
{
  "menuItemId": number,
  "menuItemDesc": "string",
  "menuId": 0,
  "itemSeq": 0,
  "moduleName": "string",
  "main_menu_action_name": "#",
  "main_menu_icon_name": "fa-circle",
  "status": boolean
}
```

#### POST /api1/Sec_menuDet/ (addSubmenuItem)
**Request Payload:**
```json
{
  "menuItemDesc": "string",
  "menuId": number,
  "itemSeq": 0,
  "moduleName": "string",
  "main_menu_action_name": "#",
  "main_menu_icon_name": "fa-circle",
  "status": boolean
}
```

#### POST /api1/Sec_menuDet/ (updateSubmenuItem)
**Request Payload:**
```json
{
  "menuItemId": number,
  "menuItemDesc": "string",
  "menuId": number,
  "itemSeq": 0,
  "moduleName": "string",
  "main_menu_action_name": "#",
  "main_menu_icon_name": "fa-circle",
  "status": boolean
}
```

#### POST /api1/Sec_menuDet/ (deleteSubmenuItem)
**Request Payload:**
```json
{
  "menuItemId": number
}
```

### System Parameter API Payloads

#### PUT /sysparam/updateSysParams/1 (updateSystemParameters)
**Request Payload:**
```json
{
  // System parameters object structure
  // Specific fields depend on the system configuration
}
```

### User Maintenance API Payloads

#### POST api/addOneAppUser (addUser)
**Request Payload:**
```json
{
  // User data object
  // Fields depend on the user model
}
```

#### PUT /updateAppUser/{userId} (updateUser)
**Request Payload:**
```json
{
  // User data object
  // Fields depend on the user model
}
```

### User Group Maintenance API Payloads

#### POST /api/addOneAppUserGroup (addGroup)
**Request Payload:**
```json
{
  // User group data object
  // Fields depend on the user group model
}
```

#### PUT /api/updateAppUserGroup/{groupId} (updateGroup)
**Request Payload:**
```json
{
  // User group data object
  // Fields depend on the user group model
}
```

### Report Builder API Payloads

#### POST /Rpt_builder2/Rpt_builder2 (addSQLReport)
**Request Payload:**
```json
{
  // SQL report configuration object
  // Fields depend on the report model
}
```

#### PUT /Rpt_builder2/Rpt_builder2/{id} (updateSQLReport)
**Request Payload:**
```json
{
  // SQL report configuration object
  // Fields depend on the report model
}
```

---

## Overview
This document outlines all the tasks and features implemented in the React Bootstrap project for CloudnSure.

## 1. Navigation & Layout

### 1.1 Navbar Enhancement
- **Task**: Replace welcome message with four navigation icons
- **Implementation**: 
  - Added four icons using react-icons: Home, Dashboard, Reports, Setup
  - Home icon links to `/dashboard` (Dashboard.js)
  - Dashboard icon links to `/dashboardrunner` (DashboardRunner.js)
  - Reports icon links to `/reportrunner` (ReportRunner.js)
  - Setup icon links to `/setup` (Setup.js)
- **Files Modified**: `src/components/Navbar.js`

### 1.2 Setup Page Creation
- **Task**: Create a new Setup page with card grid layout
- **Implementation**:
  - Created `src/pages/Setup.js` with card-based navigation
  - Added cards for: User Group Maintenance, Menu Access Control, System Parameter, Access Type, Modules, User Maintenance
  - Each card links to respective maintenance pages
  - Responsive grid layout with hover effects
- **Files Created**: `src/pages/Setup.js`

### 1.3 MainLayout Component
- **Task**: Create main layout wrapper component
- **Implementation**:
  - Wrapper component for consistent page layout
  - Includes Navbar and Sidebar components
  - Provides consistent structure across all pages
- **Files Created**: `src/components/MainLayout.js`

### 1.4 Sidebar Component
- **Task**: Create sidebar navigation component
- **Implementation**:
  - Sidebar navigation with menu items
  - Collapsible menu structure
  - Active state highlighting
  - Responsive design
- **Files Created**: `src/components/Sidebar.js`

## 2. User Group Maintenance

### 2.1 Page Implementation
- **Task**: Create User Group Maintenance page with full CRUD functionality
- **Implementation**:
  - Table with columns: Group Id, Group Name, Description, Status
  - Add/Edit modal with form validation
  - Delete confirmation modal
  - Action dropdown menu (Edit, Delete) in first column
  - Sample data with 4 user groups
- **Features**:
  - Column management (show/hide columns)
  - Pagination with records per page selection (10, 20, 30, 40)
  - Page navigation (Previous/Next)
  - Form validation for required fields
- **Files Created**: `src/pages/UserGroupMaintenance.js`

## 3. Menu Access Control

### 3.1 Page Implementation
- **Task**: Create Menu Access Control page with menu management
- **Implementation**:
  - Table with columns: Menu Id, Menu Name, Description, Status
  - Add modal with dropdown form for menu selection
  - Edit modal with form validation
  - Delete confirmation modal
  - Action dropdown menu (Edit, Delete) in first column
  - Sample data with 6 menu items
- **Features**:
  - Column management (show/hide columns)
  - Pagination with records per page selection
  - Page navigation (Previous/Next)
  - Form validation for required fields
  - Duplicate prevention for menu items
  - Null value handling in edit modal
- **Files Created**: `src/pages/MenuAccessControl.js`

## 4. System Parameter

### 4.1 Page Implementation
- **Task**: Create System Parameter page for parameter management
- **Implementation**:
  - Table with columns: Parameter Id, Parameter Name, Parameter Value, Description, Status
  - Add/Edit modal with form validation
  - Delete confirmation modal
  - Action dropdown menu (Edit, Delete) in first column
  - Sample data with 5 system parameters
- **Features**:
  - Column management (show/hide columns)
  - Pagination with records per page selection
  - Page navigation (Previous/Next)
  - Form validation for required fields
- **Files Created**: `src/pages/SystemParameter.js`

## 5. Access Type

### 5.1 Page Implementation
- **Task**: Create Access Type page for access level management
- **Implementation**:
  - Table with columns: Access Id, Access Name, Description, Status
  - Add/Edit modal with form validation
  - Delete confirmation modal
  - Action dropdown menu (Edit, Delete) in first column
  - Sample data with 4 access types
- **Features**:
  - Column management (show/hide columns)
  - Pagination with records per page selection
  - Page navigation (Previous/Next)
  - Form validation for required fields
- **Files Created**: `src/pages/AccessType.js`

## 6. Modules

### 6.1 Page Implementation
- **Task**: Create Modules page for module management
- **Implementation**:
  - Table with columns: Module Id, Module Name, Description, Status
  - Add/Edit modal with form validation
  - Delete confirmation modal
  - Action dropdown menu (Edit, Delete) in first column
  - Sample data with 4 modules
- **Features**:
  - Column management (show/hide columns)
  - Pagination with records per page selection
  - Page navigation (Previous/Next)
  - Form validation for required fields
- **Files Created**: `src/pages/Modules.js`

## 7. User Maintenance

### 7.1 Page Implementation
- **Task**: Create User Maintenance page for user management
- **Implementation**:
  - Table with columns: User Id, Full Name, Email, User Group Name
  - Add/Edit modal with form validation
  - Delete confirmation modal
  - Action dropdown menu (Edit, Delete) in first column
  - Sample data with 4 users
- **Features**:
  - Column management (show/hide columns)
  - Pagination with records per page selection
  - Page navigation (Previous/Next)
  - Form validation for required fields
- **Files Created**: `src/pages/UserMaintenance.js`

## 8. Menu Maintenance

### 8.1 Page Implementation
- **Task**: Create Menu Maintenance page for menu management
- **Implementation**:
  - Table with columns: Menu Id, Menu Name, Description, Status
  - Add/Edit modal with form validation
  - Delete confirmation modal
  - Action dropdown menu (Edit, Delete) in first column
  - Sample data with 6 menu items
- **Features**:
  - Column management (show/hide columns)
  - Pagination with records per page selection
  - Page navigation (Previous/Next)
  - Form validation for required fields
- **Files Created**: `src/pages/MenuMaintenance.js`

## 9. SubMenu Maintenance

### 9.1 Page Implementation
- **Task**: Create SubMenu Maintenance page for submenu management
- **Implementation**:
  - Table with columns: SubMenu Id, SubMenu Name, Parent Menu, Description, Status
  - Add/Edit modal with form validation
  - Delete confirmation modal
  - Action dropdown menu (Edit, Delete) in first column
  - Sample data with submenu items
- **Features**:
  - Column management (show/hide columns)
  - Pagination with records per page selection
  - Page navigation (Previous/Next)
  - Form validation for required fields
- **Files Created**: `src/pages/SubMenuMaintenance.js`

## 10. Authentication Pages

### 10.1 SignIn Page
- **Task**: Create user authentication page
- **Implementation**:
  - Login form with email and password
  - Form validation
  - User authentication logic
  - Redirect to dashboard on successful login
- **Files Created**: `src/pages/SignIn.js`

### 10.2 SignUp Page
- **Task**: Create user registration page
- **Implementation**:
  - Registration form with user details
  - Form validation
  - User registration logic
- **Files Created**: `src/pages/SignUp.js`

## 11. Dashboard Pages

### 11.1 Dashboard
- **Task**: Create main dashboard page
- **Implementation**:
  - Dashboard overview with key metrics
  - Navigation to other sections
  - User welcome interface
- **Files Created**: `src/pages/Dashboard.js`

### 11.2 DashboardBuilder
- **Task**: Create dashboard builder interface
- **Implementation**:
  - Dashboard customization tools
  - Widget management
  - Layout configuration
- **Files Created**: `src/pages/DashboardBuilder.js`

### 11.3 DashboardRunner
- **Task**: Create dashboard runner interface
- **Implementation**:
  - Dashboard execution view
  - Real-time data display
  - Interactive dashboard elements
- **Files Created**: `src/pages/DashboardRunner.js`

## 12. Report Pages

### 12.1 Report
- **Task**: Create main report page
- **Implementation**:
  - Report overview and management
  - Report listing and navigation
  - Report configuration options
- **Files Created**: `src/pages/Report.js`

### 12.2 ReportBuilderURL
- **Task**: Create report builder with URL configuration
- **Implementation**:
  - Report building interface
  - URL-based report configuration
  - Report template management
- **Files Created**: `src/pages/ReportBuilderURL.js`

### 12.3 ReportRunner
- **Task**: Create report execution interface
- **Implementation**:
  - Report execution and display
  - Report output management
  - Export functionality
- **Files Created**: `src/pages/ReportRunner.js`

## 13. Additional Pages

### 13.1 Projects
- **Task**: Create project management page
- **Implementation**:
  - Project listing and management
  - Project configuration
  - Project status tracking
- **Files Created**: `src/pages/Projects.js`

### 13.2 SequenceGenerator
- **Task**: Create sequence generator utility
- **Implementation**:
  - Sequence generation interface
  - Custom sequence configuration
  - Sequence management tools
- **Files Created**: `src/pages/SequenceGenerator.js`

## 14. Reusable Components

### 14.1 ColumnManager Component
- **Task**: Create reusable column management component
- **Implementation**:
  - Dropdown menu for column visibility toggle
  - Select all/none functionality
  - Consistent styling across all pages
  - Used in all maintenance pages
- **Files Created**: `src/components/ColumnManager.js`

### 14.2 ConfirmDialog Component
- **Task**: Create reusable confirmation dialog component
- **Implementation**:
  - Generic confirmation modal
  - Customizable title and message
  - Confirm/Cancel actions
  - Used for delete confirmations
- **Files Created**: `src/components/ConfirmDialog.js`

### 14.3 ToastAlert Component
- **Task**: Create reusable toast notification component
- **Implementation**:
  - Success, error, warning, info toast types
  - Auto-dismiss functionality
  - Customizable duration
  - Used for user feedback
- **Files Created**: `src/components/ToastAlert.js`

### 14.4 MenuFormModal Component
- **Task**: Create reusable menu form modal component
- **Implementation**:
  - Generic form modal for menu operations
  - Form validation
  - Add/Edit functionality
  - Used across menu-related pages
- **Files Created**: `src/components/MenuFormModal.js`

### 14.5 MenuTable Component
- **Task**: Create reusable menu table component
- **Implementation**:
  - Generic table for menu data display
  - Action dropdown integration
  - Consistent table styling
  - Used across menu-related pages
- **Files Created**: `src/components/MenuTable.js`

## 15. Routing Configuration

### 15.1 Route Updates
- **Task**: Add routes for all new pages
- **Implementation**:
  - Added routes for all pages: Setup, UserGroupMaintenance, MenuAccessControl, SystemParameter, AccessType, Modules, UserMaintenance, MenuMaintenance, SubMenuMaintenance, SignIn, SignUp, Dashboard, DashboardBuilder, DashboardRunner, Report, ReportBuilderURL, ReportRunner, Projects, SequenceGenerator
  - All routes properly configured in App.js
  - Navigation working correctly between pages
- **Files Modified**: `src/App.js`

## 16. UI/UX Standards

### 16.1 Consistent Design
- **Implementation**:
  - All pages use consistent Bootstrap styling
  - White background for tables
  - Hover effects on table rows
  - Consistent button styling and spacing
  - Responsive design for all screen sizes
  - Action menus in first column with three-dot icon (⋮)

### 16.2 Form Standards
- **Implementation**:
  - All forms use Bootstrap Form components
  - Consistent validation with error messages
  - Required field indicators
  - Modal-based forms for Add/Edit operations
  - Cancel/Submit button patterns

### 16.3 Pagination Standards
- **Implementation**:
  - Records per page dropdown (10, 20, 30, 40)
  - Previous/Next navigation buttons
  - Record count display (e.g., "1 - 10 of 25 Records")
  - Disabled states for navigation when appropriate

## 17. Data Management

### 17.1 Sample Data
- **Implementation**:
  - Each page includes realistic sample data
  - Data structure matches table columns
  - Unique IDs for all records
  - Appropriate status values (Active/Inactive)

### 17.2 State Management
- **Implementation**:
  - React useState for local state management
  - Proper state updates for CRUD operations
  - Form state management with validation
  - Modal state management

## 18. Error Handling

### 18.1 Form Validation
- **Implementation**:
  - Required field validation
  - Error message display
  - Form submission prevention on validation errors
  - Real-time validation feedback

### 18.2 Null Value Handling
- **Implementation**:
  - Null checks in edit modals
  - Safe property access with optional chaining
  - Default values for form fields

## 19. Performance Considerations

### 19.1 Pagination
- **Implementation**:
  - Client-side pagination for better performance
  - Configurable records per page
  - Efficient data slicing for display

### 19.2 Component Optimization
- **Implementation**:
  - Reusable components to reduce code duplication
  - Efficient state updates
  - Proper component structure

## 20. Future Enhancements

### 20.1 Potential Improvements
- **Backend Integration**: Connect to real APIs instead of sample data
- **Search Functionality**: Add search/filter capabilities to tables
- **Bulk Operations**: Add bulk edit/delete functionality
- **Export Features**: Add CSV/Excel export capabilities
- **Advanced Filtering**: Add date range, status, and other filters
- **User Permissions**: Implement role-based access control
- **Audit Trail**: Add logging for all CRUD operations

## 21. File Structure

```
src/
├── components/
│   ├── ColumnManager.js
│   ├── ConfirmDialog.js
│   ├── MainLayout.js
│   ├── MenuFormModal.js
│   ├── MenuTable.js
│   ├── Navbar.js
│   ├── Sidebar.js
│   └── ToastAlert.js
├── pages/
│   ├── AccessType.js
│   ├── Dashboard.js
│   ├── DashboardBuilder.js
│   ├── DashboardRunner.js
│   ├── MenuAccessControl.js
│   ├── MenuMaintenance.js
│   ├── Modules.js
│   ├── Projects.js
│   ├── Report.js
│   ├── ReportBuilderURL.js
│   ├── ReportRunner.js
│   ├── SequenceGenerator.js
│   ├── Setup.js
│   ├── SignIn.js
│   ├── SignUp.js
│   ├── SubMenuMaintenance.js
│   ├── SystemParameter.js
│   ├── UserGroupMaintenance.js
│   └── UserMaintenance.js
├── APIRequestService/
│   └── APIService.js
├── services/
│   ├── authService.js
│   ├── MenuMaintenanceAPI.js
│   ├── menuService.js
│   └── menuAccessControlAPI.js
├── utils/
│   └── tokenService.js
├── styles/
│   └── custom.css
└── App.js
```

## 22. Dependencies

### 22.1 Required Packages
- `react-bootstrap`: UI components
- `react-icons`: Icon library
- `react-router-dom`: Routing
- `bootstrap`: CSS framework

### 22.2 Development Dependencies
- Standard React development tools
- ESLint for code quality
- Prettier for code formatting

## 23. Testing Checklist

### 23.1 Functionality Testing
- [ ] Navigation between all pages works correctly
- [ ] Add/Edit/Delete operations work on all maintenance pages
- [ ] Form validation prevents invalid submissions
- [ ] Pagination works correctly on all pages
- [ ] Column management shows/hides columns properly
- [ ] Modal dialogs open/close correctly
- [ ] Confirmation dialogs work for delete operations
- [ ] Authentication flow works properly
- [ ] Dashboard navigation functions correctly
- [ ] Report generation and display works

### 23.2 UI Testing
- [ ] Responsive design works on different screen sizes
- [ ] Consistent styling across all pages
- [ ] Hover effects work properly
- [ ] Dropdown menus function correctly
- [ ] Form inputs behave as expected
- [ ] Sidebar navigation works correctly
- [ ] MainLayout wrapper functions properly

### 23.3 Error Testing
- [ ] Form validation shows appropriate error messages
- [ ] Null values are handled gracefully
- [ ] Edge cases are handled properly
- [ ] Authentication errors are handled
- [ ] API errors are handled gracefully

This document serves as a comprehensive guide for the current state of the project and can be used for future development, maintenance, and onboarding of new team members. 

## UI/UX & Data Flow Documentation (per Page)

Below, for each page, you will find:
- **UI Buttons & Actions:** Every button, its label/icon, what it does, and a screenshot reference.
- **Data Flow:** How data is fetched, added, edited, deleted (API endpoints, methods, and state updates).
- **Screenshot Reference:** Which screenshot(s) show the described UI.

---

### User Maintenance Page (`src/pages/UserMaintenance.js`)

#### UI Buttons & Actions

| Button Label/Icon         | Location/Context         | Action/Effect                                                                 | Screenshot Reference                        |
|--------------------------|-------------------------|-------------------------------------------------------------------------------|---------------------------------------------|
| + Add                    | Top right of table      | Opens modal to add a new user. On submit, calls `POST /api/addOneAppUser`.    | screenshots/user-maintenance-add-modal.png  |
| Edit (⋮ menu)            | Table row, first column | Opens modal to edit user. On submit, calls `PUT /updateAppUser/{userId}`.     | screenshots/user-maintenance-edit-modal.png |
| Delete (⋮ menu)          | Table row, first column | Opens confirm dialog. On confirm, calls `DELETE /deleteAppUser/{id}`.         | screenshots/user-maintenance-delete.png     |
| EXPORT                   | Top right of table      | Exports current table data as XLSX.                                           | screenshots/user-maintenance-export.png     |
| Column Manager (☰ icon)  | Above table             | Dropdown to show/hide table columns.                                          | screenshots/column-manager.png             |
| Pagination Controls      | Below table             | Change page, set records per page.                                            | screenshots/pagination.png                 |

#### Data Flow

- **Fetching Data:**
  - On page load, calls `GET /api/getAllAppUser` via `getUsers()` from `userMaintenanceAPI.js`.
  - Stores result in local state (`useState`).
  - Shows loading spinner while fetching, error alert if failed.

- **Adding Data:**
  - On "+ Add" button, opens modal. On submit, calls `POST /api/addOneAppUser`.
  - On success, closes modal and refreshes data by calling `getUsers()` again.

- **Editing Data:**
  - On "Edit" (⋮ menu), opens modal with pre-filled data. On submit, calls `PUT /updateAppUser/{userId}`.
  - On success, closes modal and refreshes data.

- **Deleting Data:**
  - On "Delete" (⋮ menu), opens confirm dialog. On confirm, calls `DELETE /deleteAppUser/{id}`.
  - On success, refreshes data.

- **Pagination/Filtering:**
  - Controlled by state. Changing page or filter updates visible data.

- **Error Handling:**
  - Shows error messages via alerts or toasts.
  - Handles loading and empty states.

#### Screenshot Reference
- See: `public/images/screenshots/user-maintenance-add-modal.png`
- See: `public/images/screenshots/user-maintenance-edit-modal.png`
- See: `public/images/screenshots/user-maintenance-delete.png`
- See: `public/images/screenshots/column-manager.png`
- See: `public/images/screenshots/pagination.png`

---

### Menu Maintenance Page (`src/pages/MenuMaintenance.js`)

#### UI Buttons & Actions

| Button Label/Icon         | Location/Context         | Action/Effect                                                                 | Screenshot Reference                        |
|--------------------------|-------------------------|-------------------------------------------------------------------------------|---------------------------------------------|
| + Add                    | Top right of table      | Opens modal to add a new menu item. On submit, calls `POST /api1/Sec_menuDet/`.    | screenshots/menu-maintenance-add-modal.png  |
| Edit (⋮ menu)            | Table row, first column | Opens modal to edit menu item. On submit, calls `POST /api1/Sec_menuDet/` (update). | screenshots/menu-maintenance-edit-modal.png |
| Delete (⋮ menu)          | Table row, first column | Opens confirm dialog. On confirm, calls `DELETE /api1/menu/{id}`.                 | screenshots/menu-maintenance-delete.png     |
| EXPORT                   | Top right of table      | Exports current table data as XLSX.                                           | screenshots/menu-maintenance-export.png     |
| Column Manager (☰ icon)  | Above table             | Dropdown to show/hide table columns.                                          | screenshots/column-manager.png             |
| Pagination Controls      | Below table             | Change page, set records per page.                                            | screenshots/pagination.png                 |

#### Data Flow

- **Fetching Data:**
  - On page load, calls `GET /api1/submenu1` via `fetchMenuItems()` from `MenuMaintenanceAPI.js`.
  - Stores result in local state (`useState`).
  - Shows loading spinner while fetching, error alert if failed.

- **Adding Data:**
  - On "+ Add" button, opens modal. On submit, calls `POST /api1/Sec_menuDet/`.
  - On success, closes modal and refreshes data by calling `fetchMenuItems()` again.

- **Editing Data:**
  - On "Edit" (⋮ menu), opens modal with pre-filled data. On submit, calls `POST /api1/Sec_menuDet/` (update).
  - On success, closes modal and refreshes data.

- **Deleting Data:**
  - On "Delete" (⋮ menu), opens confirm dialog. On confirm, calls `DELETE /api1/menu/{id}`.
  - On success, refreshes data.

- **Pagination/Filtering:**
  - Controlled by state. Changing page or filter updates visible data.

- **Error Handling:**
  - Shows error messages via alerts or toasts.
  - Handles loading and empty states.

#### Screenshot Reference
- See: `public/images/screenshots/menu-maintenance-add-modal.png`
- See: `public/images/screenshots/menu-maintenance-edit-modal.png`
- See: `public/images/screenshots/menu-maintenance-delete.png`
- See: `public/images/screenshots/column-manager.png`
- See: `public/images/screenshots/pagination.png`

---

### Access Type Page (`src/pages/AccessType.js`)

#### UI Buttons & Actions

| Button Label/Icon         | Location/Context         | Action/Effect                                                                 | Screenshot Reference                        |
|--------------------------|-------------------------|-------------------------------------------------------------------------------|---------------------------------------------|
| + Add                    | Top right of table      | Opens modal to add a new access type. On submit, calls `POST /token/access_type/Accesstype`.    | screenshots/access-type-add-modal.png  |
| Edit (⋮ menu)            | Table row, first column | Opens modal to edit access type. On submit, calls `PUT /token/access_type/Accesstype/{id}`. | screenshots/access-type-edit-modal.png |
| Delete (⋮ menu)          | Table row, first column | Opens confirm dialog. On confirm, calls `DELETE /token/access_type/Accesstype/{id}`.                 | screenshots/access-type-delete.png     |
| EXPORT                   | Top right of table      | Exports current table data as XLSX.                                           | screenshots/access-type-export.png     |
| Column Manager (☰ icon)  | Above table             | Dropdown to show/hide table columns.                                          | screenshots/column-manager.png             |
| Pagination Controls      | Below table             | Change page, set records per page.                                            | screenshots/pagination.png                 |

#### Data Flow

- **Fetching Data:**
  - On page load, calls `GET /token/access_type/Accesstype` via `getAllAccessTypes()` from `accessTypeAPI.js`.
  - Stores result in local state (`useState`).
  - Shows loading spinner while fetching, error alert if failed.

- **Adding Data:**
  - On "+ Add" button, opens modal. On submit, calls `POST /token/access_type/Accesstype`.
  - On success, closes modal and refreshes data by calling `getAllAccessTypes()` again.

- **Editing Data:**
  - On "Edit" (⋮ menu), opens modal with pre-filled data. On submit, calls `PUT /token/access_type/Accesstype/{id}`.
  - On success, closes modal and refreshes data.

- **Deleting Data:**
  - On "Delete" (⋮ menu), opens confirm dialog. On confirm, calls `DELETE /token/access_type/Accesstype/{id}`.
  - On success, refreshes data.

- **Pagination/Filtering:**
  - Controlled by state. Changing page or filter updates visible data.

- **Error Handling:**
  - Shows error messages via alerts or toasts.
  - Handles loading and empty states.

#### Screenshot Reference
- See: `public/images/screenshots/access-type-add-modal.png`
- See: `public/images/screenshots/access-type-edit-modal.png`
- See: `public/images/screenshots/access-type-delete.png`
- See: `public/images/screenshots/column-manager.png`
- See: `public/images/screenshots/pagination.png`

---

### User Group Maintenance Page (`src/pages/UserGroupMaintenance.js`)

#### UI Buttons & Actions

| Button Label/Icon         | Location/Context         | Action/Effect                                                                 | Screenshot Reference                        |
|--------------------------|-------------------------|-------------------------------------------------------------------------------|---------------------------------------------|
| + Add                    | Top right of table      | Opens modal to add a new user group. On submit, calls `POST /api/addOneAppUserGroup`.    | screenshots/user-group-maintenance-add-modal.png  |
| Edit (⋮ menu)            | Table row, first column | Opens modal to edit user group. On submit, calls `PUT /api/updateAppUserGroup/{groupId}`. | screenshots/user-group-maintenance-edit-modal.png |
| Delete (⋮ menu)          | Table row, first column | Opens confirm dialog. On confirm, calls `DELETE /api/deleteAppUserGroup/{groupId}`.                 | screenshots/user-group-maintenance-delete.png     |
| EXPORT                   | Top right of table      | Exports current table data as XLSX.                                           | screenshots/user-group-maintenance-export.png     |
| Column Manager (☰ icon)  | Above table             | Dropdown to show/hide table columns.                                          | screenshots/column-manager.png             |
| Pagination Controls      | Below table             | Change page, set records per page.                                            | screenshots/pagination.png                 |

#### Data Flow

- **Fetching Data:**
  - On page load, calls `GET /api/getAllUsrGrp` via `getGroups()` from `userGroupMaintenanceAPI.js`.
  - Stores result in local state (`useState`).
  - Shows loading spinner while fetching, error alert if failed.

- **Adding Data:**
  - On "+ Add" button, opens modal. On submit, calls `POST /api/addOneAppUserGroup`.
  - On success, closes modal and refreshes data by calling `getGroups()` again.

- **Editing Data:**
  - On "Edit" (⋮ menu), opens modal with pre-filled data. On submit, calls `PUT /api/updateAppUserGroup/{groupId}`.
  - On success, closes modal and refreshes data.

- **Deleting Data:**
  - On "Delete" (⋮ menu), opens confirm dialog. On confirm, calls `DELETE /api/deleteAppUserGroup/{groupId}`.
  - On success, refreshes data.

- **Pagination/Filtering:**
  - Controlled by state. Changing page or filter updates visible data.

- **Error Handling:**
  - Shows error messages via alerts or toasts.
  - Handles loading and empty states.

#### Screenshot Reference
- See: `public/images/screenshots/user-group-maintenance-add-modal.png`
- See: `public/images/screenshots/user-group-maintenance-edit-modal.png`
- See: `public/images/screenshots/user-group-maintenance-delete.png`
- See: `public/images/screenshots/column-manager.png`
- See: `public/images/screenshots/pagination.png`

---

### System Parameter Page (`src/pages/SystemParameter.js`)

#### UI Buttons & Actions

| Button Label/Icon         | Location/Context         | Action/Effect                                                                 | Screenshot Reference                        |
|--------------------------|-------------------------|-------------------------------------------------------------------------------|---------------------------------------------|
| + Add                    | Top right of table      | Opens modal to add a new system parameter. On submit, calls `PUT /sysparam/updateSysParams/1`.    | screenshots/system-parameter-add-modal.png  |
| Edit (⋮ menu)            | Table row, first column | Opens modal to edit system parameter. On submit, calls `PUT /sysparam/updateSysParams/1`. | screenshots/system-parameter-edit-modal.png |
| Delete (⋮ menu)          | Table row, first column | Opens confirm dialog. On confirm, calls `PUT /sysparam/updateSysParams/1` (delete).                 | screenshots/system-parameter-delete.png     |
| EXPORT                   | Top right of table      | Exports current table data as XLSX.                                           | screenshots/system-parameter-export.png     |
| Column Manager (☰ icon)  | Above table             | Dropdown to show/hide table columns.                                          | screenshots/column-manager.png             |
| Pagination Controls      | Below table             | Change page, set records per page.                                            | screenshots/pagination.png                 |

#### Data Flow

- **Fetching Data:**
  - On page load, calls `GET /sysparam/getSysParams/1` via `getSystemParameters()` from `systemParameterAPI.js`.
  - Stores result in local state (`useState`).
  - Shows loading spinner while fetching, error alert if failed.

- **Adding Data:**
  - On "+ Add" button, opens modal. On submit, calls `PUT /sysparam/updateSysParams/1`.
  - On success, closes modal and refreshes data by calling `getSystemParameters()` again.

- **Editing Data:**
  - On "Edit" (⋮ menu), opens modal with pre-filled data. On submit, calls `PUT /sysparam/updateSysParams/1`.
  - On success, closes modal and refreshes data.

- **Deleting Data:**
  - On "Delete" (⋮ menu), opens confirm dialog. On confirm, calls `PUT /sysparam/updateSysParams/1` (delete).
  - On success, refreshes data.

- **Pagination/Filtering:**
  - Controlled by state. Changing page or filter updates visible data.

- **Error Handling:**
  - Shows error messages via alerts or toasts.
  - Handles loading and empty states.

#### Screenshot Reference
- See: `public/images/screenshots/system-parameter-add-modal.png`
- See: `public/images/screenshots/system-parameter-edit-modal.png`
- See: `public/images/screenshots/system-parameter-delete.png`
- See: `public/images/screenshots/column-manager.png`
- See: `public/images/screenshots/pagination.png`

---

### Modules Page (`src/pages/Modules.js`)

#### UI Buttons & Actions

| Button Label/Icon         | Location/Context         | Action/Effect                                                                 | Screenshot Reference                        |
|--------------------------|-------------------------|-------------------------------------------------------------------------------|---------------------------------------------|
| + Add                    | Top right of table      | Opens modal to add a new module. On submit, adds to local state.    | screenshots/modules-add-modal.png  |
| Edit (⋮ menu)            | Table row, first column | Opens modal to edit module. On submit, updates local state. | screenshots/modules-edit-modal.png |
| Delete (⋮ menu)          | Table row, first column | Opens confirm dialog. On confirm, removes from local state.                 | screenshots/modules-delete.png     |
| EXPORT                   | Top right of table      | Exports current table data as XLSX.                                           | screenshots/modules-export.png     |
| Column Manager (☰ icon)  | Above table             | Dropdown to show/hide table columns.                                          | screenshots/column-manager.png             |
| Pagination Controls      | Below table             | Change page, set records per page.                                            | screenshots/pagination.png                 |

#### Data Flow

- **Fetching Data:**
  - Uses local state with initial modules data (no API call).
  - Stores result in local state (`useState`).
  - Shows loading spinner while fetching, error alert if failed.

- **Adding Data:**
  - On "+ Add" button, opens modal. On submit, adds to local state.
  - On success, closes modal and updates state.

- **Editing Data:**
  - On "Edit" (⋮ menu), opens modal with pre-filled data. On submit, updates local state.
  - On success, closes modal and updates state.

- **Deleting Data:**
  - On "Delete" (⋮ menu), opens confirm dialog. On confirm, removes from local state.
  - On success, updates state.

- **Pagination/Filtering:**
  - Controlled by state. Changing page or filter updates visible data.

- **Error Handling:**
  - Shows error messages via alerts or toasts.
  - Handles loading and empty states.

#### Screenshot Reference
- See: `public/images/screenshots/modules-add-modal.png`
- See: `public/images/screenshots/modules-edit-modal.png`
- See: `public/images/screenshots/modules-delete.png`
- See: `public/images/screenshots/column-manager.png`
- See: `public/images/screenshots/pagination.png`

---

### SubMenu Maintenance Page (`src/pages/SubMenuMaintenance.js`)

#### UI Buttons & Actions

| Button Label/Icon         | Location/Context         | Action/Effect                                                                 | Screenshot Reference                        |
|--------------------------|-------------------------|-------------------------------------------------------------------------------|---------------------------------------------|
| + Add                    | Top right of table      | Opens modal to add a new submenu item. On submit, calls `POST /api1/Sec_menuDet/`.    | screenshots/submenu-maintenance-add-modal.png  |
| Edit (⋮ menu)            | Table row, first column | Opens modal to edit submenu item. On submit, calls `POST /api1/Sec_menuDet/` (update). | screenshots/submenu-maintenance-edit-modal.png |
| Delete (⋮ menu)          | Table row, first column | Opens confirm dialog. On confirm, calls `POST /api1/Sec_menuDet/` (delete).                 | screenshots/submenu-maintenance-delete.png     |
| EXPORT                   | Top right of table      | Exports current table data as XLSX.                                           | screenshots/submenu-maintenance-export.png     |
| Column Manager (☰ icon)  | Above table             | Dropdown to show/hide table columns.                                          | screenshots/column-manager.png             |
| Pagination Controls      | Below table             | Change page, set records per page.                                            | screenshots/pagination.png                 |

#### Data Flow

- **Fetching Data:**
  - On page load, calls `GET /api1/submenu1/{id}` via `getSubmenuItems()` from `MenuMaintenanceAPI.js`.
  - Stores result in local state (`useState`).
  - Shows loading spinner while fetching, error alert if failed.

- **Adding Data:**
  - On "+ Add" button, opens modal. On submit, calls `POST /api1/Sec_menuDet/`.
  - On success, closes modal and refreshes data by calling `getSubmenuItems()` again.

- **Editing Data:**
  - On "Edit" (⋮ menu), opens modal with pre-filled data. On submit, calls `POST /api1/Sec_menuDet/` (update).
  - On success, closes modal and refreshes data.

- **Deleting Data:**
  - On "Delete" (⋮ menu), opens confirm dialog. On confirm, calls `POST /api1/Sec_menuDet/` (delete).
  - On success, refreshes data.

- **Pagination/Filtering:**
  - Controlled by state. Changing page or filter updates visible data.

- **Error Handling:**
  - Shows error messages via alerts or toasts.
  - Handles loading and empty states.

#### Screenshot Reference
- See: `public/images/screenshots/submenu-maintenance-add-modal.png`
- See: `public/images/screenshots/submenu-maintenance-edit-modal.png`
- See: `public/images/screenshots/submenu-maintenance-delete.png`
- See: `public/images/screenshots/column-manager.png`
- See: `public/images/screenshots/pagination.png`

---

### Menu Access Control Page (`src/pages/MenuAccessControl.js`)

#### UI Buttons & Actions

| Button Label/Icon         | Location/Context         | Action/Effect                                                                 | Screenshot Reference                        |
|--------------------------|-------------------------|-------------------------------------------------------------------------------|---------------------------------------------|
| + Add                    | Top right of table      | Opens modal to add a new menu access control. On submit, calls `POST /api1/Sec_menuDet/`.    | screenshots/menu-access-control-add-modal.png  |
| Edit (⋮ menu)            | Table row, first column | Opens modal to edit menu access control. On submit, calls `POST /api1/Sec_menuDet/` (update). | screenshots/menu-access-control-edit-modal.png |
| Delete (⋮ menu)          | Table row, first column | Opens confirm dialog. On confirm, calls `POST /api1/Sec_menuDet/` (delete).                 | screenshots/menu-access-control-delete.png     |
| Sync (🔄 icon)           | Table row, first column | Syncs menu access for specific menu IDs (1577, 1601). Calls sync API.                 | screenshots/menu-access-control-sync.png     |
| EXPORT                   | Top right of table      | Exports current table data as XLSX.                                           | screenshots/menu-access-control-export.png     |
| Column Manager (☰ icon)  | Above table             | Dropdown to show/hide table columns.                                          | screenshots/column-manager.png             |
| Pagination Controls      | Below table             | Change page, set records per page.                                            | screenshots/pagination.png                 |

#### Data Flow

- **Fetching Data:**
  - On page load, calls `GET /api1/getusracces1/{usrgrp}` via `getByUsrGrpId()` from `menuAccessControlAPI.js`.
  - Stores result in local state (`useState`).
  - Shows loading spinner while fetching, error alert if failed.

- **Adding Data:**
  - On "+ Add" button, opens modal. On submit, calls `POST /api1/Sec_menuDet/`.
  - On success, closes modal and refreshes data by calling `getByUsrGrpId()` again.

- **Editing Data:**
  - On "Edit" (⋮ menu), opens modal with pre-filled data. On submit, calls `POST /api1/Sec_menuDet/` (update).
  - On success, closes modal and refreshes data.

- **Deleting Data:**
  - On "Delete" (⋮ menu), opens confirm dialog. On confirm, calls `POST /api1/Sec_menuDet/` (delete).
  - On success, refreshes data.

- **Syncing Data:**
  - On "Sync" button (for menu IDs 1577, 1601), calls sync API.
  - Shows loading spinner during sync operation.

- **Pagination/Filtering:**
  - Controlled by state. Changing page or filter updates visible data.

- **Error Handling:**
  - Shows error messages via alerts or toasts.
  - Handles loading and empty states.

#### Screenshot Reference
- See: `public/images/screenshots/menu-access-control-add-modal.png`
- See: `public/images/screenshots/menu-access-control-edit-modal.png`
- See: `public/images/screenshots/menu-access-control-delete.png`
- See: `public/images/screenshots/menu-access-control-sync.png`
- See: `public/images/screenshots/column-manager.png`
- See: `public/images/screenshots/pagination.png`

---

### API Registry Page (`src/pages/APIRegistry.js`)

#### UI Buttons & Actions

| Button Label/Icon         | Location/Context         | Action/Effect                                                                 | Screenshot Reference                        |
|--------------------------|-------------------------|-------------------------------------------------------------------------------|---------------------------------------------|
| + Add                    | Top right of table      | Opens modal to add a new API entry. On submit, calls `createApiEntry()`.    | screenshots/api-registry-add-modal.png  |
| Edit (⋮ menu)            | Table row, first column | Opens modal to edit API entry. On submit, calls `updateApiEntry()`. | screenshots/api-registry-edit-modal.png |
| Delete (⋮ menu)          | Table row, first column | Opens confirm dialog. On confirm, calls `deleteApiEntry()`.                 | screenshots/api-registry-delete.png     |
| EXPORT                   | Top right of table      | Exports current table data as XLSX.                                           | screenshots/api-registry-export.png     |
| Column Manager (☰ icon)  | Above table             | Dropdown to show/hide table columns.                                          | screenshots/column-manager.png             |
| Pagination Controls      | Below table             | Change page, set records per page.                                            | screenshots/pagination.png                 |

#### Data Flow

- **Fetching Data:**
  - On page load, calls `getAllApiEntries()` from `apiRegistryAPI.js`.
  - Stores result in local state (`useState`).
  - Shows loading spinner while fetching, error alert if failed.

- **Adding Data:**
  - On "+ Add" button, opens modal. On submit, calls `createApiEntry()`.
  - On success, closes modal and refreshes data by calling `getAllApiEntries()` again.

- **Editing Data:**
  - On "Edit" (⋮ menu), opens modal with pre-filled data. On submit, calls `updateApiEntry()`.
  - On success, closes modal and refreshes data.

- **Deleting Data:**
  - On "Delete" (⋮ menu), opens confirm dialog. On confirm, calls `deleteApiEntry()`.
  - On success, refreshes data.

- **Pagination/Filtering:**
  - Controlled by state. Changing page or filter updates visible data.

- **Error Handling:**
  - Shows error messages via alerts or toasts.
  - Handles loading and empty states.

#### Screenshot Reference
- See: `public/images/screenshots/api-registry-add-modal.png`
- See: `public/images/screenshots/api-registry-edit-modal.png`
- See: `public/images/screenshots/api-registry-delete.png`
- See: `public/images/screenshots/column-manager.png`
- See: `public/images/screenshots/pagination.png`

---

### Report Page (`src/pages/Report.js`)

#### UI Buttons & Actions

| Button Label/Icon         | Location/Context         | Action/Effect                                                                 | Screenshot Reference                        |
|--------------------------|-------------------------|-------------------------------------------------------------------------------|---------------------------------------------|
| + ADD                    | Top right of table      | Opens modal to add a new SQL report. On submit, calls `addSQLReport()`.    | screenshots/report-add-modal.png  |
| SET UP                   | Table row, first column | Opens SQL worksheet modal for report configuration. | screenshots/report-setup-modal.png |
| Edit (⋮ menu)            | Table row, last column  | Opens modal to edit report. On submit, calls `updateSQLReport()`. | screenshots/report-edit-modal.png |
| Delete (⋮ menu)          | Table row, last column  | Opens confirm dialog. On confirm, calls `deleteSQLReport()`.                 | screenshots/report-delete.png     |
| REPORT RUNNER            | Top right of table      | Navigates to Report Runner page.                                           | screenshots/report-runner-button.png     |
| Column Manager (☰ icon)  | Above table             | Dropdown to show/hide table columns.                                          | screenshots/column-manager.png             |
| Pagination Controls      | Below table             | Change page, set records per page.                                            | screenshots/pagination.png                 |

#### Data Flow

- **Fetching Data:**
  - On page load, calls `fetchAllReports()` from `reportBuilderAPI.js`.
  - Filters for SQL reports only (`isSql: true`).
  - Stores result in local state (`useState`).
  - Shows loading spinner while fetching, error alert if failed.

- **Adding Data:**
  - On "+ ADD" button, opens modal. On submit, calls `addSQLReport()`.
  - On success, closes modal and refreshes data by calling `fetchAllReports()` again.

- **Editing Data:**
  - On "Edit" (⋮ menu), opens modal with pre-filled data. On submit, calls `updateSQLReport()`.
  - On success, closes modal and refreshes data.

- **Deleting Data:**
  - On "Delete" (⋮ menu), opens confirm dialog. On confirm, calls `deleteSQLReport()`.
  - On success, refreshes data.

- **Setup Configuration:**
  - On "SET UP" button, opens SQL worksheet modal for report configuration.

- **Pagination/Filtering:**
  - Controlled by state. Changing page or filter updates visible data.

- **Error Handling:**
  - Shows error messages via alerts or toasts.
  - Handles loading and empty states.

#### Screenshot Reference
- See: `public/images/screenshots/report-add-modal.png`
- See: `public/images/screenshots/report-setup-modal.png`
- See: `public/images/screenshots/report-edit-modal.png`
- See: `public/images/screenshots/report-delete.png`
- See: `public/images/screenshots/report-runner-button.png`
- See: `public/images/screenshots/column-manager.png`
- See: `public/images/screenshots/pagination.png`

---

### Report Builder URL Page (`src/pages/ReportBuilderURL.js`)

#### UI Buttons & Actions

| Button Label/Icon         | Location/Context         | Action/Effect                                                                 | Screenshot Reference                        |
|--------------------------|-------------------------|-------------------------------------------------------------------------------|---------------------------------------------|
| + ADD                    | Top right of table      | Opens modal to add a new URL report. On submit, calls `addSQLReport()` (isSql: false).    | screenshots/report-builder-url-add-modal.png  |
| SET UP                   | Table row, first column | Opens setup modal for URL report configuration. | screenshots/report-builder-url-setup-modal.png |
| Edit (⋮ menu)            | Table row, last column  | Opens modal to edit report. On submit, calls `updateSQLReport()`. | screenshots/report-builder-url-edit-modal.png |
| Delete (⋮ menu)          | Table row, last column  | Opens confirm dialog. On confirm, calls `deleteSQLReport()`.                 | screenshots/report-builder-url-delete.png     |
| REPORT RUNNER            | Top right of table      | Navigates to Report Runner page.                                           | screenshots/report-runner-button.png     |
| Column Manager (☰ icon)  | Above table             | Dropdown to show/hide table columns.                                          | screenshots/column-manager.png             |
| Pagination Controls      | Below table             | Change page, set records per page.                                            | screenshots/pagination.png                 |

#### Data Flow

- **Fetching Data:**
  - On page load, calls `fetchAllReports()` from `reportBuilderAPI.js`.
  - Filters for URL reports only (`isSql: false`).
  - Stores result in local state (`useState`).
  - Shows loading spinner while fetching, error alert if failed.

- **Adding Data:**
  - On "+ ADD" button, opens modal. On submit, calls `addSQLReport()` with `isSql: false`.
  - On success, closes modal and refreshes data by calling `fetchAllReports()` again.

- **Editing Data:**
  - On "Edit" (⋮ menu), opens modal with pre-filled data. On submit, calls `updateSQLReport()`.
  - On success, closes modal and refreshes data.

- **Deleting Data:**
  - On "Delete" (⋮ menu), opens confirm dialog. On confirm, calls `deleteSQLReport()`.
  - On success, refreshes data.

- **Setup Configuration:**
  - On "SET UP" button, opens setup modal for URL report configuration.

- **Pagination/Filtering:**
  - Controlled by state. Changing page or filter updates visible data.

- **Error Handling:**
  - Shows error messages via alerts or toasts.
  - Handles loading and empty states.

#### Screenshot Reference
- See: `public/images/screenshots/report-builder-url-add-modal.png`
- See: `public/images/screenshots/report-builder-url-setup-modal.png`
- See: `public/images/screenshots/report-builder-url-edit-modal.png`
- See: `public/images/screenshots/report-builder-url-delete.png`
- See: `public/images/screenshots/report-runner-button.png`
- See: `public/images/screenshots/column-manager.png`
- See: `public/images/screenshots/pagination.png`

---

### Report Runner Page (`src/pages/ReportRunner.js`)

#### UI Buttons & Actions

| Button Label/Icon         | Location/Context         | Action/Effect                                                                 | Screenshot Reference                        |
|--------------------------|-------------------------|-------------------------------------------------------------------------------|---------------------------------------------|
| Run Report               | Report card             | Executes the report and displays results. Calls `runReport()` API.    | screenshots/report-runner-run.png  |
| Download                 | Report card             | Downloads report results as file. Calls `downloadFile()` function. | screenshots/report-runner-download.png |
| View Details             | Report card             | Opens modal with detailed report information. | screenshots/report-runner-details.png |

#### Data Flow

- **Fetching Data:**
  - On page load, calls `fetchAllReports()` from `reportBuilderAPI.js`.
  - Displays reports in card format.
  - Shows loading spinner while fetching, error alert if failed.

- **Running Reports:**
  - On "Run Report" button, calls `runReport()` API.
  - Displays results in modal or new window.

- **Downloading Reports:**
  - On "Download" button, calls `downloadFile()` function.
  - Downloads report in specified format (Excel, PDF, etc.).

- **Viewing Details:**
  - On "View Details" button, opens modal with report information.

- **Error Handling:**
  - Shows error messages via alerts or toasts.
  - Handles loading and empty states.

#### Screenshot Reference
- See: `public/images/screenshots/report-runner-run.png`
- See: `public/images/screenshots/report-runner-download.png`
- See: `public/images/screenshots/report-runner-details.png`

---

### Dashboard Builder Page (`src/pages/DashboardBuilder.js`)

#### UI Buttons & Actions

| Button Label/Icon         | Location/Context         | Action/Effect                                                                 | Screenshot Reference                        |
|--------------------------|-------------------------|-------------------------------------------------------------------------------|---------------------------------------------|
| + ADD                    | Top right of table      | Opens modal to add a new dashboard. On submit, creates new dashboard.    | screenshots/dashboard-builder-add-modal.png  |
| SET UP                   | Table row, first column | Navigates to dashboard setup/configuration page. | screenshots/dashboard-builder-setup.png |
| Edit (⋮ menu)            | Table row, last column  | Opens modal to edit dashboard. On submit, updates dashboard. | screenshots/dashboard-builder-edit-modal.png |
| Delete (⋮ menu)          | Table row, last column  | Opens confirm dialog. On confirm, deletes dashboard.                 | screenshots/dashboard-builder-delete.png     |
| DASHBOARD RUNNER         | Top right of table      | Navigates to Dashboard Runner page.                                           | screenshots/dashboard-runner-button.png     |

#### Data Flow

- **Fetching Data:**
  - Uses local state with sample dashboard data.
  - Displays dashboards in table format.
  - Shows loading spinner while fetching, error alert if failed.

- **Adding Data:**
  - On "+ ADD" button, opens modal. On submit, adds to local state.
  - On success, closes modal and updates state.

- **Editing Data:**
  - On "Edit" (⋮ menu), opens modal with pre-filled data. On submit, updates local state.
  - On success, closes modal and updates state.

- **Deleting Data:**
  - On "Delete" (⋮ menu), opens confirm dialog. On confirm, removes from local state.
  - On success, updates state.

- **Setup Configuration:**
  - On "SET UP" button, navigates to dashboard configuration page.

- **Error Handling:**
  - Shows error messages via alerts or toasts.
  - Handles loading and empty states.

#### Screenshot Reference
- See: `public/images/screenshots/dashboard-builder-add-modal.png`
- See: `public/images/screenshots/dashboard-builder-setup.png`
- See: `public/images/screenshots/dashboard-builder-edit-modal.png`
- See: `public/images/screenshots/dashboard-builder-delete.png`
- See: `public/images/screenshots/dashboard-runner-button.png`

---

### Dashboard Runner Page (`src/pages/DashboardRunner.js`)

#### UI Buttons & Actions

| Button Label/Icon         | Location/Context         | Action/Effect                                                                 | Screenshot Reference                        |
|--------------------------|-------------------------|-------------------------------------------------------------------------------|---------------------------------------------|
| Refresh                  | Dashboard header         | Refreshes dashboard data. Calls `fetchDashboard()` API.    | screenshots/dashboard-runner-refresh.png  |
| Export                   | Dashboard header         | Exports dashboard as image or PDF. | screenshots/dashboard-runner-export.png |
| Settings                 | Dashboard header         | Opens dashboard settings modal. | screenshots/dashboard-runner-settings.png |

#### Data Flow

- **Fetching Data:**
  - On page load, calls `DashboardService.getById(id)` to fetch dashboard configuration.
  - Parses dashboard model and renders widgets.
  - Shows loading spinner while fetching, error alert if failed.

- **Rendering Widgets:**
  - Maps dashboard configuration to chart components.
  - Renders each widget with its specific configuration.

- **Refreshing Data:**
  - On "Refresh" button, calls `fetchDashboard()` API.
  - Updates dashboard with fresh data.

- **Exporting Dashboard:**
  - On "Export" button, exports dashboard as image or PDF.

- **Error Handling:**
  - Shows error messages via alerts or toasts.
  - Handles loading and empty states.

#### Screenshot Reference
- See: `public/images/screenshots/dashboard-runner-refresh.png`
- See: `public/images/screenshots/dashboard-runner-export.png`
- See: `public/images/screenshots/dashboard-runner-settings.png`

---

### Sequence Generator Page (`src/pages/SequenceGenerator.js`)

#### UI Buttons & Actions

| Button Label/Icon         | Location/Context         | Action/Effect                                                                 | Screenshot Reference                        |
|--------------------------|-------------------------|-------------------------------------------------------------------------------|---------------------------------------------|
| + ADD                    | Top right of table      | Opens modal to add a new sequence. On submit, calls `createSequence()`.    | screenshots/sequence-generator-add-modal.png  |
| Edit (⋮ menu)            | Table row, first column | Opens modal to edit sequence. On submit, calls `updateSequence()`. | screenshots/sequence-generator-edit-modal.png |
| Delete (⋮ menu)          | Table row, first column | Opens confirm dialog. On confirm, calls `deleteSequence()`.                 | screenshots/sequence-generator-delete.png     |
| EXPORT                   | Top right of table      | Exports current table data as XLSX.                                           | screenshots/sequence-generator-export.png     |
| Column Manager (☰ icon)  | Above table             | Dropdown to show/hide table columns.                                          | screenshots/column-manager.png             |
| Pagination Controls      | Below table             | Change page, set records per page.                                            | screenshots/pagination.png                 |

#### Data Flow

- **Fetching Data:**
  - On page load, calls `getAllSequences()` from `sequenceGeneratorAPI.js`.
  - Stores result in local state (`useState`).
  - Shows loading spinner while fetching, error alert if failed.

- **Adding Data:**
  - On "+ ADD" button, opens modal. On submit, calls `createSequence()`.
  - On success, closes modal and refreshes data by calling `getAllSequences()` again.

- **Editing Data:**
  - On "Edit" (⋮ menu), opens modal with pre-filled data. On submit, calls `updateSequence()`.
  - On success, closes modal and refreshes data.

- **Deleting Data:**
  - On "Delete" (⋮ menu), opens confirm dialog. On confirm, calls `deleteSequence()`.
  - On success, refreshes data.

- **Pagination/Filtering:**
  - Controlled by state. Changing page or filter updates visible data.

- **Error Handling:**
  - Shows error messages via alerts or toasts.
  - Handles loading and empty states.

#### Screenshot Reference
- See: `public/images/screenshots/sequence-generator-add-modal.png`
- See: `public/images/screenshots/sequence-generator-edit-modal.png`
- See: `public/images/screenshots/sequence-generator-delete.png`
- See: `public/images/screenshots/sequence-generator-export.png`
- See: `public/images/screenshots/column-manager.png`
- See: `public/images/screenshots/pagination.png`

---

### Sign In Page (`src/pages/SignIn.js`)

#### Purpose
Clean, modern sign-in interface using Tailwind CSS and Heroicons without any boilerplate code.

#### Dependencies
- React (functional component, hooks)
- Tailwind CSS classes for styling
- Heroicons (outline style) for Google and GitHub logos
- React Router for navigation
- Local component state only (no external state management)

#### Key Functions/Exports
- `SignIn` component (default export)
- Form validation and submission
- Tab switching between Sign In and Sign Up modes
- Social login button placeholders

#### How to Build

**UI Components:**
- Responsive card layout (max-width 420px on ≥ sm screens)
- Brand logo with blue background and "D" letter
- Two-tab switch (Sign In/Sign Up)
- Email and password form fields
- Remember me checkbox and forgot password link
- Social login buttons (Google, GitHub)
- Legal copy and footer

**Data Flow:**
- Form submission logs {email, password, rememberMe} to console
- Simple required validation with inline error messages
- Tab switching manages local state for Sign In/Sign Up modes

**User Actions:**
- Sign in form submission
- Tab switching between Sign In and Sign Up
- Social login button clicks (placeholder navigation)
- Forgot password link navigation

**Validation & Error Handling:**
- Required field validation
- Inline error messages below empty fields
- Form submission prevention on validation failure

#### Technical Requirements
- **Styling**: Tailwind CSS classes only (no external CSS files)
- **Icons**: Heroicons outline style
- **Responsive**: Centered card with fixed width on larger screens
- **Accessible**: Proper labels, aria-labels, focus rings
- **Animation**: Subtle fade-in on mount
- **File Size**: ≤ 200 lines (excluding blank lines & comments)

#### Screenshot Reference
- See: `public/images/screenshots/signin-submit.png`
- See: `public/images/screenshots/signin-forgot-password.png`
- See: `public/images/screenshots/signin-google.png`
- See: `public/images/screenshots/signin-github.png`

---

### Sign Up Page (`src/pages/SignUp.js`)

#### UI Buttons & Actions

| Button Label/Icon         | Location/Context         | Action/Effect                                                                 | Screenshot Reference                        |
|--------------------------|-------------------------|-------------------------------------------------------------------------------|---------------------------------------------|
| Sign Up                  | Form submit button       | Submits registration form. Calls `signUp()` API.    | screenshots/signup-submit.png  |
| Sign In                  | Form link               | Navigates to sign in page. | screenshots/signup-signin-link.png |

#### Data Flow

- **Form Submission:**
  - On "Sign Up" button, validates form and calls `signUp()` API.
  - On success, stores user data in localStorage and redirects to MenuMaintenance.
  - On error, shows error message.

- **Navigation:**
  - On "Sign In" link, navigates to sign in page.

- **Error Handling:**
  - Shows error messages for registration failures.
  - Handles loading states during registration.

#### Screenshot Reference
- See: `public/images/screenshots/signup-submit.png`
- See: `public/images/screenshots/signup-signin-link.png`

---

### Profile Page (`src/pages/Profile.js`)

#### UI Buttons & Actions

| Button Label/Icon         | Location/Context         | Action/Effect                                                                 | Screenshot Reference                        |
|--------------------------|-------------------------|-------------------------------------------------------------------------------|---------------------------------------------|
| Choose File              | Profile image section    | Opens file dialog to select profile image.    | screenshots/profile-choose-file.png  |
| Change password          | Password section         | Navigates to password reset page. | screenshots/profile-change-password.png |
| Logout other sessions    | Security section         | Logs out all sessions except current. | screenshots/profile-logout-sessions.png |
| Deactivate account       | Deactivation section     | Opens deactivation confirmation dialog. | screenshots/profile-deactivate.png |

#### Data Flow

- **Profile Image:**
  - On "Choose File" button, opens file dialog.
  - Handles image upload and preview.

- **Password Change:**
  - On "Change password" link, navigates to password reset page.

- **Session Management:**
  - On "Logout other sessions" button, calls logout API for other sessions.

- **Account Deactivation:**
  - On "Deactivate account" button, opens confirmation dialog.
  - On confirm, calls deactivation API.

- **Error Handling:**
  - Shows error messages for failed operations.
  - Handles loading states during operations.

#### Screenshot Reference
- See: `public/images/screenshots/profile-choose-file.png`
- See: `public/images/screenshots/profile-change-password.png`
- See: `public/images/screenshots/profile-logout-sessions.png`
- See: `public/images/screenshots/profile-deactivate.png`

---

## Screenshots Folder Documentation

### Purpose
The `public/images/screenshots/` folder serves as a centralized repository for UI screenshots used throughout the project documentation. These screenshots provide visual references for:

- **Onboarding**: New team members can see the actual UI they'll be working with
- **QA Testing**: Quality assurance teams can reference expected UI states
- **Documentation**: Technical writers can include visual examples
- **Bug Reports**: Developers can reference specific UI issues
- **Feature Requests**: Stakeholders can see current vs. proposed UI states

### Folder Structure
```
public/images/screenshots/
├── user-maintenance-add-modal.png
├── user-maintenance-edit-modal.png
├── user-maintenance-delete.png
├── menu-maintenance-add-modal.png
├── menu-maintenance-edit-modal.png
├── menu-maintenance-delete.png
├── access-type-add-modal.png
├── access-type-edit-modal.png
├── access-type-delete.png
├── system-parameter-add-modal.png
├── system-parameter-edit-modal.png
├── system-parameter-delete.png
├── modules-add-modal.png
├── modules-edit-modal.png
├── modules-delete.png
├── submenu-maintenance-add-modal.png
├── submenu-maintenance-edit-modal.png
├── submenu-maintenance-delete.png
├── menu-access-control-add-modal.png
├── menu-access-control-edit-modal.png
├── menu-access-control-delete.png
├── menu-access-control-sync.png
├── api-registry-add-modal.png
├── api-registry-edit-modal.png
├── api-registry-delete.png
├── report-add-modal.png
├── report-setup-modal.png
├── report-edit-modal.png
├── report-delete.png
├── report-runner-button.png
├── report-builder-url-add-modal.png
├── report-builder-url-setup-modal.png
├── report-builder-url-edit-modal.png
├── report-builder-url-delete.png
├── report-runner-run.png
├── report-runner-download.png
├── report-runner-details.png
├── dashboard-builder-add-modal.png
├── dashboard-builder-setup.png
├── dashboard-builder-edit-modal.png
├── dashboard-builder-delete.png
├── dashboard-runner-button.png
├── dashboard-runner-refresh.png
├── dashboard-runner-export.png
├── dashboard-runner-settings.png
├── sequence-generator-add-modal.png
├── sequence-generator-edit-modal.png
├── sequence-generator-delete.png
├── sequence-generator-export.png
├── signin-submit.png
├── signin-forgot-password.png
├── signin-google.png
├── signin-github.png
├── signup-submit.png
├── signup-signin-link.png
├── profile-choose-file.png
├── profile-change-password.png
├── profile-logout-sessions.png
├── profile-deactivate.png
├── column-manager.png
├── pagination.png
└── README.md
```

### Naming Convention
- **Format**: `{page-name}-{action}-{context}.png`
- **Examples**:
  - `user-maintenance-add-modal.png` - Add modal on User Maintenance page
  - `menu-access-control-sync.png` - Sync button on Menu Access Control page
  - `report-runner-download.png` - Download button on Report Runner page

### Usage in Documentation
Screenshots are referenced throughout this document using the format:
```markdown
- See: `public/images/screenshots/{filename}.png`
```

### Best Practices

#### Screenshot Quality
- **Resolution**: Minimum 1920x1080 for desktop, 375x667 for mobile
- **Format**: PNG for UI screenshots, JPG for photos
- **File Size**: Keep under 2MB for optimal loading
- **Compression**: Use lossless compression for UI elements

#### Content Guidelines
- **Capture Complete UI**: Include full modal, form, or table
- **Show Context**: Include surrounding elements for context
- **Highlight Actions**: Use arrows or circles to highlight buttons/actions
- **Consistent State**: Capture the same state across related screenshots

#### Organization
- **Group by Page**: Keep related screenshots together
- **Version Control**: Include screenshots in git for tracking changes
- **Backup**: Maintain backup copies of important screenshots
- **Documentation**: Update this section when adding new screenshots

### Maintenance
- **Regular Updates**: Update screenshots when UI changes
- **Version Tracking**: Tag screenshots with app versions
- **Cleanup**: Remove outdated screenshots
- **Review**: Periodically review and update documentation

### Integration with Development
- **Screenshot Automation**: Consider automated screenshot generation
- **Visual Regression Testing**: Use screenshots for UI testing
- **Design Reviews**: Include screenshots in design review processes
- **User Testing**: Use screenshots in user testing sessions

---

## Summary

This comprehensive documentation now includes:

1. **Complete API Integration Guide** - All endpoints, payloads, and usage
2. **Detailed Page Documentation** - Every button, action, and data flow for all pages
3. **Screenshot References** - Visual documentation for all UI elements
4. **Data Flow Explanations** - How data is fetched, processed, and displayed
5. **Error Handling** - How errors are managed across the application
6. **Best Practices** - Guidelines for maintaining and updating documentation

This document serves as a complete reference for:
- **Developers** - Understanding code structure and API usage
- **QA Teams** - Testing functionality and UI elements
- **New Team Members** - Onboarding and learning the system
- **Stakeholders** - Understanding system capabilities and features

**Last Updated**: [Current Date]
**Version**: 1.0
**Maintained By**: Development Team