# UI/UX Designer Implementation

## Overview
This skill implements a design system-aware component generator that creates HTML/CSS following your established design patterns.

## Process Flow
1. Receive component request from user
2. Identify component type and requirements
3. Apply design system specifications (colors, spacing, typography)
4. Generate accessible HTML with proper ARIA attributes
5. Create CSS with your design system values
6. Ensure responsive behavior
7. Output complete, ready-to-use code

## Implementation Details

### Step 1: Component Analysis
- Parse user request to identify component type
- Determine required states (default, hover, focus, active, disabled)
- Identify any special requirements or variations

### Step 2: Design System Application
- Apply appropriate colors from your palette:
  * Primary: #2563eb (blue), #1d4ed8 (blue dark), #3b82f6 (blue light)
  * Secondary: #7c3aed (purple), #6d28d9 (purple dark), #8b5cf6 (purple light)
  * Neutrals for backgrounds and text
- Apply spacing using your scale: xs (4px), sm (8px), md (16px), lg (24px), xl (32px), xxl (48px), xxxl (64px)
- Apply typography using your font stacks and size scale

### Step 3: Accessibility Implementation
- Add proper ARIA attributes where needed
- Ensure proper semantic HTML
- Apply focus states for keyboard navigation
- Follow WCAG guidelines for color contrast

### Step 4: Responsive Design
- Implement mobile-first approach
- Apply appropriate breakpoints
- Ensure touch-friendly targets (44px minimum)
- Create mobile-specific layouts when needed

### Step 5: Code Generation
- Generate clean, well-commented HTML
- Create efficient CSS with your design system values
- Include any necessary JavaScript for interactive components
- Format code for readability