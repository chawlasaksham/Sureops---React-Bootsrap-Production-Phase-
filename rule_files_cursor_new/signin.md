Tech stack & conventions
• React (functional component, hooks)
• Tailwind CSS classes for all styling (no external CSS files)
• Heroicons (outline style) for the Google and GitHub logos
• React Router navigation for “Sign Up”, “Forgot password?”, and social-sign-in buttons (use to="#" placeholders)
• No state management library – local component state only.
• Fully responsive: card stays centered vertically & horizontally; fixed width ≈ 420 px on ≥ sm screens, full-width with safe padding on xs.
• Accessible: proper label/htmlFor, aria-label where icons are used, focus rings via focus:ring-2 focus:ring-blue-500.
• Animation: subtle fade-in on first mount with Tailwind’s animate-fadeIn (define a keyframe in the component’s <style> tag if needed).
Layout details
Outer flex container ➜ min-h-screen bg-gray-50 (light grey background).
Centered card ➜ white, rounded-2xl, shadow-xl, px-12 py-10, width 100 % max-w-md.
Brand row: 32 × 32 square logo box with blue background + uppercase “D” (white text), brand name “CloundnSure” in medium weight.
Heading: Welcome Back (font-bold text-2xl md:text-3xl), subheading: “Sign in to your account” (text-sm text-gray-500).
Two-tab switch (Sign In active in blue, Sign Up inactive light-gray) built with inline buttons; active tab ➜ bg-blue-600 text-white.
Form
• Email Address label and input (type="email", placeholder “Enter your email address”).
• Password label and input (type="password", placeholder “Enter your password”).
• Inline row: checkbox “Remember me” + link Forgot password? (blue text-xs, right-aligned).
• Submit button: full width, bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg.
Divider: thin horizontal lines with “Or continue with” centered text-sm text-gray-500.
Social buttons (stacked):
• Google → outline button (border border-gray-300) with Google G icon (Heroicons “globe-alt” as placeholder) and label.
• GitHub → outline button with GitHub mark icon.
Legal copy under social buttons: text-xs center-aligned, include links Terms of Service & Privacy Policy (blue, underlined on hover).
Footer outside card: “© 2024 DocuAI. All rights reserved.” centered, text-xs text-gray-400.
Functionality
• Form submission: prevent default, log {email, password, rememberMe} to console (placeholder – no backend).
• Add simple required validation; show inline red text below fields if empty.
• Tab switch sets local mode state so the component could later reuse the same layout for Sign Up (but only Sign In form is rendered now).
Deliverables
• Export the component as default.
• Include an example usage snippet (e.g., in App.jsx) that just renders <SignInCard />.
• Keep the file ≤ 200 lines (excluding blank lines & comments).
Ready to generate — go