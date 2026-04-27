# CMS Dashboard Guide

## Overview

Your portfolio now includes a complete Content Management System (CMS) at `/cms` that allows you to manage all your portfolio content without editing code.

## Accessing the CMS

1. Start the dev server: `npm run dev`
2. Navigate to: `http://localhost:3000/cms`
3. You'll see the CMS dashboard with a sidebar menu

## Dashboard Structure

The CMS dashboard has 4 main sections:

### 1. Profile Settings

Manage your personal information that appears throughout the portfolio.

**Editable Fields:**
- **Full Name**: Your complete name (appears in navbar and title)
- **Title/Tagline**: Your professional title (e.g., "Frontend Specialist")
- **Bio**: Your professional biography (appears in navbar hover)
- **Email**: Your primary contact email

**How to Update:**
1. Click "Profile Settings" in the sidebar
2. Edit the fields as needed
3. Click "Save Changes" button
4. Success message appears when saved

**Example Data:**
```
Name: Prakash Lal
Title: Frontend Specialist
Bio: Digital experience in Web Development, and an innate ability to change the experience of any web portal.
Email: prakashlal@live.com
```

---

### 2. Projects Manager

Add, edit, and delete your portfolio projects/work experiences.

**For Each Project, You Can Set:**
- **Label**: Project or company name
- **Key Technologies**: Main tech stack (comma-separated)
- **Tech Skills**: Skills used (comma-separated)
- **Description**: Project description/objective
- **Project Link**: URL to the live project or demo
- **CTA Button Text**: Text for the action button

**How to Add a Project:**
1. Click "Projects" in the sidebar
2. Click "+ Add Project" button
3. Fill in all fields
4. Click "Save" button
5. New project appears in the list

**How to Edit a Project:**
1. Click "Projects" in the sidebar
2. Find the project in the list
3. Click "Edit" button
4. Modify the fields
5. Click "Save" button

**How to Delete a Project:**
1. Click "Projects" in the sidebar
2. Find the project in the list
3. Click "Delete" button
4. Confirm the deletion

**Example Project:**
```
Label: V. K. Lalco Pvt. Ltd.
Key Technologies: PHP, MySQL, Bootstrap, HTML, CSS, Magento, Drupal
Tech Skills: E-commerce, Payment Gateways, Analytics, Google Analytics
Description: My objective was to handle the E-commerce site and its backend/frontend engine
Project Link: #soon
Button Text: Coming soon
```

**Note:** Enter comma-separated values for arrays. The system automatically parses them.

---

### 3. Main Skills Manager

Manage your primary skills with proficiency scores (0-100%).

**For Each Skill:**
- **Label**: Skill name (e.g., "Flex Box", "HTML/CSS")
- **Score**: Proficiency percentage (0-100%)
  - Visual slider for easy adjustment
  - Real-time progress bar preview

**How to Add a Skill:**
1. Click "Main Skills" in the sidebar
2. Click "+ Add Main Skills" button
3. Enter the skill name
4. Adjust the score slider (0-100%)
5. Click "Save" button

**How to Edit a Skill:**
1. Click "Main Skills" in the sidebar
2. Click "Edit" on the skill card
3. Update name and score
4. Click "Save" button

**How to Delete a Skill:**
1. Click "Main Skills" in the sidebar
2. Click "Delete" on the skill card
3. Confirm deletion

**Example Skills:**
```
Flex Box - 85%
CSS Box - 90%
HTML/CSS - 80%
Agile Development - 80%
GIT/SVN - 75%
JavaScript - 80%
```

**Portfolio Display:**
- Main skills appear as circular progress indicators on the Skills page
- Higher scores fill more of the circle
- Animated when the Skills section is opened

---

### 4. Sub Skills Manager

Manage secondary/additional skills with proficiency scores.

**For Each Sub-Skill:**
- **Label**: Skill name (e.g., "Analytics", "Adobe Photoshop")
- **Score**: Proficiency percentage (0-100%)

**How to Manage Sub-Skills:**
The process is identical to Main Skills:
1. Click "Sub Skills" in the sidebar
2. Add, edit, or delete skills using the buttons
3. Adjust scores with the slider
4. Changes save immediately

**Example Sub-Skills:**
```
Logic Programming - 70%
JS Prototypal Inheritance - 70%
Web Performance Analysis - 75%
Meteor/Angular JS - 60%
Grid Layout Development - 80%
Object Oriented Programming - 75%
Analytics - 70%
Adobe Photoshop/Illustrator - 75%
Content Management System - 70%
Cvent/Eloqua - 75%
AEM Frontend - 70%
```

**Portfolio Display:**
- Sub-skills appear as horizontal progress bars on the Skills page
- Organized in a 2-column layout for desktop
- Stacked on mobile

---

## Data Structure

All CMS changes are saved to `/data/content.json`. Here's the structure:

