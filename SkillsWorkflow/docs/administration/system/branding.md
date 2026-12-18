---
id: branding
title: Branding
description: "Give Skills Workflow your agency's look in the Environment workspace: a color theme, logos, a background image, a favicon and your own wording, saved per domain."
sidebar_label: Branding
---

Branding gives Skills Workflow your agency's look. In the **Environment** workspace you choose a color theme, add your logos, a login background and a favicon, and rename texts of the app. The login page and every screen of the app opened at that domain show the result.

<figure>

![img-box-shadow](/img/administration/branding/login-page-branded.png)
<figcaption>The login page with the Forest theme.</figcaption>

</figure>

## Prerequisites

- To open the **Environment** workspace, your profile needs the **MaintenanceNavigate** and **EnvironmentNavigate** roles.
- To see the saved branding you need **BrandingRead**. To save the first branding of a domain you need **BrandingCreate**, and to change or delete it, **BrandingWrite**.

See [Roles and Profiles](/docs/administration/system-roles-profiles) to add roles to a profile.

## How branding works

Branding is saved per domain. The **Domain** field at the top of the workspace lists the addresses of your tenant and opens on the one you are using. Everything you change applies to the selected domain only.

The login page shows the new branding the next time it opens. Users who are already signed in see it after they reload the app.

A tenant can still have a branding saved before branding per domain existed. Domains without their own branding show that one, and the **Environment** workspace opens it for the main domain.

## Open the Environment workspace

1. Click your avatar in the top-right corner and select **Maintenance**. Maintenance opens in a new tab.
2. Type **Environment** in **Search all Maintenance entries**, or select **System & integrations** in **Browse by area**.
3. Select **Environment**.

<figure>

![img-box-shadow](/img/administration/branding/maintenance-search-environment.png)
<figcaption>Environment found with Search all Maintenance entries.</figcaption>

</figure>

The workspace has the **Domain** field and two panels: **Branding**, with the **Colors**, **Images** and **Mobile** tabs, and **Translations**. The **Save** icon and the **⋮** menu are on the right of the **Domain** field.

<figure>

![img-box-shadow](/img/administration/branding/environment-workspace.png)
<figcaption>The Environment workspace for the demo-agency.skillsworkflow.com domain, still with the Skills Workflow theme.</figcaption>

</figure>

## Choose a theme

1. Check the **Domain**.
2. In the **Colors** tab, select a theme under **Theme**. It sets the colors of the login page and of the desktop area, the menu and the background around your work.
3. To use the theme's color on buttons, tabs and highlights too, select **Also apply to the main color**.
4. Check the result in **Preview**, which shows the login page and the desktop area side by side.
5. Select the **Save** icon.

There are 13 themes: Cherry, Coral, Amber, Sand, Olive, Forest, Teal, Skills Workflow, Indigo, Lavender, Raspberry, Graphite and Midnight. Skills Workflow is the default look.

To start from your brand color, select **Custom** and pick the color. The theme is built from it. Its main color is darkened when needed to stay readable on white.

<figure>

![img-box-shadow](/img/administration/branding/theme-gallery.png)
<figcaption>The Forest theme selected, also applied to the main color, with the preview below.</figcaption>

</figure>

## Give the login page or the desktop area its own colors

Under the preview, **Login page**, **Desktop area** and **Main color** show what each part uses, for example **Same as theme: Forest**. Select one to open it.

- In **Login page** and **Desktop area**, select another theme for that part alone. The theme chosen in the gallery is marked **Main theme**, to go back to it.
- Open **Advanced colors** to set single colors. For the login page these are **Background**, **Box main color**, **Box background** and **Box with frost effect**. For the desktop area, **Background**, **Font**, **Background hover** and **Font hover**.
- **Main color** sets the color of buttons, tabs and highlights across the app. It shows **Automatic** while it follows the default.

Empty colors are set automatically. Leave a color empty unless you need an exact value.

<figure>

![img-box-shadow](/img/administration/branding/login-page-colors.png)
<figcaption>Login page opened, with its themes and Advanced colors.</figcaption>

