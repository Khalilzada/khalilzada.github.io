/* =====================================================================
   MY BLOG ARTICLES  –  Polad Khalilzade website
   ---------------------------------------------------------------------
   HOW TO ADD A NEW ARTICLE (on github.com):
   1. Copy the TEMPLATE below (from the {  line to the  },  line)
   2. Paste it on the empty line just under:   window.POSTS = [
   3. Change the text, then click the green "Commit changes" button.
   The newest date is shown first automatically.

   WRITING TIPS (inside content):
     Empty line             = new paragraph
     ## My sub-title        = sub-heading
     - my point             = bullet point (one per line)
     > my sentence          = highlighted quote
     **bold**   *italic*    [link text](https://www.example.com)
     ![photo](myphoto.jpg)  = picture (upload the photo to GitHub first)

   IMPORTANT: never use the ` character (backtick) inside your text,
   and keep the  `  at the start and end of content.

   category  -> EOR, Polymer Flooding, Industry Opinion, Technical Note,
                Energy Transition, Science   (each has its own colour)
   icon      -> any emoji: 🛢️ 🧪 ⚙️ 🌍 📈 💡 🔬 🌊
   image     -> optional cover photo, e.g.  image: "offshore.jpg",
   published -> write  published: false,  to hide an article

   ----- TEMPLATE (copy this) -----

  {
    id: "my-new-article",
    title: "My new article title",
    date: "2026-12-20",
    category: "Industry Opinion",
    icon: "💡",
    summary: "One or two sentences shown on the card.",
    content: `
Write your first paragraph here.

## A sub-heading

Another paragraph.
`
  },

   ----- END OF TEMPLATE -----
   ===================================================================== */

window.POSTS = [

  {
    id: "why-mature-fields-need-eor",
    title: "Most of the oil is still in the ground – why mature fields need EOR",
    date: "2026-12-17",
    category: "Industry Opinion",
    icon: "🛢️",
    summary: "Primary and secondary recovery leave a large share of the oil behind. Enhanced Oil Recovery is often the most practical way to produce more from assets operators already own.",
    content: `
Many oil fields around the world are mature. Production is declining, water cut is rising and new discoveries are harder and more expensive to develop. Yet in most of these fields, a large part of the original oil in place is still underground.

## Why oil is left behind

Natural pressure and waterflooding recover only part of the oil. Water is usually less viscous than the oil, so it tends to bypass it and create preferential paths to the producers. Large zones of the reservoir are never swept.

## What EOR changes

Enhanced Oil Recovery methods act on the reasons oil stays trapped:

- **Polymer flooding** makes the injected water more viscous so it sweeps the reservoir more evenly.
- **Chemical methods** such as surfactants reduce the forces that hold oil in the pores.
- **Gas and thermal methods** change how the oil moves in the reservoir.

> Producing more from an existing field means using wells, facilities and know-how that are already in place.

## My view

For many operators, EOR is not only a reservoir topic – it is also a facilities and project topic. Success depends on reliable injection equipment, good water quality, a smart layout and close follow-up after start-up. That is where I focus my work.

If you are thinking about EOR for one of your fields, feel free to reach out.
`
  },

  {
    id: "polymer-flooding-explained",
    title: "Polymer flooding explained in 3 minutes",
    date: "2026-12-10",
    category: "Polymer Flooding",
    icon: "🧪",
    summary: "A simple explanation of how polymer flooding works and what a polymer injection unit does on site.",
    content: `
Polymer flooding is one of the most widely used chemical EOR methods. The idea is simple: dissolve a water-soluble polymer in the injection water to increase its viscosity.

## The principle

When the injected water is much less viscous than the oil, it forms "fingers" through the reservoir and reaches the producers early. A more viscous polymer solution advances as a more stable front and pushes the oil more uniformly towards the production wells.

## What happens on the surface

A polymer injection unit typically includes:

- Polymer powder storage and handling
- Dissolution and maturation of the polymer solution
- Dosing and injection pumps
- Instrumentation and control to deliver the right concentration and flow to each well

## Keys to a successful project

- Water quality and compatibility with the polymer
- Correct sizing of the unit for the planned injection rates
- A practical layout, onshore or offshore
- Good monitoring of injection performance after start-up

Every field is different, so a proper study is always the first step.
`
  }

];
