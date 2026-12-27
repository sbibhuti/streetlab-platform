# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: showcase.visual.spec.ts >> StreetLab Visual Regression >> desktop showcase appearance
- Location: e2e\visual\showcase.visual.spec.ts:4:3

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  3629 pixels (ratio 0.01 of all image pixels) are different.

  Snapshot: streetlab-desktop.png

Call log:
  - Expect "toHaveScreenshot(streetlab-desktop.png)" with timeout 15000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 3629 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - 3629 pixels (ratio 0.01 of all image pixels) are different.

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - main [ref=e3]:
    - generic [ref=e6]:
      - generic [ref=e7]:
        - paragraph [ref=e8]: StreetLab
        - paragraph [ref=e9]: Design System / Components
      - generic [ref=e10]:
        - generic [ref=e11]: Brand theme
        - button "StreetLab" [pressed] [ref=e12]
        - button "Burger House" [ref=e13]
        - button "Green Bowl" [ref=e14]
    - generic [ref=e16]:
      - generic [ref=e17]:
        - paragraph [ref=e18]: Component Library
        - heading "Design System Showcase" [level=1] [ref=e19]
        - paragraph [ref=e20]: A centralized collection of reusable, accessible, and theme-aware UI components for the StreetLab platform and its restaurant brands.
      - generic [ref=e21]:
        - generic [ref=e22]:
          - heading "01. Foundations" [level=2] [ref=e23]
          - paragraph [ref=e24]: Typography and brand theme foundations.
        - generic [ref=e25]:
          - generic [ref=e26]:
            - paragraph [ref=e27]: Typography Scale
            - generic [ref=e28]:
              - heading "Heading One" [level=1] [ref=e29]
              - heading "Heading Two" [level=2] [ref=e30]
              - heading "Heading Three" [level=3] [ref=e31]
              - paragraph [ref=e32]: Body text example for regular content.
          - generic [ref=e33]:
            - paragraph [ref=e34]: Active Brand
            - heading "StreetLab" [level=2] [ref=e35]
            - paragraph [ref=e36]: Current theme preview.
            - generic [ref=e37]:
              - button "Primary Action" [ref=e38]
              - button "Secondary" [ref=e39]
              - button "Outline" [ref=e40]
      - generic [ref=e41]:
        - generic [ref=e42]:
          - heading "02. Actions" [level=2] [ref=e43]
          - paragraph [ref=e44]: Buttons and interactive actions.
        - generic [ref=e45]:
          - paragraph [ref=e46]: Button Variants
          - generic [ref=e47]:
            - button "Primary" [ref=e48]
            - button "Secondary" [ref=e49]
            - button "Outline" [ref=e50]
      - generic [ref=e51]:
        - generic [ref=e52]:
          - heading "04. Feedback Components" [level=2] [ref=e53]
          - paragraph [ref=e54]: Status indicators, notifications, loading states, and user feedback.
        - generic [ref=e55]:
          - heading "Badge Variants" [level=3] [ref=e56]
          - generic [ref=e57]:
            - generic [ref=e58]: Default
            - generic [ref=e59]: Primary
            - generic [ref=e60]: Success
            - generic [ref=e61]: Warning
            - generic [ref=e62]: Danger
            - generic [ref=e63]: Information
          - generic [ref=e64]:
            - paragraph [ref=e65]: Badge Sizes
            - generic [ref=e66]:
              - generic [ref=e67]: Small
              - generic [ref=e68]: Medium
              - generic [ref=e69]: Large
              - generic [ref=e70]: Pill Badge
        - generic [ref=e71]:
          - heading "Alert Variants" [level=3] [ref=e72]
          - status [ref=e73]:
            - generic [aria-hidden] [ref=e74]: ✓
            - generic [ref=e75]:
              - heading "Success" [level=3] [ref=e76]
              - generic [ref=e77]: Your order has been successfully placed.
          - alert [ref=e78]:
            - generic [aria-hidden] [ref=e79]: "!"
            - generic [ref=e80]:
              - heading "Error" [level=3] [ref=e81]
              - generic [ref=e82]: Something went wrong while processing your request.
          - status [ref=e83]:
            - generic [aria-hidden] [ref=e84]: ⚠
            - generic [ref=e85]:
              - heading "Warning" [level=3] [ref=e86]
              - generic [ref=e87]: Your session is about to expire.
          - status [ref=e88]:
            - generic [aria-hidden] [ref=e89]: ⓘ
            - generic [ref=e90]:
              - heading "Information" [level=3] [ref=e91]
              - generic [ref=e92]: New updates are available for your application.
          - status [ref=e93]:
            - generic [aria-hidden] [ref=e94]: ✓
            - generic [ref=e95]:
              - heading "Dismissible Alert" [level=3] [ref=e96]
              - generic [ref=e97]: You can dismiss this notification using the close button.
            - button "Dismiss alert" [ref=e98]: ×
        - generic [ref=e99]:
          - heading "Progress Indicators" [level=3] [ref=e100]
          - progressbar "Primary Progress" [ref=e101]:
            - generic [ref=e102]:
              - generic [ref=e103]: Primary Progress
              - generic [ref=e104]: 75%
          - progressbar "Success Progress" [ref=e107]:
            - generic [ref=e108]:
              - generic [ref=e109]: Success Progress
              - generic [ref=e110]: 100%
          - progressbar "Warning Progress" [ref=e113]:
            - generic [ref=e114]:
              - generic [ref=e115]: Warning Progress
              - generic [ref=e116]: 45%
          - progressbar "Danger Progress" [ref=e119]:
            - generic [ref=e120]:
              - generic [ref=e121]: Danger Progress
              - generic [ref=e122]: 25%
          - generic [ref=e125]:
            - paragraph [ref=e126]: Progress Sizes
            - progressbar "Progress" [ref=e127]
            - progressbar "Progress" [ref=e130]
            - progressbar "Progress" [ref=e133]
          - generic [ref=e136]:
            - paragraph [ref=e137]: Indeterminate Progress
            - progressbar "Progress" [ref=e138]
        - generic [ref=e141]:
          - heading "Loading Spinners" [level=3] [ref=e142]
          - generic [ref=e143]:
            - generic [ref=e144]:
              - status "Loading" [ref=e145]
              - generic [ref=e148]: Small
            - generic [ref=e149]:
              - status "Loading" [ref=e150]
              - generic [ref=e153]: Medium
            - generic [ref=e154]:
              - status "Loading" [ref=e155]
              - generic [ref=e158]: Large
        - generic [ref=e159]:
          - heading "Skeleton Loading" [level=3] [ref=e160]
          - paragraph [ref=e162]: Text Skeleton
          - paragraph [ref=e172]: Rectangular Skeleton
        - generic [ref=e174]:
          - heading "Tooltip Placements" [level=3] [ref=e175]
          - generic [ref=e176]:
            - button "Top" [ref=e177] [cursor=pointer]
            - button "Bottom" [ref=e179] [cursor=pointer]
            - button "Left" [ref=e181] [cursor=pointer]
            - button "Right" [ref=e183] [cursor=pointer]
        - generic [ref=e185]:
          - heading "Toast Notifications" [level=3] [ref=e186]
          - paragraph [ref=e187]: Click a button to trigger a notification.
          - generic [ref=e188]:
            - button "Success Toast" [ref=e189]
            - button "Error Toast" [ref=e190]
            - button "Warning Toast" [ref=e191]
            - button "Info Toast" [ref=e192]
      - generic [ref=e193]:
        - generic [ref=e194]:
          - heading "Command Palette" [level=2] [ref=e195]
          - paragraph [ref=e196]: Search and execute commands using a keyboard-friendly interface.
        - generic [ref=e197]:
          - paragraph [ref=e198]: Open the command palette to explore available commands.
          - button "Search commands... Ctrl + K" [ref=e199]:
            - generic [ref=e200]: Search commands...
            - generic [ref=e201]: Ctrl + K
      - generic [ref=e202]:
        - generic [ref=e203]:
          - heading "Separator" [level=2] [ref=e204]
          - paragraph [ref=e205]: Visual dividers for separating content horizontally and vertically.
        - generic [ref=e206]:
          - generic [ref=e207]:
            - heading "Horizontal" [level=3] [ref=e208]
            - paragraph [ref=e209]: Content above
            - separator [ref=e210]
            - paragraph [ref=e211]: Content below
          - generic [ref=e212]:
            - heading "Spacing variants" [level=3] [ref=e213]
            - generic [ref=e214]:
              - text: None
              - separator [ref=e215]
            - generic [ref=e216]:
              - text: Small
              - separator [ref=e217]
            - generic [ref=e218]:
              - text: Medium
              - separator [ref=e219]
            - generic [ref=e220]:
              - text: Large
              - separator [ref=e221]
          - generic [ref=e222]:
            - heading "Vertical" [level=3] [ref=e223]
            - generic [ref=e224]:
              - paragraph [ref=e225]: Overview
              - separator [ref=e226]
              - paragraph [ref=e227]: Settings
              - separator [ref=e228]
              - paragraph [ref=e229]: Activity
          - generic [ref=e230]:
            - heading "Decorative" [level=3] [ref=e231]
            - paragraph [ref=e232]: First content
            - paragraph [ref=e233]: Second content
      - generic [ref=e234]:
        - generic [ref=e235]:
          - heading "03. Form Elements" [level=2] [ref=e236]
          - paragraph [ref=e237]: Form controls, validation, and user input.
        - generic [ref=e238]:
          - generic [ref=e239]:
            - generic [ref=e240]: Email Address*
            - textbox "Email Address*" [required] [ref=e241]:
              - /placeholder: Enter your email
            - paragraph [ref=e242]: Use your registered email address.
          - generic [ref=e243]:
            - generic [ref=e244]: Phone Number
            - textbox "Phone Number" [ref=e245]:
              - /placeholder: Enter your phone number
          - generic [ref=e246]:
            - generic [ref=e247]: Customer ID
            - textbox "Customer ID" [disabled] [ref=e248]
          - generic [ref=e249]:
            - generic [ref=e250]: Invalid Email
            - textbox "Invalid Email" [invalid] [ref=e251]:
              - /placeholder: Enter email
            - paragraph [ref=e252]: Please enter a valid email address.
          - generic [ref=e254]:
            - generic [ref=e255]: Select Restaurant*
            - button "Choose a restaurant Select Restaurant*" [ref=e256]:
              - generic [ref=e257]: Choose a restaurant
              - generic [aria-hidden] [ref=e258]: ▼
            - generic [ref=e259]: Choose your preferred restaurant.
            - combobox [required] [ref=e262]
          - generic [ref=e264]:
            - generic [ref=e265]: Delivery Location
            - button "Select delivery location Delivery Location" [ref=e266]:
              - generic [ref=e267]: Select delivery location
              - generic [aria-hidden] [ref=e268]: ▼
            - generic [ref=e269]: Please select a delivery location.
            - combobox [ref=e272]
      - generic [ref=e273]:
        - heading "Advanced Form Components" [level=2] [ref=e274]
        - generic [ref=e275]:
          - heading "Textarea" [level=3] [ref=e276]
          - generic [ref=e277]:
            - generic [ref=e278]: Feedback
            - textbox "Feedback" [ref=e279]:
              - /placeholder: Enter your feedback...
            - generic [ref=e280]:
              - paragraph [ref=e282]: Maximum 250 characters.
              - generic [ref=e283]: 0/250
          - paragraph [ref=e284]: 0/250 characters
        - generic [ref=e285]:
          - heading "Checkbox" [level=3] [ref=e286]
          - generic [ref=e288]:
            - checkbox "Accept terms and conditions" [ref=e289] [cursor=pointer]
            - generic [ref=e290] [cursor=pointer]: Accept terms and conditions
          - generic [ref=e292]:
            - checkbox "Disabled checkbox" [disabled] [ref=e293]
            - generic [ref=e294]: Disabled checkbox
        - generic [ref=e295]:
          - heading "Radio Group" [level=3] [ref=e296]
          - group "Order type" [ref=e297]:
            - generic [ref=e299]:
              - generic [ref=e300]:
                - radio "Delivery" [checked] [ref=e301] [cursor=pointer]
                - generic [ref=e302] [cursor=pointer]: Delivery
              - generic [ref=e303]:
                - radio "Pickup" [ref=e304] [cursor=pointer]
                - generic [ref=e305] [cursor=pointer]: Pickup
              - generic [ref=e306]:
                - radio "Dine in" [ref=e307] [cursor=pointer]
                - generic [ref=e308] [cursor=pointer]: Dine in
        - generic [ref=e309]:
          - heading "Switch" [level=3] [ref=e310]
          - generic [ref=e312]:
            - switch "Enable notifications" [checked] [ref=e313]
            - generic [ref=e314] [cursor=pointer]
            - generic [ref=e315] [cursor=pointer]: Enable notifications
          - paragraph [ref=e316]: "Notifications: Enabled"
          - generic [ref=e318]:
            - switch "Disabled switch" [disabled] [ref=e319]
            - generic [ref=e321]: Disabled switch
        - generic [ref=e322]:
          - heading "Date Picker" [level=3] [ref=e323]
          - generic [ref=e324]:
            - generic [ref=e325]: Select a date
            - group "Select a date" [ref=e326]:
              - spinbutton "month, Select a date" [ref=e327]: mm
              - generic [aria-hidden] [ref=e328]: /
              - spinbutton "day, Select a date" [ref=e329]: dd
              - generic [aria-hidden] [ref=e330]: /
              - spinbutton "year, Select a date" [ref=e331]: yyyy
              - button "Open calendar Select a date" [ref=e332]: ▦
            - paragraph [ref=e333]: Choose a date from the calendar.
          - textbox [ref=e335]
          - paragraph [ref=e336]: "Selected date: None"
        - generic [ref=e337]:
          - heading "File Upload" [level=3] [ref=e338]
          - generic [ref=e339]:
            - generic [ref=e340]: Upload images or PDF files
            - generic [ref=e341] [cursor=pointer]:
              - button "Upload images or PDF files" [ref=e342]
              - paragraph [ref=e343]: Drag and drop files here or browse
              - paragraph [ref=e344]: "Maximum file size: 5.00 MB"
          - paragraph [ref=e345]: "Selected files: 0"
        - generic [ref=e346]:
          - heading "Rating" [level=3] [ref=e347]
          - group "Rate your experience" [ref=e348]:
            - button "1 star" [pressed] [ref=e349]:
              - text: ★
              - generic [aria-hidden] [ref=e350]: ★
            - button "2 stars" [pressed] [ref=e351]:
              - text: ★
              - generic [aria-hidden] [ref=e352]: ★
            - button "3 stars" [pressed] [ref=e353]:
              - text: ★
              - generic [aria-hidden] [ref=e354]: ★
            - button "4 stars" [ref=e355]:
              - text: ★
              - generic [aria-hidden] [ref=e356]: ★
            - button "5 stars" [ref=e357]: ★
          - paragraph [ref=e358]: "Rating: 3.5 / 5"
          - group "Read-only rating" [ref=e359]:
            - button "1 star" [disabled] [pressed] [ref=e360]:
              - text: ★
              - generic [aria-hidden] [ref=e361]: ★
            - button "2 stars" [disabled] [pressed] [ref=e362]:
              - text: ★
              - generic [aria-hidden] [ref=e363]: ★
            - button "3 stars" [disabled] [pressed] [ref=e364]:
              - text: ★
              - generic [aria-hidden] [ref=e365]: ★
            - button "4 stars" [disabled] [pressed] [ref=e366]:
              - text: ★
              - generic [aria-hidden] [ref=e367]: ★
            - button "5 stars" [disabled] [ref=e368]:
              - text: ★
              - generic [aria-hidden] [ref=e369]: ★
      - generic [ref=e370]:
        - generic [ref=e371]:
          - heading "05. Navigation Components" [level=2] [ref=e372]
          - paragraph [ref=e373]: Accessible navigation, content switching, and action menus.
        - generic [ref=e374]:
          - heading "Breadcrumbs" [level=3] [ref=e375]
          - generic [ref=e376]:
            - generic [ref=e377]:
              - paragraph [ref=e378]: Default Separator
              - list "Breadcrumbs" [ref=e379]:
                - listitem [ref=e380]:
                  - link "Home" [ref=e381] [cursor=pointer]:
                    - /url: "#showcase"
                  - generic [aria-hidden] [ref=e382]: /
                - listitem [ref=e383]:
                  - link "Products" [ref=e384] [cursor=pointer]:
                    - /url: "#showcase"
                  - generic [aria-hidden] [ref=e385]: /
                - listitem [ref=e386]:
                  - generic [ref=e387]: Product Details
            - generic [ref=e388]:
              - paragraph [ref=e389]: Custom Separator
              - list "Breadcrumbs" [ref=e390]:
                - listitem [ref=e391]:
                  - link "Dashboard" [ref=e392] [cursor=pointer]:
                    - /url: "#showcase"
                  - generic [aria-hidden] [ref=e393]: ">"
                - listitem [ref=e394]:
                  - link "Settings" [ref=e395] [cursor=pointer]:
                    - /url: "#showcase"
                  - generic [aria-hidden] [ref=e396]: ">"
                - listitem [ref=e397]:
                  - generic [ref=e398]: Profile
            - generic [ref=e399]:
              - paragraph [ref=e400]: Custom React Separator
              - list "Breadcrumbs" [ref=e401]:
                - listitem [ref=e402]:
                  - link "Account" [ref=e403] [cursor=pointer]:
                    - /url: "#showcase"
                  - generic [aria-hidden] [ref=e404]: →
                - listitem [ref=e405]:
                  - link "Preferences" [ref=e406] [cursor=pointer]:
                    - /url: "#showcase"
                  - generic [aria-hidden] [ref=e407]: →
                - listitem [ref=e408]:
                  - generic [ref=e409]: Notifications
        - generic [ref=e410]:
          - heading "Tabs — Controlled Selection" [level=3] [ref=e411]
          - generic [ref=e412]:
            - tablist "Product information" [ref=e413]:
              - tab "Overview" [selected] [ref=e414] [cursor=pointer]
              - tab "Features" [ref=e415] [cursor=pointer]
              - tab "Reviews" [ref=e416] [cursor=pointer]
            - tabpanel "Overview" [ref=e417]:
              - generic [ref=e418]:
                - heading "Product Overview" [level=4] [ref=e419]
                - paragraph [ref=e420]: Explore the product details, features, and available information.
          - paragraph [ref=e421]: "Currently selected tab: overview"
        - generic [ref=e422]:
          - heading "Tabs — Default Selection" [level=3] [ref=e423]
          - generic [ref=e424]:
            - tablist "Account settings" [ref=e425]:
              - tab "Account" [selected] [ref=e426] [cursor=pointer]
              - tab "Security" [ref=e427] [cursor=pointer]
              - tab "Billing" [ref=e428] [cursor=pointer]
              - tab "Disabled" [disabled] [ref=e429] [cursor=pointer]
            - tabpanel "Account" [ref=e430]:
              - paragraph [ref=e431]: Manage your account details.
        - generic [ref=e432]:
          - heading "Vertical Tabs" [level=3] [ref=e433]
          - generic [ref=e434]:
            - tablist "Dashboard sections" [ref=e435]:
              - tab "Analytics" [selected] [ref=e436] [cursor=pointer]
              - tab "Customers" [ref=e437] [cursor=pointer]
              - tab "Orders" [ref=e438] [cursor=pointer]
            - tabpanel "Analytics" [ref=e439]:
              - generic [ref=e440]:
                - heading "Analytics Dashboard" [level=4] [ref=e441]
                - paragraph [ref=e442]: Monitor application performance and business metrics.
        - generic [ref=e443]:
          - heading "Dropdown Menu" [level=3] [ref=e444]
          - paragraph [ref=e445]: Select an action to see the interaction.
          - generic [ref=e446]:
            - button "Product actions" [ref=e447]:
              - text: Actions
              - generic [aria-hidden] [ref=e448]: ▾
            - button "More Options" [ref=e449]:
              - text: More Options
              - generic [aria-hidden] [ref=e450]: ▾
            - button "Disabled Menu" [disabled] [ref=e451]:
              - text: Disabled Menu
              - generic [aria-hidden] [ref=e452]: ▾
          - generic [ref=e453]:
            - paragraph [ref=e454]: Last selected action
            - paragraph [ref=e455]: None
      - generic [ref=e456]:
        - generic [ref=e457]:
          - heading "Layout & Overlays" [level=2] [ref=e458]
          - paragraph [ref=e459]: Reusable content containers, user identity, and interactive overlays.
        - generic [ref=e460]:
          - heading "Cards" [level=3] [ref=e461]
          - generic [ref=e462]:
            - generic [ref=e463]:
              - generic [ref=e464]:
                - heading "Basic Card" [level=3] [ref=e465]
                - paragraph [ref=e466]: A simple card with a title and description.
              - paragraph [ref=e468]: Card content goes here. Use cards to group related information.
            - generic [ref=e469]:
              - generic [ref=e470]:
                - heading "Card with Footer" [level=3] [ref=e471]
                - paragraph [ref=e472]: An example with a footer.
              - paragraph [ref=e474]: This card demonstrates optional footer content.
              - generic [ref=e475]: Last updated today
            - generic [ref=e476]:
              - generic [ref=e478]:
                - paragraph [ref=e479]: Custom Header
                - paragraph [ref=e480]: Custom header content
              - paragraph [ref=e482]: Supports custom headers and configurable padding.
        - generic [ref=e483]:
          - heading "Avatars" [level=3] [ref=e484]
          - generic [ref=e485]:
            - heading "Avatar Sizes" [level=3] [ref=e487]
            - generic [ref=e489]:
              - generic [ref=e490]:
                - img "Small avatar" [ref=e491]:
                  - generic [aria-hidden] [ref=e493]: JD
                - paragraph [ref=e494]: Small
              - generic [ref=e495]:
                - img "Medium avatar" [ref=e496]:
                  - generic [aria-hidden] [ref=e498]: JD
                - paragraph [ref=e499]: Medium
              - generic [ref=e500]:
                - img "Large avatar" [ref=e501]:
                  - generic [aria-hidden] [ref=e503]: JD
                - paragraph [ref=e504]: Large
              - generic [ref=e505]:
                - img "Extra large avatar" [ref=e506]:
                  - generic [aria-hidden] [ref=e508]: JD
                - paragraph [ref=e509]: Extra Large
          - generic [ref=e510]:
            - heading "Avatar Shapes and Status" [level=3] [ref=e512]
            - generic [ref=e514]:
              - img "Online user" [ref=e515]:
                - generic [aria-hidden] [ref=e517]: JD
              - img "Busy user" [ref=e519]:
                - generic [aria-hidden] [ref=e521]: JS
              - img "Away user" [ref=e523]:
                - generic [aria-hidden] [ref=e525]: AM
              - img "Offline user" [ref=e527]:
                - generic [aria-hidden] [ref=e529]: SW
              - img "Square avatar" [ref=e531]:
                - generic [aria-hidden] [ref=e533]: TB
        - generic [ref=e534]:
          - heading "Accordion" [level=3] [ref=e535]
          - generic [ref=e536]:
            - heading "Single Expandable Item" [level=3] [ref=e538]
            - generic [ref=e540]:
              - generic [ref=e541]:
                - heading [level=3] [ref=e542]:
                  - button "General Information" [ref=e543]:
                    - generic [aria-hidden] [ref=e545]: ⌄
                - group [aria-hidden] [ref=e546]: This section contains general information about the product.
              - generic [ref=e547]:
                - heading [level=3] [ref=e548]:
                  - button "Account Settings" [ref=e549]:
                    - generic [aria-hidden] [ref=e551]: ⌄
                - group [aria-hidden] [ref=e552]: Manage your account preferences and personal information.
              - generic [ref=e553]:
                - heading [level=3] [ref=e554]:
                  - button "Billing Information" [ref=e555]:
                    - generic [aria-hidden] [ref=e557]: ⌄
                - group [aria-hidden] [ref=e558]: View your billing details and payment information.
          - generic [ref=e559]:
            - heading "Multiple Expanded Items" [level=3] [ref=e561]
            - generic [ref=e563]:
              - generic [ref=e564]:
                - heading [level=3] [ref=e565]:
                  - button "Features" [expanded] [ref=e566]:
                    - generic [aria-hidden] [ref=e568]: ⌄
                - group "Features" [ref=e569]: Explore all available product features.
              - generic [ref=e570]:
                - heading [level=3] [ref=e571]:
                  - button "Support" [ref=e572]:
                    - generic [aria-hidden] [ref=e574]: ⌄
                - group [aria-hidden] [ref=e575]: Find documentation and customer support resources.
        - generic [ref=e576]:
          - heading "Dialog" [level=3] [ref=e577]
          - generic [ref=e578]:
            - heading "Dialog Examples" [level=3] [ref=e580]
            - generic [ref=e582]:
              - button "Open Dialog" [ref=e583]
              - button "Dialog without close button" [ref=e584]
        - generic [ref=e585]:
          - heading "Drawer" [level=3] [ref=e586]
          - generic [ref=e587]:
            - heading "Drawer Placements" [level=3] [ref=e589]
            - generic [ref=e591]:
              - button "Open Right Drawer" [ref=e592]
              - button "Open Left Drawer" [ref=e593]
        - generic [ref=e594]:
          - heading "Popover" [level=3] [ref=e595]
          - generic [ref=e596]:
            - heading "Popover Placements" [level=3] [ref=e598]
            - generic [ref=e600]:
              - button "Bottom Popover" [ref=e601]
              - button "Top Popover" [ref=e602]
              - button "Right Popover" [ref=e603]
              - button "Disabled Popover" [disabled] [ref=e604]
      - paragraph [ref=e606]: StreetLab Design System · Built with React, Next.js and Tailwind CSS
  - generic [ref=e609]:
    - generic [ref=e610]: Drag to move the badge to another corner. To move it with a keyboard, open Preferences and choose Position.
    - button "Open Next.js Dev Tools" [ref=e613]
  - alert [ref=e617]
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | test.describe("StreetLab Visual Regression", () => {
  4  |   test("desktop showcase appearance", async ({ page }, testInfo) => {
  5  |     test.skip(
  6  |       testInfo.project.name !== "chromium",
  7  |       "Desktop screenshot runs only on Chromium.",
  8  |     );
  9  | 
  10 |     await page.setViewportSize({
  11 |       width: 1440,
  12 |       height: 1000,
  13 |     });
  14 | 
  15 |     await page.goto("/", { waitUntil: "networkidle" });
  16 | 
  17 |     await page.evaluate(async () => {
  18 |       await document.fonts.ready;
  19 | 
  20 |       await Promise.all(
  21 |         Array.from(document.images, (image) =>
  22 |           image.decode().catch(() => undefined),
  23 |         ),
  24 |       );
  25 |     });
  26 | 
  27 |     // Allow layout and asynchronous content to settle.
  28 |     await page.waitForTimeout(500);
  29 | 
> 30 |     await expect(page).toHaveScreenshot("streetlab-desktop.png", {
     |                        ^ Error: expect(page).toHaveScreenshot(expected) failed
  31 |       fullPage: true,
  32 |       animations: "disabled",
  33 |       caret: "hide",
  34 |       timeout: 15000,
  35 |     });
  36 |   });
  37 | 
  38 |   test("mobile showcase appearance", async ({ page }, testInfo) => {
  39 |     test.skip(
  40 |       testInfo.project.name !== "mobile-chrome",
  41 |       "Mobile screenshot runs only on mobile Chrome.",
  42 |     );
  43 | 
  44 |     await page.goto("/", { waitUntil: "networkidle" });
  45 | 
  46 |     await page.evaluate(async () => {
  47 |       await document.fonts.ready;
  48 | 
  49 |       await Promise.all(
  50 |         Array.from(document.images, (image) =>
  51 |           image.decode().catch(() => undefined),
  52 |         ),
  53 |       );
  54 |     });
  55 | 
  56 |     await page.waitForTimeout(500);
  57 | 
  58 |     await expect(page).toHaveScreenshot("streetlab-mobile.png", {
  59 |       fullPage: true,
  60 |       animations: "disabled",
  61 |       caret: "hide",
  62 |       timeout: 15000,
  63 |     });
  64 |   });
  65 | });
  66 | 
```