</figure>

A consultant can turn on the **ShowAllColors** workspace parameter to add the rarely used colors to **Advanced colors**: the login font, buttons and links, the configuration top bar and the confirmation bar of popups.

## Add logos, a background image and a favicon

The **Images** tab has four images. Each one shows a preview and its recommended size.

| Image | Where it appears | Recommended size |
|---|---|---|
| **Logo · Login page** | In the login box | 800 × 200 |
| **Background image · Login page** | Behind the login box, over the theme's background color | 1500 × 800 |
| **Logo · Desktop area** | Top-left corner of the app | 100 × 100 |
| **Favicon** | Browser tab | Square PNG, ICO or SVG |

For each image:

1. Paste a link in **Image URL**, or select **Upload** and choose a file of up to 1 MB.
2. Check the preview.
3. To change the size or position, open **Advanced style** and write CSS for the image.

Without a logo, the Skills Workflow logo is shown in the theme color.

**Upload** is available when the tenant uses file system v3. Otherwise it is read-only and you paste a link.

<figure>

![img-box-shadow](/img/administration/branding/images-tab.png)
<figcaption>The Images tab. Without a logo, the previews show the Skills Workflow logo in the Forest color.</figcaption>

</figure>

The **Mobile** tab has the logo and the background image of the login page in the mobile app, with the same **Image URL**, **Upload** and **Advanced style** fields.

<figure>

![img-box-shadow](/img/administration/branding/mobile-tab.png)
<figcaption>The Mobile tab.</figcaption>

</figure>

## Rename texts with Translations

The **Translations** panel replaces a text of the app with your own wording, per language.

1. Select **+** in **Translations**.
2. In **Language**, choose English, Español, Português (Brasil) or Português (Portugal).
3. In **Original**, write the text as the app knows it. For most texts this is the English wording, as in the English version of the app.
4. In **Translation**, write the text to show.
5. Select **OK**, then the **Save** icon.

Users see the new text in the language you chose. Add one row per language.

<figure>

![img-box-shadow](/img/administration/branding/translations-add.png)
<figcaption>A translation that renames Maintenance to Administration in English.</figcaption>

</figure>

<figure>

![img-box-shadow](/img/administration/branding/user-menu-translation.png)
<figcaption>After saving and reloading, the user menu shows Administration.</figcaption>

</figure>

## Save, export, import and delete a branding

Select the **Save** icon to save colors, images and translations together. If no domain is selected, you are asked to select one first.

<figure>

![img-box-shadow](/img/administration/branding/more-menu.png)
<figcaption>The ⋮ menu next to the Save icon.</figcaption>

</figure>

The **⋮** menu has three options:

- **Export** downloads the branding shown in the form as a file named `<domain> - Branding Configuration.json`.
- **Import** fills the form from an exported file. Check it and select the **Save** icon to keep it. A file that is not a branding is refused with **Invalid branding file.**
- **Delete** removes the branding of the selected domain after you confirm. The domain goes back to the default look, or to the older branding when the tenant has one.

Export and import copy a branding from one domain to another, or from one tenant to another.

## The result

After saving, the login page and the app take the theme, the images and the texts of the domain.

<figure>

![img-box-shadow](/img/administration/branding/desktop-branded.png)
<figcaption>The desktop area with the Forest theme and the main color applied.</figcaption>

</figure>

## Classic layout

In tenants on the classic layout, the **Branding** panel has no theme gallery and no favicon. It shows **Advanced colors** in the **Login page**, **Top bar**, **Side bar** and **Others** tabs, and **Images** in the **Web** and **Mobile** tabs. Each color is set on its own, and saving, translations, export and import work as described above.

## Related articles

- [Maintenance](/docs/administration/maintenance)
- [Roles and Profiles](/docs/administration/system-roles-profiles)
- [Custom Style](/docs/administration/system/customstyle), for the color and icon of a document type
- [SDK Branding](/docs/build-and-extend/sdk/branding), to read or set the branding from code
