Objective
Create a React component styled with Tailwind CSS that renders a "Report Builder (SQL)" screen with a data table interface and action buttons as shown in the image.
Tech stack
• React (functional component)
• Tailwind CSS for all styling
• Heroicons v2 for dropdown icon
• No external libraries like MUI, no back-end or state management
Layout & UI Requirements
Page Title: Report Builder (SQL) – large bold text (text-2xl font-semibold)
Top Right Buttons:
REPORT RUNNER — primary styled (border border-blue-600 text-blue-600 bg-white hover:bg-blue-50 rounded px-4 py-2 text-sm font-medium)
+ ADD — filled blue button (bg-blue-600 text-white px-4 py-2 rounded text-sm ml-2)
Table – horizontally scrollable, styled with Tailwind:
Headers:
Go To
Report Name
Report Description
Active
Folder Name
Action
Row example:
Go To: Blue "SET UP" button
Report Name & Description: "test"
Active: “No”
Folder Name: blank
Action: three-dot icon (vertical ellipsis)
Dropdowns
Below table left: “Manage Columns” button with dropdown arrow
Below table right:
“Users per page” select
Page info “1 - 1 of 1 Records”
Arrow buttons for pagination (prev/next)
Behavior
• All buttons should have onClick={() => {}}
• You don’t need real dropdown functionality, just placeholders
• Pagination arrows are static
• Fully responsive – table can overflow horizontally
Output Format
• A single component file (e.g., SQLReportBuilder.jsx)
• Tailwind CSS only (no external styles or component libraries)
• Complete, working layout with dummy data