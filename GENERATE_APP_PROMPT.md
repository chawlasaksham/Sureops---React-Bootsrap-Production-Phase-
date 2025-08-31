# React Bootstrap Application Generation Prompt

## Overview
You are tasked with generating a complete React Bootstrap application based on the comprehensive documentation provided in `PROJECT_RULES.md` and the accompanying screenshots in the `public/images/screenshots/` folder. This is a full-stack administrative dashboard application with user management, menu control, reporting, and dashboard functionality.

## Project Structure
Generate a React application with the following structure:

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
│   ├── APIRegistry.js
│   ├── Dashboard.js
│   ├── DashboardBuilder.js
│   ├── DashboardRunner.js
│   ├── MenuAccessControl.js
│   ├── MenuMaintenance.js
│   ├── Modules.js
│   ├── Profile.js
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
├── services/
│   ├── accessTypeAPI.js
│   ├── apiRegistryAPI.js
│   ├── authService.js
│   ├── DashboardService.js
│   ├── menuAccessControlAPI.js
│   ├── MenuMaintenanceAPI.js
│   ├── menuService.js
│   ├── reportBuilderAPI.js
│   ├── reportRunnerAPI.js
│   ├── sequenceGeneratorAPI.js
│   ├── systemParameterAPI.js
│   ├── userGroupMaintenanceAPI.js
│   └── userMaintenanceAPI.js
├── utils/
│   └── tokenService.js
├── styles/
│   └── custom.css
└── App.js
```

## Key Requirements

### 1. Authentication System
- Implement SignIn/SignUp pages with form validation
- Use JWT token-based authentication
- Store user data in localStorage
- Implement protected routes
- Include social login options (Google, GitHub)

### 2. Navigation & Layout
- Create responsive Navbar with 4 main navigation icons (Home, Dashboard, Reports, Setup)
- Implement collapsible Sidebar with menu items
- Create MainLayout wrapper component for consistent page structure
- Use React Router for navigation

### 3. Data Management Pages
All maintenance pages should include:
- **CRUD Operations**: Add, Edit, Delete functionality
- **Table Display**: Responsive Bootstrap tables with pagination
- **Column Management**: Show/hide columns functionality
- **Export Features**: XLSX export capability
- **Form Validation**: Required field validation with error messages
- **Loading States**: Spinner during API calls
- **Error Handling**: Toast notifications for success/error states

### 4. API Integration
Implement all API services as documented in PROJECT_RULES.md:
- Use proper error handling and loading states
- Implement token-based authentication headers
- Handle API responses and errors gracefully
- Use async/await for API calls

### 5. UI/UX Standards
- Use Bootstrap 5 components consistently
- Implement responsive design for all screen sizes
- Use consistent color scheme and spacing
- Include hover effects on interactive elements
- Implement proper form validation with visual feedback
- Use modal dialogs for Add/Edit operations
- Include confirmation dialogs for delete operations

### 6. Dashboard Functionality
- Create dashboard builder with drag-and-drop widgets
- Implement various chart types (Bar, Line, Pie, Doughnut, etc.)
- Create dashboard runner for viewing dashboards
- Include widget configuration options

### 7. Reporting System
- Implement SQL report builder
- Create URL-based report builder
- Build report runner for executing reports
- Include export functionality for reports

## Component Specifications

### Reusable Components

#### ColumnManager.js
- Dropdown menu for column visibility toggle
- Select all/none functionality
- Consistent styling across all pages

#### ConfirmDialog.js
- Generic confirmation modal
- Customizable title and message
- Confirm/Cancel actions

#### ToastAlert.js
- Success, error, warning, info toast types
- Auto-dismiss functionality
- Customizable duration

#### MenuFormModal.js
- Generic form modal for menu operations
- Form validation
- Add/Edit functionality

#### MenuTable.js
- Generic table for menu data display
- Action dropdown integration
- Consistent table styling

### Page Components

Each page should follow the pattern documented in PROJECT_RULES.md:

1. **State Management**: Use React hooks (useState, useEffect, useCallback)
2. **API Integration**: Call appropriate API services
3. **Form Handling**: Implement form validation and submission
4. **Error Handling**: Show appropriate error messages
5. **Loading States**: Display loading spinners during operations
6. **Pagination**: Implement client-side pagination
7. **Export**: Include XLSX export functionality

## API Endpoints

Use the exact endpoints documented in PROJECT_RULES.md:

### Authentication
- POST `/api/auth/register` - User registration
- POST `/api/auth/login` - User login

### User Management
- GET `/api/getAllAppUser` - Get all users
- POST `/api/addOneAppUser` - Add user
- PUT `/updateAppUser/{userId}` - Update user
- DELETE `/deleteAppUser/{id}` - Delete user

### User Group Management
- GET `/api/getAllUsrGrp` - Get all user groups
- POST `/api/addOneAppUserGroup` - Add user group
- PUT `/api/updateAppUserGroup/{groupId}` - Update user group
- DELETE `/api/deleteAppUserGroup/{groupId}` - Delete user group

### Menu Management
- GET `/api1/submenu1` - Get menu items
- POST `/api1/Sec_menuDet/` - Add/Update menu items
- DELETE `/api1/menu/{id}` - Delete menu item

### Access Control
- GET `/token/access_type/Accesstype` - Get access types
- POST `/token/access_type/Accesstype` - Add access type
- PUT `/token/access_type/Accesstype/{id}` - Update access type
- DELETE `/token/access_type/Accesstype/{id}` - Delete access type

### System Parameters
- GET `/sysparam/getSysParams/1` - Get system parameters
- PUT `/sysparam/updateSysParams/1` - Update system parameters

### Reports
- POST `/Rpt_builder2/Rpt_builder2` - Add SQL report
- PUT `/Rpt_builder2/Rpt_builder2/{id}` - Update SQL report
- DELETE `/Rpt_builder2/Rpt_builder2/{id}` - Delete SQL report

## Styling Requirements

### CSS Framework
- Use Bootstrap 5 as the primary CSS framework
- Include custom CSS for specific styling needs
- Ensure responsive design across all devices

### Color Scheme
- Primary: Bootstrap default blue (#0d6efd)
- Secondary: Bootstrap default gray (#6c757d)
- Success: Bootstrap default green (#198754)
- Danger: Bootstrap default red (#dc3545)
- Warning: Bootstrap default yellow (#ffc107)
- Info: Bootstrap default cyan (#0dcaf0)

### Typography
- Use Bootstrap default font stack
- Maintain consistent heading hierarchy
- Ensure proper contrast ratios

## Dependencies

Include these packages in package.json:

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.8.0",
    "react-bootstrap": "^2.7.0",
    "bootstrap": "^5.2.0",
    "react-icons": "^4.8.0",
    "react-hot-toast": "^2.4.0",
    "xlsx": "^0.18.5",
    "moment": "^2.29.4",
    "react-grid-layout": "^1.3.4",
    "recharts": "^2.5.0"
  }
}
```

