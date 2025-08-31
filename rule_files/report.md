Tech stack
• React (functional components)
• Tailwind CSS for every style rule (no external CSS files)
• Heroicons v2 for icons
Layout requirements
Page heading – “All Reports” (text-3xl font-bold) at top-left.
Action buttons – two primary buttons at the top-right:
• “+ REPORT BUILDER (SQL)”  • “+ REPORT BUILDER (URL)”
Styles: bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg ml-4.
Report cards grid
Use grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6.
Card (div) styles: rounded-lg shadow border border-gray-200 p-4 w-full max-w-xs.
Card header row:
– Left: icon that indicates report type (URL = link icon, SQL = database icon).
– Center-left: bold type label (“URL Report”, “SQL Report”) in text-sm font-semibold.
– Right: status pill (Active green / Inactive gray):
<span className="text-white bg-blue-600 text-xs rounded-full px-2 py-0.5">Active</span>.
Body:
– Title (text-lg font-semibold)
– Description (text-sm text-gray-600 mt-0.5)
– “Updated: N/A” footer (text-xs text-gray-500 mt-4)

Behaviour
• Buttons may have empty onClick={() => {}}.
• Make the layout responsive; cards wrap automatically.
Output
• A single component file (ReportsPage.jsx or .tsx) that imports Heroicons, declares the dummy array, and renders the heading, buttons, and card grid.
• Everything in one file, fully styled with Tailwind.
• No backend logic, no context/state managers – purely static UI.