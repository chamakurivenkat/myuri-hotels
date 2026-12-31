# MYURI HOTELS — Website Demo

A responsive hotel website concept for MYURI HOTELS, Khammam, Telangana, built with HTML5, CSS3 and vanilla JavaScript.

## Project files

- `index.html` — page content and sections
- `style.css` — colours, layout, typography and responsive styling
- `script.js` — mobile menu, gallery lightbox, date checks and demo form validation
- `images/` — place approved hotel photographs here when available

## Run locally on a Mac

1. Install [Visual Studio Code](https://code.visualstudio.com/).
2. Open this `MYURI-HOTELS` folder in VS Code using **File → Open Folder**.
3. In VS Code, open **Extensions** from the left sidebar.
4. Search for **Live Server** and install the extension by Ritwick Dey.
5. Open `index.html`, right-click in the editor and choose **Open with Live Server**.
6. Your browser will open a local preview, usually at `http://127.0.0.1:5500`.

You can also open `index.html` directly in Chrome, but Live Server refreshes the page when you save changes.

## Photographs

The first version uses remote Unsplash image URLs in the HTML and CSS as illustrative stock photos. They are not photographs of the actual MYURI HOTELS property. The `images/` folder is ready for owner-authorised images. Before replacing image URLs, download images you have permission to use, save them with the filenames below, then update the matching `src` or CSS `background` URL to a local path such as `images/hotel-exterior.jpg`.

Suggested filenames:

- `hotel-exterior.jpg`
- `hotel-reception.jpg`
- `standard-room.jpg`
- `deluxe-room.jpg`
- `family-room.jpg`
- `hotel-bathroom.jpg`

Stock image sources to explore: [Unsplash hotel photos](https://unsplash.com/s/photos/hotel-room) and [Pexels hotel photos](https://www.pexels.com/search/hotel%20room/). Check the current licence and any attribution requirements before use.

## Important demo limitations

- All room prices are sample demo prices and require owner confirmation.
- Amenities are examples and are unverified.
- Contact details are fake placeholders and are not linked or functional.
- The location is only Khammam, Telangana; no street address or exact map pin is supplied.
- The enquiry form validates fields in the browser only. It does not transmit, store or email guest details. No booking is confirmed.
- Do not collect real guest data until a secure backend or approved booking provider is configured.
- Replace all stock photos and verify all hotel information with the owner before publishing as an official hotel website.

## Test checklist

- Check navigation on desktop and mobile widths.
- Click each room enquiry link and confirm the room is selected in the form.
- Open and close gallery images; test the Escape key.
- Test required fields, phone validation and date order.
- Check browser developer tools for errors.
- Confirm all sample labels and placeholders remain visible until owner-approved details replace them.

## Publish with GitHub and Vercel

### GitHub

1. Create or sign in to a GitHub account at https://github.com/.
2. Create a new repository named `myuri-hotels`.
3. Keep it private while the project contains draft material, if appropriate.
4. Upload `index.html`, `style.css`, `script.js`, `README.md` and the `images` folder.
5. Commit the files to the repository.

If you prefer the Mac Terminal, open Terminal in this folder and run these commands after creating an empty GitHub repository. Replace the URL with your own repository URL:

```bash
git init
git add .
git commit -m "Create MYURI HOTELS website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/myuri-hotels.git
git push -u origin main
```

### Vercel

1. Visit https://vercel.com/ and sign in using GitHub.
2. Choose **Add New → Project** and import `myuri-hotels`.
3. For this plain HTML/CSS/JavaScript project, select **Other** as the framework preset.
4. Leave Build Command and Install Command empty. Use the project root as the root and output directory if Vercel asks for one.
5. Click **Deploy** and wait for the deployment to finish.
6. Open the generated preview URL and test the website on your phone and computer.

When you push later changes to the connected GitHub repository, Vercel can deploy the updated version automatically.

## Before official launch

Get the hotel owner's approval for the brand content, room categories, prices, occupancy, amenities, exact address, contact details, policies, social accounts and photographs. For real enquiries, connect a secure form backend or a booking platform. Configure WhatsApp only after the owner supplies and approves the real hotel number.