## Implementation Guidelines

### 1. Code Quality
- Use functional components with hooks
- Implement proper error boundaries
- Use TypeScript-like prop validation
- Follow React best practices
- Include proper comments and documentation

### 2. Performance
- Implement proper memoization where needed
- Use React.memo for expensive components
- Optimize re-renders with useCallback and useMemo
- Implement proper loading states

### 3. Security
- Implement proper input validation
- Sanitize user inputs
- Use HTTPS for API calls
- Implement proper authentication checks

### 4. Accessibility
- Include proper ARIA labels
- Ensure keyboard navigation
- Maintain proper focus management
- Use semantic HTML elements

## Testing Considerations

### Unit Testing
- Test individual components
- Test API service functions
- Test utility functions
- Mock external dependencies

### Integration Testing
- Test user workflows
- Test API integration
- Test form submissions
- Test navigation flows

### Visual Testing
- Compare with provided screenshots
- Test responsive design
- Test cross-browser compatibility
- Test accessibility features

## Deployment Considerations

### Build Configuration
- Configure proper build scripts
- Set up environment variables
- Configure proper asset optimization
- Set up proper routing for SPA

### Environment Setup
- Development environment
- Staging environment
- Production environment
- Environment-specific configurations

## Documentation Requirements

### Code Documentation
- Include JSDoc comments for functions
- Document component props
- Include usage examples
- Document API integration patterns

### User Documentation
- Create user guides for each feature
- Include screenshots in documentation
- Provide troubleshooting guides
- Create admin documentation

## Quality Assurance

### Code Review Checklist
- [ ] All components follow React best practices
- [ ] API integration is properly implemented
- [ ] Error handling is comprehensive
- [ ] Loading states are implemented
- [ ] Form validation is complete
- [ ] Responsive design is working
- [ ] Accessibility requirements are met
- [ ] Performance optimizations are in place

### Testing Checklist
- [ ] All CRUD operations work correctly
- [ ] Form validation prevents invalid submissions
- [ ] Pagination works on all pages
- [ ] Export functionality works
- [ ] Navigation between pages works
- [ ] Authentication flow works
- [ ] Error messages are displayed properly
- [ ] Loading states are shown during operations

## Final Deliverables

1. **Complete React Application** with all pages and components
2. **API Service Layer** with all documented endpoints
3. **Reusable Components** for consistent UI
4. **Styling** with Bootstrap and custom CSS
5. **Routing Configuration** for all pages
6. **Authentication System** with protected routes
7. **Error Handling** throughout the application
8. **Loading States** for all async operations
9. **Form Validation** for all inputs
10. **Export Functionality** for data tables
11. **Responsive Design** for all screen sizes
12. **Documentation** for code and usage

## Instructions for AI Assistant

When generating this application:

1. **Reference PROJECT_RULES.md** for detailed specifications of each page
2. **Use screenshots** as visual references for UI implementation
3. **Follow the exact API endpoints** documented in the rules
4. **Implement all documented buttons and actions** for each page
5. **Use the specified data flow** for each page
6. **Include all error handling** as documented
7. **Implement proper loading states** for all operations
8. **Follow the UI/UX standards** outlined in the documentation
9. **Create reusable components** for consistent functionality
10. **Ensure responsive design** works on all devices

Generate the complete application step by step, starting with the core components and services, then building each page according to the specifications in PROJECT_RULES.md. 