```json
{
  "profile": {
    "name": "Prakash Lal",
    "title": "Frontend Specialist",
    "bio": "...",
    "email": "prakashlal@live.com",
    "profileImage": "/images/prakash_lal.jpg",
    "resumePdf": "/docs/Prakash Lal v3.0.pdf",
    "vcfFile": "/docs/Prakash_Lal.vcf"
  },
  "projects": [
    {
      "id": 1,
      "label": "Project Name",
      "keyTechs": ["Tech 1", "Tech 2"],
      "techSkills": ["Skill 1", "Skill 2"],
      "description": "...",
      "projectLink": "#",
      "ctaButton": "Coming soon"
    }
  ],
  "skills": [
    {
      "id": 1,
      "score": 85,
      "label": "Flex Box"
    }
  ],
  "subSkills": [
    {
      "id": 1,
      "score": 70,
      "label": "Logic Programming"
    }
  ]
}
```

---

## Features & Tips

### Auto-Save
- All changes are automatically saved to `/data/content.json`
- You'll see a success message when saved
- If you see an error message, check the browser console

### Real-Time Updates
- Changes in the CMS are reflected immediately on the portfolio
- Refresh the portfolio page to see updates

### Mobile Responsive
- The CMS dashboard is fully responsive
- Mobile menu available on smaller screens
- Works great on tablets and phones

### Data Validation
- Required fields are validated before saving
- Error messages guide you on what needs to be fixed
- Skill scores are limited to 0-100%

### Bulk Operations
You can manually edit `/data/content.json` for bulk changes:
1. Open `/data/content.json`
2. Edit the JSON directly
3. Restart the dev server

---

## Common Tasks

### Update Your Resume
1. Replace `/public/docs/Prakash Lal v3.0.pdf` with your new resume
2. Restart the dev server
3. Download link automatically updates

### Change Profile Picture
1. Replace `/public/images/prakash_lal.jpg` with your photo
2. Ensure image is optimized (< 500KB recommended)
3. Restart the dev server

### Add a New Project
1. Click "Projects" in the sidebar
2. Click "+ Add Project"
3. Fill all fields carefully
4. For technologies and skills, separate with commas
5. Click "Save"

### Update Skill Score
1. Click "Main Skills" or "Sub Skills"
2. Click "Edit" on the skill
3. Drag the slider to adjust score (0-100%)
4. Click "Save"

### Delete Everything and Start Fresh
1. Edit `/data/content.json` directly
2. Keep the structure, but clear the arrays:
```json
{
  "profile": { /* keep this */ },
  "projects": [],
  "skills": [],
  "subSkills": []
}
```
3. Restart server
4. Add new content via CMS

---

## Troubleshooting

### Changes aren't saving
**Problem:** Click Save but changes don't appear
**Solution:**
1. Check browser console for errors (F12)
2. Verify `/data/content.json` exists
3. Restart dev server with `npm run dev`
4. Try again

### Content doesn't show on portfolio
**Problem:** Added content in CMS but it doesn't appear on the main page
**Solution:**
1. Refresh the portfolio page
2. Check that required fields are filled
3. Clear browser cache (Ctrl+Shift+Delete)
4. Restart dev server

### CMS won't load
**Problem:** Getting error when accessing `/cms`
**Solution:**
1. Ensure dev server is running (`npm run dev`)
2. Try accessing `http://localhost:3000/cms`
3. Check console for specific errors
4. Restart the dev server

### Accidentally deleted everything
**Solution:**
The original data is stored in the `/data/content.json` file.
1. Check Git history: `git log --oneline data/content.json`
2. Restore: `git checkout HEAD~1 data/content.json`
3. Or manually re-add from backup

---

## Advanced Usage

### Adding Custom Fields
To add new profile fields:
1. Edit `/data/content.json` to add the field
2. Update `/components/cms/ProfileManager.tsx` to include the form field
3. The API will automatically save it

### Adding New Sections
1. Create a new section component in `/components/`
2. Add data to `/data/content.json`
3. Create a new manager in `/components/cms/`
4. Add tab to `/components/cms/CMSDashboard.tsx`

### Extending Skills Display
Current options:
- Scores from 0-100%
- Circular or bar display
- Edit score with slider

To customize:
- Edit `/components/SkillsSection.tsx`
- Update skill styling in `/app/globals.css`

---

## Best Practices

1. **Keep Data Updated**: Regularly update your projects and skills
2. **Use Clear Descriptions**: Write meaningful project descriptions
3. **Accurate Scores**: Be honest with skill proficiency ratings
4. **Test Changes**: Verify changes appear correctly on the portfolio
5. **Backup Data**: Keep a backup of your `/data/content.json`
6. **Optimize Images**: Use compressed images (< 500KB each)
7. **Valid Links**: Test project links before saving

---

## Need Help?

- Check the main **README.md** for general setup help
- Review **MIGRATION_SUMMARY.md** for technical details
- Check browser console (F12) for error messages
- Verify files exist in correct locations
- Restart the dev server when stuck

---

**You're all set!** Start managing your portfolio content with ease.
Visit `http://localhost:3000/cms` to get started.
