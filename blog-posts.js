/* =====================================================================
   MY BLOG  –  Polad Khalilzade
   Only you can change this file (it is in your GitHub account).
   Visitors can only read the posts.
   ---------------------------------------------------------------------
   EASIEST WAY: open  post-writer.html  on your computer, fill the form,
   click "Copy post code" and paste it under   window.BLOG_POSTS = [
   ---------------------------------------------------------------------
   OR BY HAND:
   1. Copy the TEMPLATE below (from  {  to  },  )
   2. Paste it on the empty line just under:   window.BLOG_POSTS = [
   3. Change the text  ->  click the green "Commit changes" button.

   PICTURES
   - Upload the photo to GitHub first (Add file -> Upload files).
     Use simple names without spaces, e.g.  site-visit.jpg
   - Cover picture:          cover: "site-visit.jpg",
   - Picture inside text:    ![My caption](site-visit.jpg)
   - Several pictures side by side: put them on lines next to each other
       ![Pump skid](pump.jpg)
       ![Control room](control.jpg)
   - Photo gallery at the end:  gallery: ["a.jpg", "b.jpg", "c.jpg"],

   VIDEO (YouTube):   youtube: https://www.youtube.com/watch?v=XXXXXXXXXXX

   TEXT
     Empty line = new paragraph      ## Title = sub-heading
     - point    = bullet             1. point = numbered list
     > text     = highlighted quote  **bold**  *italic*
     [link text](https://www.example.com)
   Never use the ` character (backtick) inside your text.

   OTHER OPTIONS
     category: any word you like (becomes a filter button)
     tags: ["Engineering", "Python"],
     icon: "💡"            (shown when there is no cover picture)
     pinned: true,         (keep this post always first)
     published: false,     (hide the post without deleting it)

   ----- TEMPLATE (copy this) -----

  {
    id: "my-new-post",
    title: "My new post title",
    date: "2026-12-20",
    category: "Engineering",
    cover: "",
    icon: "💡",
    tags: ["Engineering"],
    summary: "One or two sentences shown on the card.",
    content: `
Write your first paragraph here.

## A sub-heading

Another paragraph.
`
  },

   ----- END OF TEMPLATE -----
   ===================================================================== */

window.BLOG_POSTS = [

  {
    id: "lessons-from-working-offshore",
    title: "Lessons from working offshore",
    date: "2026-12-17",
    category: "Life on Site",
    cover: "offshore-site.jpg",
    tags: ["Offshore", "Safety", "Engineering"],
    summary: "EXAMPLE POST – replace with your own text. A few things site work teaches an engineer that the design office cannot.",
    content: `
This is an example post to show how your blog looks with a photo. Replace this text with your own story.

## The plan meets reality

On paper everything fits. On site you see the real space, the real access for maintenance and how operators actually use the equipment. Every site visit makes the next design better.

## Safety first, always

- Preparation starts long before the helicopter or boat
- Good communication with the operations team is essential
- Small details – access, valves, labels – make a big difference

> The best engineering decisions are made when you have seen the equipment with your own eyes.

![On the platform next to the injection skid](offshore-site.jpg)
`
  },

  {
    id: "python-for-process-engineers",
    title: "Why every process engineer should learn a little Python",
    date: "2026-12-10",
    category: "Technology",
    icon: "🐍",
    tags: ["Python", "Digitalisation"],
    summary: "EXAMPLE POST – replace with your own text. Small scripts can save hours of repetitive engineering work.",
    content: `
This is an example post without a cover picture – the icon is shown instead. Replace this text with your own ideas.

## Where it helps

1. Repeating the same calculation for many cases
2. Cleaning and comparing data from several files
3. Making quick charts for reports

You do not need to become a software developer. A few simple tools are enough to make daily work faster and more consistent.
`
  }

];
