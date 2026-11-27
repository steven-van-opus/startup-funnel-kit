// Leave endpoint empty to run the local demo. See README.md for the POST format.
window.funnels = {
  waitlist: {
    brand: "Splicelet / Early access",
    title: "Keep your best takes in reach.",
    description: "Splicelet is a clip library for solo video editors. Save the moments worth reusing and find them when the next edit starts.",
    submit: "Join the waitlist",
    endpoint: "",
    confirmation: {
      title: "You’re on the list.",
      description: "We’ll use your signup address when the first build is ready to try.",
      nextLabel: "Get a share link",
      nextPath: "#waitlist/referral",
    },
    referral: {
      title: "Know an editor?",
      description: "Send them this link so they can join the Splicelet waitlist too.",
    },
    preview: {
      title: "Weekend edit · Clip library",
      rows: [
        { label: "Quiet street at dawn", detail: "B-roll", time: "00:11" },
        { label: "Cam 2, answer three", detail: "Interview", time: "00:27" },
        { label: "The light changes", detail: "B-roll", time: "00:08" },
        { label: "Room tone, studio", detail: "Audio", time: "00:19" },
      ],
    },
    flow: ["Waitlist signup", "Confirmation", "Referral link"],
  },
  trial: {
    brand: "Meterroom / 14-day trial",
    title: "Leave your week some breathing room.",
    description: "Meterroom gives independent designers one place to see booked hours and decide what else fits this week.",
    submit: "Start free trial",
    endpoint: "",
    confirmation: {
      title: "Your trial request is in.",
      description: "We’ll email your workspace link to the address you entered.",
    },
    preview: {
      title: "Next week · Studio hours",
      rows: [
        { label: "Workshop prep", detail: "Monday", time: "04 h" },
        { label: "Landing page", detail: "Tuesday", time: "06 h" },
        { label: "Design review", detail: "Wednesday", time: "03 h" },
        { label: "Studio time", detail: "Friday", time: "05 h" },
      ],
    },
    flow: ["Trial request", "Confirmation"],
  },
};
