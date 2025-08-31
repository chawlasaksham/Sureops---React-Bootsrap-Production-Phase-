Build a React component that renders a modern dashboard UI exactly like the screenshot.
✅ Tech stack:
• React (functional components)
• Tailwind CSS for styling
• Icons from Heroicons (outline or solid as needed)
✅ Layout details:
• A top navbar with:
  – Left: square blue icon with “D”, then "CloundnSure" as bold text
  – Center: 4 icons ("Home", "Dashboard", "Reports", "Setup") with vertical layout (icon above label)
  – Right: user avatar (initials "AU") and a dropdown arrow ▼
• A left sidebar:
  – Menu items with bullets and labels: "project", "test", "dashboard", etc.
  – Some menu items are collapsible (with ▼ arrow and submenu)
  – Optional collapse/expand toggle button at the top
• A main content area:
  – Top left card: "Upload Documents" with a drag-and-drop area and a "Choose Files" button
  – Top right card: "Quick Stats" with total documents, conversations, response time, and success rate (green)
  – Middle: "Start New Chat", "Upload Documents", and "View History" cards
  – Bottom: "Recent Activity" list with items like "Uploaded Financial Report" and timestamps
  – AI Assistant card with green badge "Online & Ready", response time and model name
✅ Style and behavior:
• Responsive layout using Tailwind's grid or flex utilities
• Cards should have shadows, rounded corners, and padding
• Navbar and sidebar are fixed on desktop; sidebar collapses on mobile
• Use dummy data for all content – just build the layout
• All buttons and links can be non-functional (no routing or event handlers)
✅ Output format:
• One file (e.g., DashboardPage.jsx or DashboardPage.tsx)
• Fully styled using Tailwind
• Include icon imports from Heroicons
• No backend, no libraries other than Tailwind and Heroicons