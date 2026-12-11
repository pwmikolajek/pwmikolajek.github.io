import type { CaseStudy } from "./_types";

export const workbench: CaseStudy = {
  slug: "workbench",
  hero: {
    eyebrow: "Case study · Internal tool",
    title: "Workbench",
    role: "Product · Design · Frontend · Backend",
    year: "2026",
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "shadcn/ui", "dnd-kit", "SQLite", "Drizzle"],
  },
  problem: "The marketing plan was split across spreadsheets, tabs and personal to-do lists, and keeping them in step was nobody's job.",
  summary:
    "A shared planning tool for Human Made's marketing team, which I started on my own initiative to replace the spreadsheets they planned in. It began as a to-do list with a calendar, grew through the team's feedback into three views of the same work, and now tests new views with the team before they're built.",
  sections: [
    {
      title: "A problem nobody had asked me to solve",
      paragraphs: [
        "The marketing team planned in three places: a forward-view spreadsheet for the year, a content calendar tab for what goes out when, and personal to-do lists for the work in between. Each held part of the picture, none held all of it, and keeping them in step was its own job. Nobody had asked for a tool. I could see the cost in the questions people kept asking each other: what do I make and by when, what goes out on which day and channel, and what is coming down the line this year. Those three questions became the brief.",
      ],
    },
    {
      title: "Why build, and why start small",
      paragraphs: [
        "I looked at off-the-shelf project tools first. They covered tasks, but not the shape of this team's plan: a financial year laid out in lanes, posts with both a due date and a publishing date, and monthly targets per channel. The team would have bent its plan to fit the tool, and the spreadsheet would have lived on beside it.",
        "So I built the smallest useful piece first: a to-do list with a calendar, answering only the first question. A suggestions board went in during the second week, so the team could ask for what they needed where they worked. Early use changed the model. Calendar labels became campaigns that hold tasks, because people planned in campaigns, not in loose notes on a date.",
      ],
    },
    {
      title: "Agree what done means",
      paragraphs: [
        "A month in, I took it to the team's creative call. The marketing director set the bar: Workbench is done when it can replace the spreadsheets. That meant three views of the same work, one for each question and each owned by the person who asks it. We set a date, too: Q4 2026 would be the last quarter on the spreadsheets.",
        "The plan was as clear about what to leave out: revenue and lead targets, more Slack notifications, and anything that would pull conversation out of Slack. Workbench is where the admin lives; the talking stays where the team already talks.",
      ],
    },
    {
      title: "Two dates, not one",
      paragraphs: [
        "The content calendar needed one decision before any screen: separating two dates. Due is when the work has to be done; publishes is when it goes out. With both on a task, the content marketer sees the month by publishing date, and the status follows from what's already known: pending, ready to publish or published. Nobody keeps it up to date by hand. Whether people would miss a manual \"Mark published\" step was left open on purpose, to settle with use rather than guesswork.",
        "The forward view answers the director's question: the year from April to March, campaigns as bars in lanes, tentative ones hatched, and a row counting scheduled posts against each channel's monthly target. Ideas without a date wait in a drafting room organised by what they're for, with one action to put them on the schedule.",
      ],
    },
    {
      title: "Test the next views before building them",
      paragraphs: [
        "The next step was yearly planning: placing the big pieces by month, a brief for each, and the formats each campaign ships. I didn't want feedback on screenshots, so after the creative call I turned the ideas into a clickable prototype and put it inside Workbench, in a lab. The team pinned notes and drew straight on the interface, and each note stays attached to the exact element it's about.",
        "The first notes were useful in a way I hadn't planned. Two landed loose, on lane names and section headings that couldn't take a note. One asked to lose a box entirely. The next morning the box was gone, lane names were editable in place, and notes could pin to them. Deciding what people can comment on turned out to be a design decision too.",
        "Every request now goes onto one roadmap, tagged with where it came from: the suggestions board, the lab, the weekly sales and marketing call, or Slack. Then I can show where each feature came from and spot what's raised in more than one place.",
      ],
    },
    {
      title: "Where it stands",
      paragraphs: [
        "Workbench is now where the team plans. The old sheets are mostly retired, and the aim is that from January nobody updates the forward-view tab. Next, the yearly-planning views move from the lab into the product, one at a time. If I started again, I'd measure a baseline before launch, such as how often people ask when something is going out, so the change would show in numbers as well as in habits.",
        "The team is three editors and a company that reads. Editors change things; everyone else with a company account can see everything but change nothing, and every check runs on the server. A read-only API lets the @human Slack assistant answer questions about the plan. I designed all of it and built it with Claude Code, directing and reviewing the code it wrote: Next.js and React on the front end, server actions and Drizzle over SQLite behind them, deployed on Human Made's internal tools platform behind Google sign-in. The screenshots here use a fictional team and sample content.",
      ],
    },
  ],
  shots: [
    {
      src: "/case-studies/workbench/01-calendar.webp",
      alt: "Workbench's month calendar for October 2026 with campaign bars across each week, tasks on their days, the current day highlighted, and a dark sidebar listing views and campaigns",
      caption:
        "Where it started: the month. Campaigns run as bars across the weeks, tasks sit on their due days, and the sidebar keeps every view one click away. All names and tasks shown are sample data.",
      kind: "hero",
    },
    {
      src: "/case-studies/workbench/02-forward-view.webp",
      alt: "The forward view: the planning year from April to March across the top, campaigns as coloured bars in lanes grouped by partner activity, events, hero content and always-on work, with a Today line and a row of posts scheduled against monthly targets",
      caption:
        "The director's view. The year on one screen, tentative campaigns hatched, and a bottom row counting scheduled posts against each channel's monthly target.",
      kind: "wide",
    },
    {
      src: "/case-studies/workbench/03-task-sheet.webp",
      alt: "A task sheet open over the calendar, scrolled to its notes, four unchecked subtasks, an attach files button and a thread of three comments with an @tag",
      caption:
        "A task carries the work. Notes, subtasks, files and a comment thread sit in one panel; tagging someone sends the comment to the team's Slack channel as a real mention.",
      kind: "wide",
    },
    {
      src: "/case-studies/workbench/04-content-calendar.webp",
      alt: "The content calendar for October as a list of days, each with the posts publishing that day, their channel icon, status chip, format and assignee avatar, beside a small month overview and a notes box",
      caption:
        "The content marketer's view. The month by publishing date, with a status that follows from the work's state instead of being kept by hand.",
      kind: "wide",
    },
    {
      src: "/case-studies/workbench/06-lab.webp",
      alt: "The lab: a clickable prototype of the yearly staging plan inside Workbench, with partner, event and hero-content lanes across the quarters, two numbered note pins, and an open note asking for pencilled pieces to be hatched on the main calendar, tracked as issue #7",
      caption:
        "Feedback where the work is. The team tries the next views in a prototype inside Workbench and pins notes to the exact piece they mean; each one becomes an issue on the roadmap.",
      kind: "wide",
    },
    {
      src: "/case-studies/workbench/05-drafting-room.webp",
      alt: "The drafting room: four columns named Audience growth, Lead generation, Pipeline acceleration and Other, each holding idea cards with a stage chip, who suggested it, a brand and a Give it a date action",
      caption:
        "A bench for ideas. Columns by goal, a stage on each card, and a single action to take an idea onto the schedule once it is ready.",
      kind: "wide",
    },
  ],
};
