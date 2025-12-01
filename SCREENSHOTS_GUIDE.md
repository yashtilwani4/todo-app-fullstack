# Screenshots Guide

## How to Capture Screenshots

### For iOS Simulator
1. Run the app: `cd frontend && npm start` then press `i`
2. Navigate to each screen
3. Press `Cmd + S` to save screenshot
4. Screenshots saved to Desktop by default
5. Rename and move to `frontend/screenshots/`

### For Android Emulator
1. Run the app: `cd frontend && npm start` then press `a`
2. Navigate to each screen
3. Click camera icon in emulator toolbar OR press `Ctrl + S`
4. Screenshots saved to emulator's Pictures folder
5. Rename and move to `frontend/screenshots/`

### For Physical Device (Expo Go)
1. Run the app: `cd frontend && npm start`
2. Scan QR code with Expo Go app
3. Take screenshots using device's native screenshot function:
   - **iOS**: Press Side Button + Volume Up
   - **Android**: Press Power + Volume Down
4. Transfer screenshots to computer
5. Rename and move to `frontend/screenshots/`

## Required Screenshots

Save the following screenshots in `frontend/screenshots/`:

1. **login.png**
   - Login screen with empty fields
   - Show email and password inputs
   - Show "Sign up" link

2. **signup.png**
   - Signup screen with empty fields
   - Show all input fields (name, email, password, confirm password)
   - Show "Login" link

3. **dashboard.png**
   - Dashboard with empty state
   - Show "No tasks found" message
   - Show filter buttons (All/Pending/Completed)
   - Show "+ Add Task" button

4. **dashboard-with-tasks.png**
   - Dashboard with 3-4 sample tasks
   - Show mix of Pending and Completed tasks
   - Show task titles and descriptions
   - Show status indicators

5. **create-task-modal.png**
   - Modal open with task creation form
   - Show title and description inputs
   - Show Create and Cancel buttons

6. **profile.png**
   - Profile screen showing user information
   - Show name, email, and user ID
   - Show logout button

## Screenshot Specifications

- **Format**: PNG (preferred) or JPG
- **Orientation**: Portrait
- **Resolution**: Native device resolution (will be resized in README)
- **Content**: Clean, professional appearance
- **Data**: Use sample/demo data (not real personal information)

## Sample Data for Screenshots

Use these sample tasks for consistency:

```
Task 1:
Title: Buy groceries
Description: Milk, eggs, bread, vegetables
Status: Pending

Task 2:
Title: Finish project documentation
Description: Complete README and API docs
Status: Completed

Task 3:
Title: Schedule team meeting
Description: Discuss Q1 goals and objectives
Status: Pending

Task 4:
Title: Review pull requests
Description: null
Status: In Progress
```

Sample User:
```
Name: John Doe
Email: john@example.com
```

## After Capturing Screenshots

1. Rename files according to the list above
2. Move to `frontend/screenshots/` directory
3. Verify images display correctly in README:
   ```bash
   # View frontend README
   cat frontend/README.md
   
   # View main README
   cat README.md
   ```

4. Commit screenshots to repository:
   ```bash
   git add frontend/screenshots/
   git commit -m "Add app screenshots"
   ```

## Tips for Better Screenshots

- Use light mode for consistency
- Ensure good contrast and readability
- Avoid showing personal/sensitive information
- Use realistic but clean sample data
- Capture at actual device size (don't zoom)
- Take screenshots in good lighting (for physical devices)
- Ensure status bar shows good signal/battery (looks professional)

## Alternative: Use Screenshot Tools

### Expo Screenshot Tool
```bash
# While app is running in Expo
# Press 's' in terminal to save screenshot
```

### Third-party Tools
- **Figma/Sketch**: Create mockups if you don't have devices
- **Screely**: Add device frames to screenshots
- **Carbon**: For code screenshots (if needed)

## Troubleshooting

**Screenshots too large?**
- Resize using ImageMagick: `convert input.png -resize 800x output.png`
- Or use online tools like TinyPNG

**Can't find screenshots?**
- Check Desktop (iOS Simulator)
- Check Pictures folder (Android Emulator)
- Check device's Photos app (Physical device)

**Images not showing in README?**
- Verify file paths are correct
- Ensure files are named exactly as specified
- Check file extensions (.png not .PNG)
- Commit and push images to repository
