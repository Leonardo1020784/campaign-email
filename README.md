# Campaign Creation Flow

This project implements a multi-step campaign creation UI with advanced UX and AI tooling, inspired by modern SaaS onboarding flows.

---

## Setup Instructions

1. **Install dependencies**  
   Make sure you are using a Next.js/React app with Tailwind CSS and Lucide React installed.

   ```bash
   npm install lucide-react
   # or
   yarn add lucide-react
   ```

2. **Add the component**  
   Copy `Campaign.tsx` into your `components/` directory.

3. **Use the component**  
   Import and render `<Campaign />` in your page, e.g. in `app/page.tsx` or any relevant route.

   ```tsx
   import Campaign from "@/components/Campaign";
   export default function Page() {
     return <Campaign />;
   }
   ```

---

## AI Tools Used and Key Prompts

- **GitHub Copilot Chat**: Used for iterative code generation, UI/UX improvements, prompt-driven feature additions, and edge-case handling.
- **Key Prompts**:
  - “Build a multi-step campaign creation flow with Tailwind and Lucide icons”
  - “Add activity indicator with a spinning gradient ring and bot icon”
  - “Create step for email generation, with toolbar for rich text editing”
  - “Make all campaign cards the same size and gradient borders have radius”
  - “Implement selection, highlight, and zoom for existing product cards”
  - “Polish checkboxes as circular radios, and chips for email seeding accounts”
  - “Add step bar (not implemented, see improvements below)”
  - “Design for real ‘back’/‘next’ logic and sidebar pressable logic (see improvements)”

---

## Design Decisions

- **Step-based UI**: Clear, linear progression using a single component and explicit step state.
- **Consistent Card Sizing**: All choice cards (campaign type, integrations, email provider) are fixed height and width for visual balance.
- **Gradient Borders**: Used for step containers and selected cards, with rounded corners and subtle thickness for a clean, modern look.
- **Activity Indicators**: Custom SVG ring with animated gradient and Lucide bot icon for AI/processing steps.
- **Toolbar for Email Draft**: Rich-text prompt bar for bold, italic, underline, link, merge tags, and “Cheerify” (AI) actions.
- **Accessible Interactions**: Pressable areas use semantic buttons, keyboard navigation, and visible focus/hover states.
- **Responsive Layout**: Uses flex/grid for mobile and desktop support.
- **Componentized**: All steps are part of a single file, but UI is structured for easy refactor into smaller components.

---

## What I'd Improve With More Time

- **Step Progress Bar**: Add a visual indicator at the top showing the current step and progress (e.g., `Step 2 of 6` with a bar or breadcrumb).
- **Sidebar/Navigation Logic**: Connect sidebar pressables (if present) for non-linear navigation or direct step jumps.
- **Back Button AI Handling**: When “Back” is used in AI/processing screens, allow users to cancel and return to previous input.
- **State Management**: Refactor to use `useReducer` or state machines for robust, scalable logic.
- **Accessibility**: Improved ARIA roles, labels, and keyboard shortcuts.
- **Validation & Error Handling**: Add field validation, error toasts, and edge-case handling.
- **Real AI Integration**: Connect “Cheerify” and “Regenerate with AI” buttons to actual AI endpoints or Copilot APIs for content generation.
- **Animations**: Add subtle transitions for step changes, card selection, and loading states.
- **File Upload Previews**: Show better previews or parsing for uploaded CSV/PDF files.
- **i18n/Localization**: Ready the UI for multiple languages.

---

## AI Copilot 41 5 Got & Design Decisions

- **Copilot 41 5**: Used for both UI and logic suggestions, as well as code polish and AI prompt workflow.
- **Prompt-driven design**: Each UI/UX improvement started from a concrete prompt or user feedback, with AI proposing both design and code.
- **Base on First Step**: The first step (campaign type) set the tone for card sizing, border radii, selection gradients, and user navigation—these patterns were then repeated for all similar steps.

---

## Known Limitations

- Visual step bar is not implemented, but this is noted as an improvement for future iterations.
- Sidebar logic for step-jumping is not yet connected.
- “Back” during AI steps (activity indicators) does not cancel the process (could be improved with real async logic).
- All AI actions are front-end only (no backend integration).

---

## License

MIT
