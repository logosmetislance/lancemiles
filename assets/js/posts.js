/* ==========================================================================
   lancemiles.com — Central Content & Links Configuration
   Edit posts, branches, and social links right here.
   ========================================================================== */
window.LM_SITE = {
  name: "Lance Miles",
  title: "Coach · Writer · Builder",
  org: "Logos Metis",
  email: "lance@logosmetis.co",
  phone: "", // Optional: add your phone number here if you want Save Contact (.vcf) to include it
  website: "https://lancemiles.com",
  freeListPageUrl: "https://logosmetis.co/pages/free-list",
  bookingUrl: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ0TE89fVj-Ps4w4ypc7TPFyNUsm_0vAtIPh6MG5eGZbsPXHGMfxM8dURW7PgLZ3eNhV-Vqn--Oh?gv=true",

  // BRANCHES: Set url to a live https:// link and status to "live" whenever a site launches.
  branches: [
    {
      id: "baseball",
      name: "Lance Miles Baseball",
      tagline: "Coaching, training and all aspects of athlete development",
      domain: "lancemilesbaseball.com",
      url: "https://lancemilesbaseball.com",
      status: "live",
      tag: "Coaching",
      icon: "diamond",
      cta: { label: "Schedule a Call", type: "calendar" },
      image: "assets/images/branch-baseball.jpg",
      imageFit: "cover",
      imagePos: "center 18%"
    },
    {
      id: "majorlevelpc",
      name: "Major Level Performance Center",
      tagline: "Dream · Train · Believe — Baseball, softball & athletic performance facility in Mount Dora, FL",
      domain: "majorlevelpc.com",
      url: "https://www.majorlevelpc.com/",
      status: "live",
      tag: "Facility",
      icon: "diamond",
      cta: { label: "Visit Major Level PC", type: "link", url: "https://www.majorlevelpc.com/" },
      image: "assets/images/major-level-pc.jpg",
      imageFit: "contain",
      imageBg: "#050608"
    },
    {
      id: "logosmetis",
      name: "Logos Metis",
      tagline: "Online community: exclusive newsletter, private YouTube class premieres and more digital content",
      domain: "logosmetis.co",
      url: "https://logosmetis.co",
      status: "live",
      tag: "Online",
      icon: "spark",
      cta: { label: "Become a LIFER", type: "link", url: "https://logosmetis.co/products/lifer-package" },
      image: "assets/images/branch-logosmetis.png",
      imageFit: "contain",
      imageBg: "#030504"
    },
    {
      id: "superpatch",
      name: "Super Patch",
      tagline: "Drug free neuro-tech patches for performance, recovery and improved lifestyle",
      domain: "us.superpatch.com",
      url: "https://us.superpatch.com/?rsu=Lifer",
      status: "live",
      tag: "Product",
      icon: "pulse",
      cta: { label: "Schedule a Call", type: "calendar" },
      image: "assets/images/branch-superpatch.jpg",
      imageFit: "contain",
      imageBg: "#f5f5f5"
    },
    {
      id: "benchcoach",
      name: "Bench Coach",
      tagline: "Software built intentionally to optimize feedback for coaches, instructors, organization owners and league board members",
      domain: "Dedicated site launching soon",
      url: "",
      status: "soon",
      tag: "Software",
      icon: "terminal",
      image: "assets/images/branch-benchcoach.jpg",
      imageFit: "contain",
      imageBg: "#050605"
    },
    {
      id: "designatedhoney",
      name: "Designated Honey",
      tagline: "Pure, whole-food energy from nature, built for athletes & families that don't want to poison their body",
      domain: "View Pitch Deck",
      url: "https://docs.google.com/presentation/d/1sn4zEzrTmrygleHw3FJ4UwBJePHTe2ZUhpsPVXMREQo/edit?usp=sharing",
      status: "live",
      tag: "Product",
      icon: "hex",
      cta: { label: "View Deck", type: "link", url: "https://docs.google.com/presentation/d/1sn4zEzrTmrygleHw3FJ4UwBJePHTe2ZUhpsPVXMREQo/edit?usp=sharing" },
      image: "assets/images/branch-designatedhoney.png",
      imageFit: "contain",
      imageBg: "#ffffff"
    },
    {
      id: "lifernational",
      name: "LIFER National",
      tagline: "Non-profit advancing youth athletics & character",
      domain: "Non-profit page launching soon",
      url: "",
      status: "soon",
      tag: "Non-Profit",
      icon: "shield",
      image: "assets/images/branch-lifernational.jpg",
      imageFit: "cover",
      imagePos: "center 32%"
    }
  ],

  // SOCIAL CHANNELS: Replace placeholder "#" URLs with your live channel links.
  socials: [
    { id: "instagram", name: "Instagram", handle: "@lancemilesinsta", url: "https://www.instagram.com/lancemilesinsta/", icon: "instagram" },
    { id: "x",         name: "X",         handle: "@Th3_Gr8_Hambino", url: "https://x.com/Th3_Gr8_Hambino", icon: "x" },
    { id: "youtube",   name: "YouTube",   handle: "@LogosMetis", url: "https://www.youtube.com/@LogosMetis", icon: "youtube" },
    { id: "linkedin",  name: "LinkedIn",  handle: "in/lance-miles", url: "https://www.linkedin.com/in/lance-miles-b3a481296/", icon: "linkedin" },
    { id: "facebook",  name: "Facebook",  handle: "lance.miles.980", url: "https://www.facebook.com/lance.miles.980", icon: "facebook" },
    { id: "tiktok",    name: "TikTok",    handle: "@lancemilestiktok", url: "https://www.tiktok.com/@lancemilestiktok", icon: "tiktok" },
    { id: "substack",  name: "Newsletter", handle: "LIFER Package · logosmetis.co", url: "https://logosmetis.co/products/lifer-package", icon: "newsletter" }
  ],

  // POSTS: Auto-sorted chronologically (newest first) in the carousel & archive.
  posts: [
    {
      id: "building-with-intention",
      title: "New Age Tools + Traditional Mindset",
      date: "Nov 2026",
      readTime: "",
      body: [
        "Technology is a terrible master and an incredible assistant. I don't build software or use AI agents to let them lead the way. My dad is a coach. I played for and coached alongside some of the most old-school, wise coaches in the game. I'm a firm believer in the quote, \"Nothing on this planet is new, but it's all fresh.\" I'm not trying to redesign the wheel — I'm just trying to improve the material we use to build the wheel.",
        "Because if I can take my understanding of old-school wisdom, learn the modern tools of the tech world, and figure out how they apply to the baseball world, then I believe I'll be on the right track toward the most optimal player development possible.",
        "Professional organizations and other countries are on this same mission. In fact, they have entire branches of their organizations dedicated to this stuff. Do their players understand it, and do they force it down their players' throats? Not always. In fact, the good ones probably don't bother their players with the new-age stuff. But I guarantee they are designing their systems with it in mind — using it to save time and look for things the human eye can't catch.",
        "At the end of the day, the athletes have to compete, react, make adjustments, and play the game without technology making decisions or movements for them. But that doesn't mean it isn't a part of the picture at all. The athletes and the people (mostly older dudes) who shun all of the new stuff, lump everything into one category, and call it stupid are definitely not my type of people. The game will pass them up. We're already seeing a lot of player development styles in America get passed up.",
        "I'm doing everything in my power to stay ahead and give my people the best chance to succeed in this game 5, 10, 20, and 30 years from now. The game itself won't change. What wins in this game won't change too much either — the Brewers and the Rays demonstrated this in the 2026 World Series. But the lingo, the tools, the software, the metrics, and many other aspects of the process will.",
        "And if you understand these changes without losing the old-school foundation rooted in biblical wisdom and baseball truths, then you just may be cultivating the next crop of future big leaguers. That's what I pray for when I share my philosophy — whether it is received well, understood, followed, or not. I'll keep evolving, because this is the greatest game ever played."
      ],
      externalUrl: ""
    },
    {
      id: "sacrificing-long-term-wellness",
      title: "Sacrificing Long-Term Wellness for Short-Term Growth",
      date: "Jan 2024",
      readTime: "",
      body: [
        "Making decisions in order to see short-term results is the way of the world in youth sports nowadays. Some coaches play into it, using fear and authority as their main coaching strategy and making a fortune feeding off frantic parents trying to do the best for their kids and frustrated, hungry athletes who just want to be better.",
        "If an athlete's self-esteem goes up because they improve their position in the baseball or softball world, is that a good thing? Absolutely. Does it mean they should keep repeating the same choices more aggressively and expect that growth to continue? Not necessarily. Correlation does not equal causation. The choices you think led to the improvement may have just been a small piece of the puzzle. Maybe it was nature, maybe it was a change of schedule, or maybe it was a coaching cue that stuck and all of a sudden made an action easier, breeding more confidence in the player.",
        "Things are changing constantly, and too often athletes and families get lost in the \"microscope\" — spinning their wheels, working their butts off, and grinding for the same gains they have grown accustomed to. Instead, look into the telescope. Play the long game. Think about the mature adult the athlete needs to become to reach where they want to go in this game, and focus your time and energy on building that spirit.",
        "So much of this game is how we REACT, and our reactions display where our heart and spirit are at. Sure, you could work hard to overcome your flaws or block out and numb that voice inside you causing the bad reactions. Or, you could do the real work — the self-analysis — to grow and change how you think and react to events in this game, freeing you up and allowing whatever skills you have to flourish. Once you are freed up, the hard work you put in will snowball and the gains will come flooding in.",
        "I'll put it in this context, because I think it applies directly to sports. If one kid has clean movements in the weight room, good posture, and a healthy mindset and lifestyle — while another kid has poor movements, spends time in bad, unnatural positions, and has an unhealthy mindset and lifestyle — and they both do the exact same number of reps at the exact same weight during a 6-week program, who will build more muscle by the end of those 6 weeks? It's obvious. Because their body is more efficient, when effort and stimulus are equal, the more efficient athlete gains more.",
        "The same goes for output on the field. The athlete with a better heart, spirit, and IQ can get the same results on the field with significantly less energy and time spent compared to someone with a bad attitude, stressed mind and body, and poor spirit. So you can keep working up that steep hill, wasting a ton of gas, or you can flatten out your hill.",
        "I choose to flatten out my hill and to teach my athletes to do the same. If they have faith and play the long game, it doesn't matter how far ahead the others get — they trust that they'll reach the top eventually, and they'll be far more prepared to stay on top than everyone sacrificing long-term health for short-term gains. Didn't y'all read The Tortoise and the Hare?!"
      ],
      externalUrl: ""
    },
    {
      id: "nervous-system-over-noise",
      title: "Play the Long Game",
      date: "May 2021",
      readTime: "",
      body: [
        "Walk around any tournament complex or gym today and you'll see the same pattern: overworked athletes propped up by caffeine, quick-fix painkillers, and synthetic shortcuts.",
        "I saw this in locker rooms my entire career and even fell into the routine of abusing ibuprofen to get through injuries rather than resting, executing proper recovery protocol, and letting it heal naturally. I fell into the peer pressure of needing to stay on the field instead of taking the time to heal. I admit staying available is important — too many players are constantly hurt or babying their injury and could never be a reliable starter on a high-level team — but it is a fine balance between committing to the team and taking care of your body.",
        "As you go up in the performance world, the reaction times decrease and power demands increase, so if you are dealing with a \"beat up car\" it can be tough to keep up with the other vehicles. At a certain point, you are going to need an efficient and powerful engine to keep up.",
        "A rested, well-regulated nervous system stays calm and reactive; an exhausted one panics. That's why I care deeply about sleep, natural movement mechanics, clean nutrition, and non-invasive tools that communicate with the nervous system instead of forcing chemicals into the bloodstream.",
        "Performance and longevity aren't opposites. When you respect how the body is wired, you recover faster, move cleaner, and stay in the game years longer."
      ],
      externalUrl: ""
    }
  ]
};
