export interface movies{
    id: number;
    name:string;
    description:
    string
    price: number;
    image: string;

}
export const movies = [
  // ==============================
// 1. The Shawshank Redemption
// ==============================

{
  id: "1",
  title: "The Shawshank Redemption",

  actors: [
    {
      name: "Tim Robbins",
      character: "Andy Dufresne",
      image: "https://images.openai.com/static-rsc-4/XJZ2eLEzDprP5GlpRTHe3y9etWPOCzJMM3TSw36An7IcXT4yVyHBDcmO-gY2OgqFIFjOENfKjIFxdzzBiKadVucnBVgQ-yyMSQGNcNsu-ox-9lgH5nEsdKj4v_4nXIN3nemCDRMEZRR9dp0rXm4pk4GwIiuf1htWJdM3Bp0leOE?purpose=inline"
    },
    {
      name: "Morgan Freeman",
      character: "Red",
      image: "https://images.openai.com/static-rsc-4/tC7-12cqAnLNIkOuw_VrZ_DnEw1MoVpR9lSTfEHhBkkp6QzTNV2kkTFDAMx5zSypdgZxMlDjV_PQDmaIDyUVVM6K-mH0olzSYOI4SiYBFqu7TAc2d_L1Uk0DDocs6wLlnazm_zGrTPd5yZJtRGvHnTrit8cPSBZsu8bXYjwBy1I?purpose=inline"
    }
  ],

  sceneImages: [
    "https://images.openai.com/static-rsc-4/MraC0JRXXoenYLKnOHZ2kvnHd3Q-glW60rLEACjcuQstW_56X8lFE63hkCzOzrIoAVt-hGc3B4W-LL-03d7IHuOU3c68Al1RhG_7q5fpf7sWVSukvJ6Z0265F91aGp1lxHw07n7uJNQRvf6BbZWRK3va_T2yvhyKOZl5XX8asYA?purpose=inline",
    "https://images.openai.com/static-rsc-4/sV2j2WY5tiaze8iDuaphRYnP0A4e5m6UCZVQEp7ZilQuUJ_Yk_c47ZOpFjaaRRqraAmzOYUhrWcecpwlXUUwHfak3svukC7KjVYkQewglI_nz5jS03r9Cj5RTVy0UoCwtZyXoupqjIoNMyRyRBRq73-1nObgXMCHNqgUtlfoqd0?purpose=inline"
  ],
    userReviews: [
      {
        user: "movieFan",
        rating: 5,
        review: "Masterpiece movie."
      }
    ],
    criticsReviews: [
      {
        critic: "Roger Ebert",
        rating: "4/4",
        review: "A deeply moving prison drama."
      }
    ]
  
},

// ==============================
// 2. The Godfather
// ==============================

{
  id: "2",
  title: "The Godfather",

  actors: [
    {
      name: "Marlon Brando",
      character: "Vito Corleone",
      image: "https://images.openai.com/static-rsc-4/Ycbf245R2NdkUzjmXTrOGJifHwVlJvYr5alU3bV_YdbXmYQU_Hx9GJunw6beuUHrfcL8PiK4z4xHNkdoMI4HHDWlUZZyogvUj6S4YP5DUqfdYjcplZRf-0fG3_4gd2Y1XEWpFgc-ZX2PqUNMMqh4SdVmCvcWUODE7Hr6fOIqEEKU4fyI5xaTYVIQlUMKBWk1?purpose=inline"
    },
    {
      name: "Al Pacino",
      character: "Michael Corleone",
      image: "https://images.openai.com/static-rsc-4/RWpOB9fYxf1GohSx32EDJugUpw2TAuByk9n_Mc-Uq2udB7IeVxCrNzPNzLjUwBCN7pGK9XbeJW0laRI4WjV9cH3CYzzbrPgrk8qyDFysGhTpLGd4S2TL0pIcygEKOagGhef1ksmOzi_iZihYs4q8RxbeLAcS7TuDevblOAgNpWU_e4Wx5jvN2Nn_yBSipEOx?purpose=inline"
    }
  ],

  sceneImages: [
    "https://images.openai.com/static-rsc-4/hh26QNE_YvH_wT39OUInpZmdE2P_N2PK7uVoL1qqilPbfr7SJzLsU0L2ZZEOfQEsnc2S_L079AnlmhkIerOpaY8HMuZ5tlIWu6lzr12U3_0QJrOIW8JVKnuSVCLTc1RzIxZPqxmV9qVfcOua23RTx1n83V1tVVFaYMMP_s3edMs?purpose=inline",
    "https://images.openai.com/static-rsc-4/QOX7RzJMwNOuE6a9OqThrdpydpps_sH3eo9lzZ9OiBhzbCct19FazrJ1hNt38THQLUosJJxyQj0CvuGLbUI04KBY3Hxe4Xt8wDROTtSgZfJzQZkV3NWSPR6K1UkujZxPJOkbs4LcFcCgCtpw2VGRQbyre_cIdNmomQmqZ4cgYOo?purpose=inline"
  ],
    userReviews: [
      {
        user: "mafiafan",
        rating: 5,
        review: "Best mafia movie ever."
      }
    ],
    criticsReviews: [
      {
        critic: "Empire",
        rating: "5/5",
        review: "Cinema perfection."
      }
    ]
},

// ==============================
// 3. The Dark Knight
// ==============================

{
  id: "3",
  title: "The Dark Knight",

  actors: [
    {
      name: "Christian Bale",
      character: "Bruce Wayne",
      image: "https://images.openai.com/static-rsc-4/rDfYFDDwAjKHfCrfZd2EouVcNzIiZcj18M9n8lC1qjjv201GG0T6wzEUfXuWn5iYINPNrfY83Gey3ftC-2QuaMU68HmlZqC4zjcL0fexyv-Ki5eltkOa-yo2QPnh48f8ytBRw6gDAALqYDe6OYoXdKq04PhoWVmIlKUv74waDVw?purpose=inline"
    },
    {
      name: "Heath Ledger",
      character: "Joker",
      image: "https://images.openai.com/static-rsc-4/8RkJtBFy55Wxy-O0OtEQ_9Kr6K48shZii_3IImIK-cNO3e7UXpU5iw_fsCu1x7ZMEEyZMC2E0oPe7Jk-122uiHyopWjQy3pHMRNRCEwzhKGclvRXR53tAuvHnRS7_UPmE8CcjvjT8x8wn5jcJMWCVAwiyFKfxj7rvcLuNVpW2sE?purpose=inline"
    }
  ],

  sceneImages: [
    "https://images.openai.com/static-rsc-4/5xrsmvKAvysH6-SY6kSnHxWlF-Kuzkt2LNCh6nAC1Ejvq9K2XRKMeaDClgwFqv7LS7lHCqA4j6uAl0BBdbZ_If65lN8KRyzb7e6z3kK5iO8kZEn8aWZrnS2Ky4KGRyvy8lH-XqloVCGmZAtr_KGvJU5qEzFIkypvhan05ev47kg?purpose=inline",
    "https://images.openai.com/static-rsc-4/qshoOe7QYnYeFd8CEhI3v_82AM8AUnK92I6uUg7_N4ZNSipnarqf50lxvz6QvmC6Sdhzx-cZCDxIVKbCnwU8UQGNKK2JmL-FqKAPE0Q1_WCHY9xoNdCM4edjxGOWFzLyYANTsbEo5RentmNXK4mOX1omrUm4u7q2eymx4d-rJKc?purpose=inline"
  ],
    userReviews: [
      {
        user: "dcfan",
        rating: 5,
        review: "Incredible superhero film."
      }
    ],
    criticsReviews: [
      {
        critic: "Time Magazine",
        rating: "4/4",
        review: "A cinematic masterpiece."
      }
    ]
  },

// ==============================
// 4. The Godfather Part II
// ==============================

{
    id: "4",
    title: "The Godfather Part II",
    year: "1974",
    actors: [
      {
        name: "Al Pacino",
        character: "Michael Corleone",
        image: "https://images.openai.com/static-rsc-4/pdrfPutlqT0vNc7gFeIv_9Sh3WLNm90vw7PMD1FAZb-wf0kTOEkC3gVQZtz4xAxpSpE4pfVqz5dJmFpQBxpT3tmZ-3NyNKCP-Bk4TN54Hi5poDQ85TCy_bLPDudLQWLVFCHPIuCoO5Vnx6ETmveV-8sDrNnH6N1c5vs0nDXg630?purpose=inline"
      },
      {
        name: "Robert De Niro",
        character: "Young Vito",
        image: "https://images.openai.com/static-rsc-4/L-1oLlbDEIE9OfM03jl6HWH0cjepd7uXU8t4NJjIYIVD2ut0cMFE9sNQzLGV16IphnhL0DVwoNA13CkgY2B3xmpLDYtgEppBdP5jTmW4wfZwoq8LsiBUZvgrzDNnLzwP6imv2e7PIfW9KANS83sYySkmvJwGea-oaJElnKFhzxg?purpose=inline"
      }
    ],
    sceneImages: [
      "https://images.openai.com/static-rsc-4/lE1ijZyqI7zSN4IOMEALW_AP0f0Rad9mFLKmLmU4_sV0QHzDuZk54NIDqBBlucYZ4dLj4NlhaVXwpvdFM7bqR7LNzz4imJv4ddnr-S3MOwN_vjExBC3peU3uG2Cp5_1TichbvsHEi9vsigsQvA_etwYnQWEbuWE_xhrLXksdhbE?purpose=inline",
      "https://images.openai.com/static-rsc-4/5nqeRJNfLrENwo3gR5r64oLVjka2ZX0gZ99aERl1euDzIUEbjPlGGZaYyHzwb-9ag9NZFgIDSGo7JfxAJEI9HBUNtwMoRx_JA-66gd7YOZ49_CppiF-NcfmQJ0itRtqv_g0395tZm9SjEQBrNjPhToUxPVdmVfr-gc68TU-jDOw?purpose=inline"
    ],
    userReviews: [
      {
        user: "classicfan",
        rating: 5,
        review: "Perfect sequel."
      }
    ],
    criticsReviews: [
      {
        critic: "Rolling Stone",
        rating: "5/5",
        review: "Epic continuation."
      }
    ]
  },

  {
    id: "5",
    title: "12 Angry Men",
    year: "1957",
    actors: [
      {
        name: "Henry Fonda",
        character: "Juror 8",
        image: "https://images.openai.com/static-rsc-4/kJFiQsE5RNffT8gf1MbdRxEQuv_T3smtiKs71QFQmshp2Z9a11UWhlW4hU8KLUrPPp6Ey8WPkjPD7aISjEP6jNXKggQifJOxykF_eaMt0KtgmBMkX-lbZBdpd3CloRARd0MQYpEBiafYy9WOdS1JHtYy7VkD9qqkAiEdEd98fyTYzoyQoBn-tagCwavunzVE?purpose=inline"
      }
    ],
    sceneImages: [
      "https://images.openai.com/static-rsc-4/bYIzZbyEBn98x1OohZmvTXqbEN483RAfs9nydzDHTZf0J9CoD_0mLVSb7301t9aNkEOGCr990X8TG_fhenSC97v078zmv3m0XLmux1k20iaUvS2hY6w28l2ci3WaGFc9Sdwjxyn7QV1Lt_drt2lWBiZKVzmHwGcfM2lgbtyOmc4?purpose=inline",
      "https://images.openai.com/static-rsc-4/oUP2dkdbWt8YHwZ1w_4DlWZdpTU1Kgd1ZkEqm9QEml4O3GCxhSexGBzyzAiIUmGrTdPr4N7ZuSQbyjSWc7zwwOgrjHausvhaQPpo8IzAIW1NAdQPsNB_tjVj16Q8RA0pvQDkXSYNEfvTkcEELeUkwOpeBwpZTzYAy2TmvDAG7i0?purpose=inline"
    ],
    userReviews: [
      {
        user: "courtroomlover",
        rating: 5,
        review: "Brilliant dialogue."
      }
    ],
    criticsReviews: [
      {
        critic: "Variety",
        rating: "5/5",
        review: "Timeless masterpiece."
      }
    ]
  },

  {
    id: "6",
    title: "Schindler's List",
    year: "1993",
    actors: [
      {
        name: "Liam Neeson",
        character: "Oskar Schindler",
        image: "https://images.openai.com/static-rsc-4/ax0khAcGghsZFQ8VYmm_60WBivZYneje7eA9Sk9TgRVoZpMI3d9ZmsJgbRAWfTOWTwwSfjiNbEKu4jsnESlze7AgKLm05Wtiw88WGJKS1M_oljg5ZaEuDwaoyR9a4UpTOIU5XgxuceR8L3IRU9OCd8aWuZyn-ulCCMvjoigviKg?purpose=inline"

      },
      {
        name: "Ben Kingsley",
        character: "Itzhak Stern",
        image: "https://images.openai.com/static-rsc-4/zm2wkAqYL_Ux9tH_vI3GrYlbSDkVUwjH-E5XIRvr0wvQPB8Gsfk0wn-BB9j0yzgKtTZenHA3A8UwO-ISGaGCUh3dbKVUI7wP5iQ5ByhKxrGYZ2mFZ2AzgfqDR_mJDn6w0wr5U9osIjnnip3HyRzRWEvessSaapyTdjzXlgIRiMCJnp-LfKx2QD60CaTnU5lm?purpose=fullsize"

      }
    ],
    sceneImages: [
      "https://wtop.com/wp-content/uploads/2018/12/schindlers-list.jpg"
    ],
    userReviews: [
      {
        user: "historyfan",
        rating: 5,
        review: "Emotionally devastating."
      }
    ],
    criticsReviews: [
      {
        critic: "NY Times",
        rating: "5/5",
        review: "A haunting masterpiece."
      }
    ]
  },

  {
    id: "7",
    title: "The Return of the King",
    year: "2003",
    actors: [
      {
        name: "Elijah Wood",
        character: "Frodo",
        image: "https://images.openai.com/static-rsc-4/Wirjadp_FKXoQB77f-YIVZdfXIFqukNGPY8X1CXK4aflz5Zm5RkSEQQI5SJJpOUEvUTVWvqq96YSkWY2D2IHDpcYQ-Old_1UJBdIKGiq_fdzR5SHKZKn21SMV7E3tkNpqgFU_RIFXBUsMrTqPbiHS5IXPxY1fJ4uyPwEEBieook?purpose=inline"
      },
      {
        name: "Viggo Mortensen",
        character: "Aragorn",
        image:"https://images.openai.com/static-rsc-4/vKy6iUf1-7schFXAByDqGbrHBFT-9IffDOEHvnCUIML0d97SGWS0uhKi_qPV_GMr8UWSUObfcRYDorbGc5oCA5Rgp6UawJbjhGabg7rYa-tc0PlrXAogcHDjmjZXEBgtXZM2Tg9oCFM9hhlbDskDp1AVaMK6glPLjIw3CzeQwr6BrEjbEMpbDj9lP77Q5_U0?purpose=fullsize"
      }
    ],
    sceneImages: [
      "https://images.openai.com/static-rsc-4/a1pU7YQIH50Yi-XL2DdF2f1oXROMq8Hrxifh4iTWB57ODZVTmPbzLtwITd32OOaWPLUHS5ai0nbYZ5UXThJ2rtoohOsWJC4LjUarClvOzmddqfyEBMOKhZohDxJEzSaTvWeQ3ENjcx6Qu40rh49-UvgGGr9id0Z_Y5jsSvVGTDk?purpose=inline",
      "https://images.openai.com/static-rsc-4/7p1A5w9x0U9KPw0XfFh8lEbd9VJgZCqtpRqrMPI_zbb7KobLQoq7RgTdkSNdxfVD3sjtfjy6-PkuOD8dBzgBdgY1APM5YfbWC6vqQDG2_fOcVMYpYRzTIaIgaxcG7cMLtWRF2EUsXvOKSz5K7XvuZg6jCIf0_tJZm51pZO4oIQg?purpose=inline"
    ],
    userReviews: [
      {
        user: "tolkienfan",
        rating: 5,
        review: "Perfect fantasy ending."
      }
    ],
    criticsReviews: [
      {
        critic: "Empire",
        rating: "5/5",
        review: "Fantasy filmmaking at its peak."
      }
    ]
  },

  {
    id: "8",
    title: "Pulp Fiction",
    year: "1994",
    actors: [
      {
        name: "John Travolta",
        character: "Vincent Vega",
        image: "https://images.openai.com/static-rsc-4/fwmm85LCKX_hQspOD3yM0PFYBWDmUXV66D9mzYNibG2fXZcO_9peJpaHYra8a2wuhKAkfo5UFXAsQAbgyPgESIuz0B5K_HzZiHiklekhoFQyErNtSmBKJ_lgJLY_z2kLu8n3cesgxKykroeYdJPFRswyTavqm3VRI4tTSmSRUmw?purpose=inline"
      }
    ],
    sceneImages: [
      "https://images.openai.com/static-rsc-4/rATQqE_PfNGFb_HlAqm7AxPfsdmQIHYbgH_8WnJURMRma8Wxn3IXpG9o_0iE1miYVcYGx_nvz-OLsgpr6qrzxLnLKhYq2fXMqqUk0xdPP__Zl-C-EGC-fwc9Fma-eoS0XLLjXjmelMTnwTGW2e-Ydsr_r8T8wCt3lf5YyC2iqjo?purpose=inline",
      "https://images.openai.com/static-rsc-4/CL9o7AdQv8cv8TdP0-ie3XvDm8U6PiWvFeJXtGbXFTbpfH_04DNF5Gq6xZ8dpcR198SlWPc_avS36RssdlQGtivSG4dQCvjCXfrkGn_SnCw_Wcbo0Q1dti94k0prpPHris7zQcr9AmywvfsRTzWJ340KJM3kqw0D--xEQgEo3Lk?purpose=inline"
    ],
    userReviews: [
      {
        user: "tarantinofan",
        rating: 5,
        review: "Iconic storytelling."
      }
    ],
    criticsReviews: [
      {
        critic: "Rolling Stone",
        rating: "5/5",
        review: "Explosive cinema."
      }
    ]
  },

  {
    id: "9",
    title: "Fight Club",
    year: "1999",
    actors: [
      {
        name: "Brad Pitt",
        character: "Tyler Durden",
        image: "https://images.openai.com/static-rsc-4/qkhIpGuMZyj7xCIhxppRFbsdpfhJ58coztjXBDgeNzmRcWgCc9t6wrr0cAI-nqWp0EAIiYzYFnj0ve95GuUYru8oDnyUXinMouaQULIrDozT72kAFZ23CvPNUUEEQLZl-42Wrj6Pwc1zNMNJvAfiryI3Ie1m3vhDrApJkijUDyI?purpose=inline"
      },
      {
        name: "Edward Norton",
        character: "Narrator",
        image: "https://images.openai.com/static-rsc-4/gl7Vi4OTs6WSRkeTN1ddf0ERPntauD_-fo2v8vBNJLNRtNtRnJTmJhiKh8jE3qtM3VZ5EX3BSygdXo2s4DhkdrtCFXoh52aKqPuqTMDpciuAR4EXEKjUlk7u5kE42FFCc5oiRecJYiPJB75xoow1BD5fnZTnUv3POQpE-5_gX0MF1QBt8pIvoPk1UvjgbuvS?purpose=fullsize"
      }
    ],
    sceneImages: [
      "https://images.openai.com/static-rsc-4/YhQ2WsNZPpbW90sdljxv2fBykOY-XYvp96M_4iLbzHptKTv1BGNbq316R6vFVEJy58d38v7vRUyl-LwG7ClqFCWNOBDYQkh2m2ZYb2Lt0r7eU9yMO8lRQa0140xxkPgLk3e8YNHYUbyaW8qH9oDoDQPfHbDt_4z33R9jrmVpM9o?purpose=inline"
    ],
    userReviews: [
      {
        user: "mindblown",
        rating: 5,
        review: "Insane plot twist."
      }
    ],
    criticsReviews: [
      {
        critic: "Total Film",
        rating: "5/5",
        review: "Cult classic."
      }
    ]
  },

  {
    id: "10",
    title: "Inception",
    year: "2010",
    actors: [
      {
        name: "Leonardo DiCaprio",
        character: "Cobb",
        image: "https://images.openai.com/static-rsc-4/a5rTvH6ODVaDMI4EMQifI0o8acEjCtdwa-MRBh1GeoeX5uOgK6ZxY9ErbBMIETSTYlrGGb3wkqBLBY84zx4EWPQ3UWO9hhfL3EU2pOCJ80d9z14D_-sMpKEUsuGiDo3alb_zeKMV5zrxMHcv9ZULrauUwK9rgcdlo_QqQU5dWA0?purpose=inline"
      },
      {
        name: "Joseph Gordon-Levitt",
        character: "Arthur",
        image: "https://images.openai.com/static-rsc-4/Zo9d54aICm4U6MsSQY8a3hdzsRU0OUDsaBC1ZMsNpgmcuW6LNpYkcSi1hRetPAVKXfoZUt-Fl39XS34aNN_-GNtggsks_Hn_Gt3Modiechsh3W32WfwK7fWL9_xix5eESHDtcxQJKGYr1IxtzLz-Pr3nmBZVsn3LPL2CNAsfAMs?purpose=inline"
      }
    ],
    sceneImages: [
      "https://images.openai.com/static-rsc-4/U8Q8zcfQ0BvQcWPHQo4s0awU5Jzrpk3QQ2vvQ3PRE05RfehRTOESqrnAfNKMr3jn9hqz-agMhHGtD3M3svgf5vnB6lMMFZDUpsBG3Vg8H1g6GmgqJs4xPZMpAJZN7awj3op1awXKpNgOM7ZaEISLfL2sON3URmmPoKmD8-pGtuE?purpose=inline",
      "https://images.openai.com/static-rsc-4/R9fPShXFgvVZrHPekl1Qf-6jysY8VEzUZ20cGjRk51kALTXvTtPDJ6JeVjREPsMxzyh6N44Tg9k0R-uHTEgMQrkAfoDFAH6EZB2T58cUh5Q70qW0UMkgvseR9y7PxTYc9W7hrw2fD4DFoowK1YiBVPrN4NYJjkBLgIeFJu2ekyg?purpose=inline"
    ],
    userReviews: [
      {
        user: "dreamer",
        rating: 5,
        review: "Mind-bending masterpiece."
      }
    ],
    criticsReviews: [
      {
        critic: "IGN",
        rating: "10/10",
        review: "A brilliant sci-fi thriller."
      }
    ]
  }

  ,
{
  id: "11",
  title: "Interstellar",
  year: "2014",
  actors: [
    {
      name: "Matthew McConaughey",
      character: "Cooper",
      image: "https://images.openai.com/static-rsc-4/eYv7hLJMUyPwkUfPFy--Mq1fvdPxDcgg3pmxJz0T_bhfm6n9sZYrT4-h2uESt5-pw3egbNn0e4P4prLS48pa53HQvQ8N0zbtCjRKRYh-t4JpPYGq-NLjjImPBmTt-lZkFMmOsHqrM7OxDja83stS0EjndnK8kk_Qla4euzcMA1Y?purpose=inline"
    },
    {
      name: "Anne Hathaway",
      character: "Brand",
      image: "https://images.openai.com/static-rsc-4/L9VNwgo17I3k6WoyKpbMyRQpL0_FCTKLNFNaqxydSGnvmlu2Zy6Jae36CtWf4HpHZyJ9scaQwx9mDVg25zmXYMwkppiYaCcYzOy2MNic5jhwuYUtrIUryYux0KRU5qpYxvV-h_xPcSWvbsq9PxfnTd_MhkUB-vYRErdw_FuHXEo?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/RPM3O_qRXSFkSEVTU1-B0GogOJ7muIUWrAz-HPMYJqRkR9yVEGq4y3Fc51x7pC0ey8UWeQbLwO7vrj8Es1exdAtft1tF-CJM-18GUogzx3_LLw8BGHuDti5yzln6pd2yfHFqV3n37rYLFnRiEdk3QUzJV-cs3gbzSdDO4w6eqhc?purpose=inline",
    "https://images.openai.com/static-rsc-4/fvA-sxKyrFnKLp3pZOFLsbn-nZwxySaBFPCcJsuraBdIEJjDXcIUlzT7cjH8owOeV4158moWKVUb9WBpgUemxW_P0bH7X8wAL7weh-A01MotbYwjDTwoeCpqYWcmE1Ule5bqIJWAF-mYCV8eUrsp3ZzFfepTiP5pOZ1mlFaRhRg?purpose=inline"
  ],
  userReviews: [
    {
      user: "spacefan",
      rating: 5,
      review: "Visually breathtaking."
    }
  ],
  criticsReviews: [
    {
      critic: "Empire",
      rating: "5/5",
      review: "Modern sci-fi masterpiece."
    }
  ]
},

{
  id: "12",
  title: "Forrest Gump",
  year: "1994",
  actors: [
    {
      name: "Tom Hanks",
      character: "Forrest Gump",
      image: "https://images.openai.com/static-rsc-4/2Tj1QM7_E7xeRZdrCNzkplPiEr3h4ZX-9PtupUvvmck4FkzqiSjAsb38g7WKfua2vZyuWB4grF8c0FHcL6oTFE7qgvrX9W2YQzfmoKjVcQL1InZf4pRis5b-jF2bhEkiKdpGMJWnOMS6MJa2mUI0QQHdmU4HGcTUu-KZr9lOkG0oaUMLDTpXGNBFVjMGgYAV?purpose=inline"

    },
    {
      name: "Robin Wright",
      character: "Jenny",
      image:"https://images.openai.com/static-rsc-4/65UYsSuKi0hhXFIecaxIF3p94ColzI2PUuK2TTkIYY5lVVwCllumSJWqhrZCyg6M_uOiS5SCKwmccqpgZQBFzwTe8wxreZ0lXiPExqzbyhrYlbfBrDtUqnybm2qnRHMmeC5ywsdE-WvXxa6Fw7czf4uJ1jMGXz_1yPazwGo8_TreIXbuPu3avylOUt2P5Y0F?purpose=fullsize"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/cITu8dbMY76Mv2nwUpa1QmAEZ6UBY1KsyRy4Y7rCNBBZFEmELKUQfuHS1b-b650jVSg2dWsN_bNSbMgQ2kdjhMuht91urHyLV6Qo5lFXuPclhGDbgG_ggR8oC_Z_OYJdAIzP6POZ-h-GPIwm3Itmyi0PGPjOLWyrfTv7PVCFCWs?purpose=inline",
    "https://images.openai.com/static-rsc-4/POwfKqRAjhMWS8wyJ2bcxSmbbjSiI0vnDR_vV3SCyQSFfh7dRSgYZZpPXcUp3nP1cEcYQoIlJ0zozTLhGpwgK_7gvmrlOaNgun4wYZaHp9eWDEeBRzQXH0EAHMfA87Q2r-dR-UMi1BELd_vxt7xr6woefjft2EceAEgahursNvI?purpose=inline"
  ],
  userReviews: [
    {
      user: "lifelessons",
      rating: 5,
      review: "Heartwarming classic."
    }
  ],
  criticsReviews: [
    {
      critic: "Roger Ebert",
      rating: "4/4",
      review: "A magical film."
    }
  ]
},

{
  id: "13",
  title: "The Matrix",
  year: "1999",
  actors: [
    {
      name: "Keanu Reeves",
      character: "Neo",
      image: "https://images.openai.com/static-rsc-4/pPPSRq7L6E7vC5wRybS34gVzorfBX-eddMU5ABsiwNKZ_i2DoqT3d-ZEEwFKmYj26O39FAlqzELPDThC6VdhQZe4CmgQdiEJndQetamyaJK4E_A6XzfiCLZSzfjDOcZZpaZo5YNj8D4Mu-26AFsACoOO9aiXJyOyB_cEu8fGYFoJQqwp5cZlf2SpCXmUyiyl?purpose=inline"
    },
    {
      name: "Laurence Fishburne",
      character: "Morpheus",
      image: "https://images.openai.com/static-rsc-4/a-OqcaASNGqzflCi9ULn4Wk1TfSjnQMsn4Yr2GGqc5LPbNQ1veXwCgRPBcinOKtDPplOT4c_Xrmb0tPSUUDolX-xrwfuISwHz2_a86uZssBx61q78o8UlFBJONTweAETvvr0wLUIB1dWrE1wi5jIMHnn6LNIATm802EyZ6kgJVGqUUnHct713v-QjPapeQPz?purpose=fullsize"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/qaMEauhNgRmkVDRQ_YZjw9Ut6xMYEsut1LfxCyFVljOGQ5N50cXnqujc1tJMVEQ8i3wExZT7NoHQvzY_hjouWSjRTTCiaW9MKchHthBLRM51Wag3yPauyZvxrbNPY8ppli4XOau2wElvhvOc-eN3bj0SpzK9dAKJgdJAZ7E79Qc?purpose=inline",
    "https://images.openai.com/static-rsc-4/741Dpy_opO1lOdGDblQYIFJ2sty95G3VjS9RxDejse8xv8aY9HffL5jtiddU8SIWFkH_u2gxpVyxu9P1Xg8Dv31RViqoZrptVDhCTWo9iUtaJrECZI0iJVOyH9jCchQNSrOQ2GqEkNYWrerlBEFGsNOqX3XHNdL5AZZuNmD0jSE?purpose=inline"
  ],
  userReviews: [
    {
      user: "neoFan",
      rating: 5,
      review: "Changed sci-fi forever."
    }
  ],
  criticsReviews: [
    {
      critic: "IGN",
      rating: "10/10",
      review: "Revolutionary action movie."
    }
  ]
},

{
  id: "14",
  title: "Gladiator",
  year: "2000",
  actors: [
    {
      name: "Russell Crowe",
      character: "Maximus",
      image: "https://images.openai.com/static-rsc-4/n7qC1DhVisJ7FRRSbkK76ViT8V5RHdrAe7HRjSeoYZqfmJf3utLXJeel54VRYkaUvrmber2CyE_SukVBrvitxM0JSzhuAMEfOyWHgvtWDQBFpsVx2-KClV9unDOoCfMhPJLwOyAnHku3nDV0IX474wecBXqEJUP46QTXJ4kTxhY?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/UbK27TT88EfsX6iQ2JktXoFvFrMVW7XhxQa5_QTNHGjPpcg9UPeWDI0pW_7v8c3Av8beRDiqQmK7ZdAv6NRSjHGwD0hiVL7VrOl51xvDe0Wh7BGA6B8kVf7AQU2rIYQrXwAkvRHpoXYwOW1fz4lEJtu467TDWzGcmhu4okVUZSc?purpose=inline"
  ],
  userReviews: [
    {
      user: "romanfan",
      rating: 5,
      review: "Epic revenge story."
    }
  ],
  criticsReviews: [
    {
      critic: "Empire",
      rating: "5/5",
      review: "A stunning epic."
    }
  ]
},

{
  id: "15",
  title: "Parasite",
  year: "2019",
  actors: [
    {
      name: "Song Kang-ho",
      character: "Kim Ki-taek",
      image: "https://images.openai.com/static-rsc-4/Q4s49JTtzGLEUi1Z8qpW6pHB42wKzuEtYLe3jMQJb81fIBS5QUy0QafGtDPBtRQdaCscitX5UGX4OrsZ5GUetFskx-_4VxpUy8tiibtAa5_kFFtWipKiOQWfx0ma9Rxat7Ner4i-qPdVknxVDMQv929nBxALhPEZQ6mheAxH8Dk?purpose=inline"
    },
    {
      name: "Cho Yeo-jeong",
      character: "Park Yeon-kyo",
      image: "https://images.openai.com/static-rsc-4/1mLF5cApVEBlHgm4ZLMzB-WVebVM6P3pbY1kLanKPLUv0d7uuhttmRN_7S_xYUea-yhSnIs4cfUUF2juDMJ0kmNgEK_WYsEzndiLBSH0phpWFPyEihBL1u72hKBEXfR-dq1JCyneUDSzCxYwlHnR1b3RcDII74a7WMHLuIlxZcKIthMMxiDJG1E7hiwLFmBd?purpose=fullsize"
}
],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/9rQCcLMuCnN_Ee7FThbQsETt7h18RQiJXjPmVrT-ZeYMX8BnkMKUsR1-ovAE6sALQrp4-iUtTjsC42-yfxvwaf4pdDwkBNPZbad00wjZXho-sfjCaODpOxbzljDgszgLAARq-ensiF1Ktmlfd0PhLA8TxxdLUSgbhlIInNSiEyA?purpose=inline",
    "https://images.openai.com/static-rsc-4/V3FNAD9Y3zx69LW5p0Sapdp9JuqWeFdikXeHeSW0V309wdxG-u-BZsvU1V-50HD3KvmOmEmg_GrBwWjmVTrHWR4Y7eimJ0S6nzmbH7FmaFsue3C9-NWGGC5F5Qkv5vUeinL0kKg3WaSq3P9t94oKqvjhvmAqX0W7LNGaSJmR_8w?purpose=inline"
  ],
  userReviews: [
    {
      user: "thrillerfan",
      rating: 5,
      review: "Brilliant social satire."
    }
  ],
  criticsReviews: [
    {
      critic: "Variety",
      rating: "5/5",
      review: "Masterful storytelling."
    }
  ]
},

{
  id: "16",
  title: "Whiplash",
  year: "2014",
  actors: [
    {
      name: "Miles Teller",
      character: "Andrew",
      image: "https://images.openai.com/static-rsc-4/Rfb1jCLGsr1zwmNb9xbQL1s_m8cCISAJ1mnFdrxBhzcFcRtfOhzS0YMbesbpNOqq3evRlqLHnQzEhYGrh7Tou6B3Alxf4ZY1oi6Ip1is2uBCeJ1fsBqTK3eKfNBU_WXBfO_qIaL4Nah--ucaxX-wZ8uMeaO3DY-tEA_IbY5k-zA?purpose=inline"

    },
    {
      name: "J.K. Simmons",
      character: "Fletcher",
      image: "https://images.openai.com/static-rsc-4/PtbLI6sxoKeklExUomZgvSO1rpTIU2kdjBUoOj9S2P-ku89iIyUXe_aGTJ-LZfniyuztFmMcj6oA0boMJCtmvHAhN30MdLDkCDLEoZlZ2PZZ8H9ovuicN-rc6hpmRsS20R-S7vFMekYR4qIeNPGYxzA8iTB0inMaAVsKLRbbBsA?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/S3TXWswvCifkXIsxZzsDpS_lnyJfEfqr9dXIDteYb26ag-tc0F3HGGrNHYBWT3ACaBXc3x8hQlzSu4Qr9j_e_Vhc9wzLCGSdyyYR82Yyr4IJOcqAhopEWKLM1jjEB7VgiBijiZvL-AlAsTq317kZdFuIqCeXT66ETwGH38MduwQ?purpose=inline",
    "https://images.openai.com/static-rsc-4/L6bCtx4uSQ9-KlXI5Y4tyOGdVBwlPU7wJCNDpTxEkxWtQblniNDNX4OhHOOTm7PGaUOqFci1wWgvMSkEmKaUDS7VaXTb-_3EhUCdRjlw8DBg5CAteGthVXd2xylPFl4AKCjmZMwW0Vhf-pCBDeAyzh4AIFpFBCHAlOzA_PPjQpg?purpose=inline"

  ],
  userReviews: [
    {
      user: "musicfan",
      rating: 5,
      review: "Intense and unforgettable."
    }
  ],
  criticsReviews: [
    {
      critic: "Empire",
      rating: "5/5",
      review: "Electrifying drama."
    }
  ]
},

{
  id: "17",
  title: "The Prestige",
  year: "2006",
  actors: [
    {
      name: "Hugh Jackman",
      character: "Angier",
      image: "https://images.openai.com/static-rsc-4/fwLuXew7jhFr5T2NkdQRNuCSUdPeNEgcp9Jn6LM6izO7SZ_uPg4_BTBjDCdYSt1b32uuN834KCNQDdJ079q56bg1bGyvNJ26OjZ2Kyi6QZcYLm3hLm97UOKWNPbs1N5aUESPoNlP5r3TS7rLCsQLcMCv8P70Cn6OXzQn7IJQg4s?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/-acdW32FQWy07xiC3fk18Odi8OEByBmRIpR8f3tAuhX5iXP2fYEWicCzFwYng3xV23avrIWzA3dP0oPtWsmYRJD9nHo9tO77tYErAGlDp9Cir-eA6vzDHNYITLkAajUX3kFzj0JgLsHubH3rZG2oB9IEkmdDqgj09UkJX4sW194?purpose=inline",
    "https://images.openai.com/static-rsc-4/WYESMmi9_XXqDuTS3WIHFC8bgG0nLC8hP0976tLjqfKzMScWLCIxvsrg77DUYy9ylpQ3d9Jr-hEGnohbJGWv-oDAY20os3AKXEkjQL0rkrk5R-vDVU00pmZCpwCtu4Y5JKpA9shLelWAivVZLxuPzlvDS8aWbL3oMimcEaw5gGA?purpose=inline"
  ],
  userReviews: [
    {
      user: "magiclover",
      rating: 5,
      review: "Incredible mystery film."
    }
  ],
  criticsReviews: [
    {
      critic: "IGN",
      rating: "9/10",
      review: "Brilliant Nolan thriller."
    }
  ]
},

{
  id: "18",
  title: "Se7en",
  year: "1995",
  actors: [
    {
      name: "Brad Pitt",
      character: "Detective Mills",
      image: "https://images.openai.com/static-rsc-4/qkhIpGuMZyj7xCIhxppRFbsdpfhJ58coztjXBDgeNzmRcWgCc9t6wrr0cAI-nqWp0EAIiYzYFnj0ve95GuUYru8oDnyUXinMouaQULIrDozT72kAFZ23CvPNUUEEQLZl-42Wrj6Pwc1zNMNJvAfiryI3Ie1m3vhDrApJkijUDyI?purpose=inline"
    },
    {
      name: "Morgan Freeman",
      character: "Detective Somerset",
      image: "https://images.openai.com/static-rsc-4/pXAR6MDweBT6n878-3gx5RHRfMFbHONNbJRs0IUJGEeZyRop6sPLbTj7UDNP0yq76nUzUXIPg7QdIXB1VaMbu5EnYPVcR28glUVdBumjNTRd86lHWo-kRsyrhu9ePFXCguMqBuH4rASHT_N1LVSSAZ59XWw6WuMNshBIHXsa8JA?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/TSXymul2M4UiT0APgN61w7M8dVFSHP7oJqvghpFm0JQIPYE2yuwUijF7A0XBDhzSMlisA7ukzJV29JYADozzpmo9KrIy-QwACv7JTouFwMqemSlzRkTsU0bZnbT5EFYiiocgQM6j0mfr7KY_nwR2F5IqVY60mKfkKmawYgOntWk?purpose=inline",
    "https://images.openai.com/static-rsc-4/yJ_ZJnDHuAliWptfy_oLTGOvHfMVtXhhXN_GLyxoRbXP-L5Az57kOGP6rjmkp9L0WKOH7ySsKvskp4BN7NRmK945qHRgQDCqQGW-GzO0bfaeEkAxvNh4PLe-A2h8UPxoR4WpmH5bkxZCKVSVcS81iSqX14oiFLux4TlvfgvPeAI?purpose=inline"
  ],
  userReviews: [
    {
      user: "crimefan",
      rating: 5,
      review: "Dark and gripping."
    }
  ],
  criticsReviews: [
    {
      critic: "Rolling Stone",
      rating: "5/5",
      review: "A chilling thriller."
    }
  ]
},

{
  id: "19",
  title: "The Silence of the Lambs",
  year: "1991",
  actors: [
    {
      name: "Anthony Hopkins",
      character: "Hannibal Lecter",
      image: "https://images.openai.com/static-rsc-4/RDpJNQgu198hlnDnundZgW3ZJqPF5_gn00HJ_4hu_e4C2JG61fV5DkUxrPNAhA3OyOTmr4E3P0JX6cflzslAvnZTKzChQEAbV8Ru6a0gc8WMNMscdIqZcx7MwcMf7QuY6dOOMy7tN6qQ3t1HXlnhQkl1jcrQ1XNPuG-IO9IDVzE?purpose=inline"
    },
    {
      name: "Jodie Foster",
      character: "Clarice Starling",
      image: "https://images.openai.com/static-rsc-4/1qLCx_i0cRmJr4NJvrOLY02gVgCzTdKKJUW1JvcT-UUS1K93f2P0NB4qj3kcG1jNNU6SdQMGp0lUJO5VA6poi8HPxl2gEa9MQhyW2KoYkXnI--qIw87WYoQhchSiJgfmDFoEf2T6cA4kUe9KwhuA5lT9gXPlhjV5-3GbojQqVZs?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/-B1H0i6qNr6WVLrIlNU1ryoFDGMM_-Gzx2nDA8WWcy-DNKNem5J_BvZUkdQy6Pb4OgjdksrcJdl3ilVOmHevBa6aypxGQgmuh5u8FNCPHRPWPBxHPBzZLH7gqNtqA1mk-e0YhkqUbiU9z__30M9iGDfmFh94GeL7F-U5FNmqUn8?purpose=inline"
  ],
  userReviews: [
    {
      user: "thrillseek",
      rating: 5,
      review: "Terrifying masterpiece."
    }
  ],
  criticsReviews: [
    {
      critic: "NY Times",
      rating: "5/5",
      review: "Psychological brilliance."
    }
  ]
},

{
  id: "20",
  title: "Saving Private Ryan",
  year: "1998",
  actors: [
    {
      name: "Tom Hanks",
      character: "Captain Miller",
      image: "https://images.openai.com/static-rsc-4/2Tj1QM7_E7xeRZdrCNzkplPiEr3h4ZX-9PtupUvvmck4FkzqiSjAsb38g7WKfua2vZyuWB4grF8c0FHcL6oTFE7qgvrX9W2YQzfmoKjVcQL1InZf4pRis5b-jF2bhEkiKdpGMJWnOMS6MJa2mUI0QQHdmU4HGcTUu-KZr9lOkG0oaUMLDTpXGNBFVjMGgYAV?purpose=inline"
    },
    {
      name: "Matt Damon",
      character: "Private Ryan",
      image: "https://images.openai.com/static-rsc-4/8Goo1vmKERmVeNN8LgT8yaJ0hO54c9ABBtifpltnQdL__xqjNMgxDnDVsrSVd46EVGS-_AOAxLkinjQsYASw1Fb9H23Oy9KtzorDS1UI3lCkz_KxIDOyqwQsGHJOXye3E49_BOCfuV8iTObcQFszZCXvbVmFCilImDteiCzlVRA?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/ZdScv_RFHmVh6-apKd8RCSV6EWjbHXLBoiVkRoeM0p3dP7nFfqAEvToaWhyy7zysGxz7O0_Mvy9zyvxqhxxgxt0vbsKVhoiN2Ku--G_uHbC8QDTk9KBatDxfS5KxMC_BvVhr-qKhxVEL_p93sYP6pj88ibQbSzdWTWr14GfGROM?purpose=inline",
    "https://images.openai.com/static-rsc-4/uI_JV55x-Ef-rmUd35ns8O9gnzpF5yz3-f6M_AiJozTYCosmx4RiLPQ-fVSCvclVzWXsbOWUb1nOzzP7Z2NBBLOa3-d_aMQW5QHDQuxw9fhfa5zvDU7mRWpuq-3n-K-6ZfYcSUYIBAak_6AkJ_4fvZi7Pnvyks1pNgRmns0puRo?purpose=inline"
  ],
  userReviews: [
    {
      user: "warfan",
      rating: 5,
      review: "Most realistic war movie."
    }
  ],
  criticsReviews: [
    {
      critic: "Empire",
      rating: "5/5",
      review: "War cinema at its finest."
    }
  ]
},

{
  id: "21",
  title: "The Green Mile",
  year: "1999",
  actors: [
    {
      name: "Tom Hanks",
      character: "Paul Edgecomb",
      image: "https://images.openai.com/static-rsc-4/2Tj1QM7_E7xeRZdrCNzkplPiEr3h4ZX-9PtupUvvmck4FkzqiSjAsb38g7WKfua2vZyuWB4grF8c0FHcL6oTFE7qgvrX9W2YQzfmoKjVcQL1InZf4pRis5b-jF2bhEkiKdpGMJWnOMS6MJa2mUI0QQHdmU4HGcTUu-KZr9lOkG0oaUMLDTpXGNBFVjMGgYAV?purpose=inline"
    },
    {
      name: "Michael Clarke Duncan",
      character: "John Coffey",
      image:"https://images.openai.com/static-rsc-4/YL-LWNQVgupUxR4qVIHzoaDzsE6jAGfbgvGB-UipNZVUtWzFDJigp2uwx3QVnENA15w6TiY2pve40k5PzmbajF82cwUl9ygYGIWby36fGCmZwEqkbfzCJ3V-b4UcUfaPlxh37JxDVUFerxlEjFfQI9P8vOWQm690UvA5sAvsF18?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/1sr9xaGjNxfLVg5yUyJUbHonSIWRZ6uoWOmdKJmBT6Y890hg5R6k9jx9yanMS3QlAXI_kaiIl8pnGBq_C86GSbYOioOQcjksb8BAkQ3K2WF9pTul6O3Ckg0fC5n9Ktoa-0fZArU7e2YYWYjwAGR7whaoZpvBagvQfTr-npUcxkA?purpose=inline",
    "https://images.openai.com/static-rsc-4/-BOnmv8sp4BMcJOW5tN6sFHvy4GWlqgs8d6jTko9ztZpD5_whBIQrttBzq3UZYXxI17vK1-8djICvYr5PNWir9hcMpWJuuw5irawoC6-0nBpkca-tlSWkO7A60utOQPi8PiUwqdNGD8lLu5xGj24_rVKRMDgM6imEgzQMtaMWVU?purpose=inline"
  ],
  userReviews: [
    {
      user: "emotionalfan",
      rating: 5,
      review: "Beautiful and heartbreaking."
    }
  ],
  criticsReviews: [
    {
      critic: "Roger Ebert",
      rating: "4/4",
      review: "Profound storytelling."
    }
  ]
},

{
  id: "22",
  title: "The Lion King",
  year: "1994",
  actors: [
    {
      name: "Matthew Broderick",
      character: "Simba",
      image: "https://th.bing.com/th/id/OIP.9mOwR9wQBBDR9Yv7CyyrdQHaE8?w=258&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/fG8-qFv8HfbpPK985JkXzfjiSulmy7gfZAE8861iK7fTQD6fSCWqtj7YOJ-UOsmOxGN7Nb2Sj6lSZnSnd7RuJkHzP_kI65MzgZoZ4Zq3AR53h7r35Sb35vQq0S6XSWepHHtljfqFQi416HPZpMihAvmDScgyd8-EoqE8GkI4yHI?purpose=inline",
    "https://th.bing.com/th/id/OIP.9sb2eK4SIXsQeKd7IGxNBQHaEK?w=320&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
  ],
  userReviews: [
    {
      user: "disneyfan",
      rating: 5,
      review: "Best animated movie."
    }
  ],
  criticsReviews: [
    {
      critic: "Variety",
      rating: "5/5",
      review: "Disney classic."
    }
  ]
},

{
  id: "23",
  title: "Back to the Future",
  year: "1985",
  actors: [
    {
      name: "Michael J. Fox",
      character: "Marty McFly",
      image: "https://images.openai.com/static-rsc-4/K2JoiCP2nMGRe3GEPjWzuuZdnuiFOdduVS62YbpRVLX7tAr8kstckCHBBfqYSq4C6vRrfP04b2AY9FHhbRTy5HrbkfNW0IRZuTIdquPnu1kDJ0jw1jlZpU-9DFgTFqb7GuVkG1Z4toAgp1FYpiZ-jM2Y5A67B-K-3fXDeBFlTRvEj8KszwN65E015W7YtbNb?purpose=inline"
    },
    {
      name: "Christopher Lloyd",
      character: "Doc Brown",
      image:"https://images.openai.com/static-rsc-4/CgKlrITEm00RcKTNh1xRxIA1komFRnGzHgvGJp_tCYCl-G7NWNEHjBdvAa601fy66tTp-bPtXd806Wu-n0B81hoCCFDHEOZIznHmX4st9GlbxFDb1MzIA7s402zFkKl3PsT_8Tqp6EoCFWcKRIwAdbg7JnPZVmga45hadUIBBTQ?purpose=inline"
      
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/U1UZzPqX7L8xIEeVs5oXRl5QdM5-jkv90gM-wyoAH5grmF8Pb2CNrND6u14dz4bdB3j35hYUIR1cHEwt_RMmYWtmzbhbdw-zTQGC44WCkoNfqtzFDjWxMWM99UFDyOU-Q_egveZVaBZzh03mbHolhQdil1thDsnn3wGHrJmuukfx4IQLLvooR4zUseOFJPjA?purpose=inline",
    "https://images.openai.com/static-rsc-4/7JB0alSfjMpLcJAGWhOMT10nVELC18-ItrQQlzZSChEFdLOijpchnE1kZ99XiRFltJI4EbEPicWGX5T2tmRvLOKvje59IV-cVHScgIN9fcGAX4K2VAbhqo0voJ2_xiDJIjKS5Wqs0U-Z0OBFU29ViFtf6PLGSAMYTKwthqHW_6w?purpose=inline"
  ],
  userReviews: [
    {
      user: "timetravel",
      rating: 5,
      review: "Fun sci-fi adventure."
    }
  ],
  criticsReviews: [
    {
      critic: "Empire",
      rating: "5/5",
      review: "Timeless entertainment."
    }
  ]
},

{
  id: "24",
  title: "Spirited Away",
  year: "2001",
  actors: [
    {
      name: "Miyu Irino",
      character: "Haku",
      image: "https://images.openai.com/static-rsc-4/XF-EC0upEHErymhRQURlkQ60Nk2jSQcozrLhtjqqeUb3Ksh9wrEiRKDRRpLLPpA8BKhce2FK1r8mf6Pjyswmpo-o_GfLumryAUlF2LPVeI7m1uCkpOmiC1BM1ak5LTMBUwhwAfjIdB7cqWdLwZgga6AWAwjq-q9kGZQ0l0yW5rU?purpose=inline"
    },
    {
      name: "Daveigh Chase",
      character: "Chihiro",
      image:"https://images.openai.com/static-rsc-4/QVaFWsazwOr6D8gm_pmuXlx9ArfKg8joX8U4e_7OQpjTUtN3w4HmetsgvlE1HFkmdK9AWkX3YwzMX8_iol0sBQID5RakIsBk41zgcJbRqvwLLpmaLSe0BMdwpiqL_7Opo-v5eO1wMR3TBhRiWfxXfPTOpqVH3f3SgsKA4j7cpF8?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/EmE6cng3TFHmeS8FLdJnnTnUAiTlZab_uiPKOmS-sEjMUWomncGOxKWO6os02laijQDTvnn-EqRUwCjoTnOsNCFKQQNx6BmNuD_kAhEpyekQs6RnRv-AjzxPgE1nv-ChK1Lr_Fq5R10NXEBGrDzlsyh_2o-mRSk3BvScp0Xd9RQ?purpose=inline",
    "https://images.openai.com/static-rsc-4/2q6GP_ZXeGdMnly183xVeS-MRWxo7312RY1tGJ5303yXDaTsRT0abRDVR8AOu6bXje_JVT6UD3c1Idf3nOWCAr4FXoRHTxg65BrVh3-Is6KFyxObRamYxsoNRTzROITwQKHEsTj13t43i7HyImxBhO_8Jb_So8IVi0wxo1za9K4?purpose=inline"
  ],
  userReviews: [
    {
      user: "animefan",
      rating: 5,
      review: "Beautiful animation."
    }
  ],
  criticsReviews: [
    {
      critic: "IGN",
      rating: "10/10",
      review: "Animated masterpiece."
    }
  ]
},

{
  id: "25",
  title: "The Departed",
  year: "2006",
  actors: [
    {
      name: "Leonardo DiCaprio",
      character: "Billy Costigan",
      image: "https://images.openai.com/static-rsc-4/DU3kQ1nRMS2BCVwfxzpuf7UfxOyHNzyya8eOxQkPcrNnXjog-LkMg1fwQSF0QppHAIJNSmx2pAAtChjVwIEd7mp1y3pSeNROVT0ORAvb2nyzp-Dow4L8K7OXKTqEq1Mu92pG7cwHxID9vNX5Fn0aeAQRb-ZqIXacaBCxqdsLsy8?purpose=inline"
    },
    {
      name: "Jack Nicholson",
      character: "Frank Costello",
      image:"https://images.openai.com/static-rsc-4/xB-Zgl9JqTq3h_jHfbt5vrqi_CRZDtBY8vGr4uGvXHNv_zNKUXfDXAlOpEe65NUaRpHHdSqlVgTbCC8XL9qk4fMYGUSSJSO8tFUHtcPnvt3LTJLFMpzrSzlejNam2isUaMQHvz1K0DcyKthjPQKE8G1VbSjCeGTP4lazOKV57-M?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/LriXS7nUhfxey055ZpaEE0ALPyPUOcBnR2kHo6OVSMmiXRwzCcyC3xem6rpnm2B7h5sVWwVu50hVQoUONyKw4TDWAhIB081amlvifCvrhsb7OyeO9-CswPwF2TWIg8IzYifuXCtNqlPMOkeOUaONEbRPTEKfAd7n9aHz-Y9kNhU?purpose=inline",
    "https://images.openai.com/static-rsc-4/j7w5nzEMSE71kltvKLlHKfeHxOfiWqoJ4YPtwylVmBYsMAZBvBh9WRiAzro23_qjuJZb7_O_5l06ciHhmHeTi2bFQfk5KppGvjus3ygVwZBaJvK6WIvBEE2YVgkd9RieCZJGXYNe0N7lIh8zmzPWF7k3zKawrNhfg0sn1Jj8OyU?purpose=inline"
  ],
  userReviews: [
    {
      user: "gangsterfan",
      rating: 5,
      review: "Brilliant crime thriller."
    }
  ],
  criticsReviews: [
    {
      critic: "Rolling Stone",
      rating: "5/5",
      review: "Scorsese at his best."
    }
  ]
}
,
{
  id: "26",
  title: "Léon: The Professional",
  year: "1994",
  actors: [
    {
      name: "Jean Reno",
      character: "Léon",
      image: "https://images.openai.com/static-rsc-4/tOAnmfWonBMjKHy0Q0oszM_gfv3CO_nM0rxPgZDZVxY1NGokMJ4hbFkeIprhjGZT8mHkx4e6tWoxYLd8MrU4Uc-QiekzoXwC11aywIdJHlNfCt_ugyN1qEnZ3jYaKrGQj_JGnEB6rqyF_1a3xWbI5ZfNnVGIKprLp5nVS5mkvnA?purpose=inline"
    },
    {
      name: "Natalie Portman",
      character: "Mathilda",
      image:"https://images.openai.com/static-rsc-4/kPSZzkOv0t2WRrmr-nRJZi1p6Oixh2zvC9FBj6ipUAiEAGPw9D4RNc6VhdvPaCMnklKPGExn_nStAS5NdA_y61v4dmdpL_Zk6eaWEqOC6eH7fIoi4k4UfVMvEmn6n9Ug8aIRfjfYPiffWutOz2P20Mh5venkl7YEwn2Dxz3NNfI?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/R81HKIGxOgtV39T_422EmZs-Ev8TqG_V17WmW-g4AB6kA3bAlOtECOh9Nr5_SOfaH_8iXMiNFmxjIXmYnZJLdKgMGYmqgqGo0-h4ra6UMULROMWi11iUcGTrzgp_YrCL32suSz344DBQhL8eouE4SuxdxfSe81TR_yTpwMIA6uU?purpose=inline",
    "https://images.openai.com/static-rsc-4/J25uQBkajDvLOEtvNSVBOckEl3mb-T-n37lIKHWBoXAT4raz_uFAlHCxWfSINGoBqELw-aP6YqD6R9mLr2g1GEsx3Knq_7eFQeO14jMB3NqNjoyR1z8paump4reIRjVhIEFdCM9E2OKqNiWLcjDfnlsV7wUBoo4NciMR_OuROKo?purpose=inline"
  ],
  userReviews: [
    {
      user: "actionlover",
      rating: 5,
      review: "Stylish and emotional."
    }
  ],
  criticsReviews: [
    {
      critic: "Empire",
      rating: "5/5",
      review: "A cult classic thriller."
    }
  ]
},

{
  id: "27",
  title: "American History X",
  year: "1998",
  actors: [
    {
      name: "Edward Norton",
      character: "Derek Vinyard",
      image: "https://images.openai.com/static-rsc-4/zRp4bjCOA7o_YmFqhUCUvr0xNTtkKbnyxPeaHolTDO5QkwMJ5GU1qr8ul8SfjWHcz6_BTMULszvjlDKVmn5EuNFiAOmnEWYQp-4N4Pl5rtewuXpYxlg_TpUaqsqZhCkmTA3LAc_S0gmEUOtq2IhDBXcNxBZGPErFdzSBAwIaEaE?purpose=inline"
    },
    {
      name: "Edward Furlong",
      character: "Danny Vinyard",
      image:"https://images.openai.com/static-rsc-4/whJcba9wj65tLYLCa-g9iKb05vDJdKGz6-4bjZB57nPVIxFW5pjRXK3jjnLUkDPoM81N_7o_T7zLJrvMoEbbMN6xkyJ6DcbxtJkYOQTgMXZfS98O7nL2gaRQyFte_xk-UmubRf7HBfe6-pEzDh4ulKECEtc-3RJ8G_XMI2w04ew?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/whJcba9wj65tLYLCa-g9iKb05vDJdKGz6-4bjZB57nPVIxFW5pjRXK3jjnLUkDPoM81N_7o_T7zLJrvMoEbbMN6xkyJ6DcbxtJkYOQTgMXZfS98O7nL2gaRQyFte_xk-UmubRf7HBfe6-pEzDh4ulKECEtc-3RJ8G_XMI2w04ew?purpose=inline",
    "https://images.openai.com/static-rsc-4/6BaluBBS5Q8u3QVFTotcmZo3-G_go82h9Sz2m7ySMWE2vy4v_ruqpGUGiHRIcdCVAkbiGfe_kmJXqWW_UpguXoRiIvQ8Lm-XlP6z9iJ716LuIjYQGYWKPybSAfiC18fwTSWTjz2vtY-rG5Dm3AsYaDKo5vRqqaRm7ebqwY2P4zs?purpose=inline"
  ],
  userReviews: [
    {
      user: "dramafan",
      rating: 5,
      review: "Powerful social commentary."
    }
  ],
  criticsReviews: [
    {
      critic: "Rolling Stone",
      rating: "5/5",
      review: "Raw and unforgettable."
    }
  ]
},

{
  id: "28",
  title: "The Usual Suspects",
  year: "1995",
  actors: [
    {
      name: "Kevin Spacey",
      character: "Verbal Kint",
      image: "https://images.openai.com/static-rsc-4/_NAxBEllGnA4um56onCdr6taBLEXFrkglmblItYX7J7wdtq_Lfc3EtCbcohEHdyLsmKspAa606J6LaRvUHpGNMjskqvgfW6Y3rd0cLB2EaAU1ibsljuDKotoUBzLP630hIKM6SpYj_cLWmYZ-mbnN1RrJlNLxHkjRwrHmwmEqNxJMGfiCGjr_gTYbgLlBY96?purpose=inline"
    },
    {
      name: "Gabriel Byrne",
      character: "Dean Keaton",
      image:"https://images.openai.com/static-rsc-4/WPEXWVbexaDiG6Wq4pQKjzzCaVEfnYoQFEVylxukMobTB7tOZL7FN4q5bE2RLQ9vyjttFFu09lqzksr-Q_0nHjhc5f3mHhlnvcUfXhZ0lztaG5frBSMuaZ1udfYaEet-Jn3REybBhykwURHL4NHmDm_WYB3AcNpJF_icU8uJZhU?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/J_hylqm6YrdnyTh6lj9aGsdRViNItBna-_WRvoWMqLqonqu992L5vj9YgBqCzEUz49rvdoe16HYBLcKroBmekRVutzBH8D6NIAFOGHpP9N-SaYEevpca44WPpceyxBuIDLNGVNxxykfBfKMRE4c46YvD9hAWhORNdJi_5DxxVRM?purpose=inline",
    "https://images.openai.com/static-rsc-4/o61tl_4OAvxplHFAxVoougcf8AAkgfy0uat6sjT6VK6AO_QaLK3LHZtHqqh1ZwAdPAkpFu1PUM2B7Ba8JvJmEZP1Hu_uGzG8E4gw59qzzZfkOeT0MZY699homkjZKUhEPViAVbNS1o7y-IQwHZvhToDOX-veS0u4gQmtLWH96Ko?purpose=inline"
  ],
  userReviews: [
    {
      user: "mysteryfan",
      rating: 5,
      review: "One of the best endings ever."
    }
  ],
  criticsReviews: [
    {
      critic: "IGN",
      rating: "9/10",
      review: "Masterful suspense."
    }
  ]
},

{
  id: "29",
  title: "Casablanca",
  year: "1942",
  actors: [
    {
      name: "Humphrey Bogart",
      character: "Rick Blaine",
      image: "https://images.openai.com/static-rsc-4/h0FTMG7HBS_0_AhCoi8mwi__7-AGon_ysG_AYQy4tRsQmgixMo0_0IKyZvJ8Hi3LCYxomV_qvuy0nviJWYi1npAdVnHtuxZGfU2giE04hJUfjR3T9i8m6UDUPLy6RXP2TwpomD4vnREX3IUPjav6hmtzEM3aOBm6BskBI-cFlijfxqhH3CR3DQhVGxn0NDtM?purpose=inline"
    },
    {
      name: "Ingrid Bergman",
      character: "Ilsa Lund",
      image:"https://images.openai.com/static-rsc-4/jOQbmV30PoIZz5UdN7e_qLhJYn6DbdEWwQ5gJ5zQqiwmQD5r8UenIhPFDfUH82h1SMuorwWMvFZISUiMcUXi_fUgwkyXmvdLbCipOZhBWBdoKObP1my2ew0IRXq88tcn21qEiFeSfURLIwXsVJW6n3XC_KFpGAWA7YiRkpkxgyCmmmVY88hxqlrbfv5kIY71?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/fjmRWOGfQZge-isZop95bx8a5eVvKcr7ZpRp-w2OHI2gP0g4XxfECamyMVMUdnwcGJlqKKOQtVRVgdJ4Jzf4QYY4pZdDv1NhEDvg4q4qGah9mNhzU6q3kzxRSH1otpXmmSdt3V1ImURQNOwBSYlj-Er62EIOeefbe3Yqx5rEMbw?purpose=inline",
    "https://images.openai.com/static-rsc-4/6Sw_NmCYTwQ89kPo-djjVY0n8S2uHS_L-SKqqoFLSsrkWw98YkxY0fJUSswMRF5NroixJ84AL-YATe6QBMxD3RaFpQdW8hm_mKL34aEmSDUrGYxtMXgHRhNoP5IEvbf5IYvg9ltSyxP3FsMIQtkq0wVw4OR9hWeXl0F7Mshbr8o?purpose=inline"
  ],
  userReviews: [
    {
      user: "classiclover",
      rating: 5,
      review: "Timeless romance."
    }
  ],
  criticsReviews: [
    {
      critic: "NY Times",
      rating: "5/5",
      review: "A cinematic treasure."
    }
  ]
},

{
  id: "30",
  title: "The Intouchables",
  year: "2011",
  actors: [
    {
      name: "Omar Sy",
      character: "Driss",
      image: "https://images.openai.com/static-rsc-4/CqkDVaD6mkOp8IlnRTX4KIedEqUsDWixyGMfRKbkSGkKJh5u77QayqrKA2JR2X7i4J-dMv4n_TEvC3FuwOuZgC0gpk9xa-XikkqGsQTf97esk-9VORjmM8q6ucNzG9vskMzmJp69cJ-fVKIRjjNUzSVsT9wUAFRJjgVv1HSUKW0?purpose=inline"
    },
    {
      name: "François Cluzet",
      character: "Philippe",
      image:"https://images.openai.com/static-rsc-4/5A7aYF8UDFdM-vir9vqpfAN2L7V7A-Jz0AeF4V4P_Z9_Lk_BQBbdTDOjrzgDnzbiyOP-9IG5H0xRkBDpRK5StxarFmxGeiuOaZds1bmmK3HdCqHNTz3uExznO5agRv8PWK8YqzDCoAom7b1dZ4H_7pfIImu97DtMZ6RJ1166Qwo?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/748IL3SDxebFGS2pG0x-8YSk7lVIlOobtXfU-AQNBgTE_MU3ybuODMlpip1VWZU6H8QmcY8JkvFsxkdBIlHL08sMAbwiNWb1CuWmBbPukETEjCdzIN-hsaYkyEfCRQWcK9h3O5lN2MlecZL5xELt8_H91egQYT63DgFEfD9I5Yc?purpose=inline",
    "https://images.openai.com/static-rsc-4/P5LKe8RVaXSiokaDlb_mjNCuxR13vL6V4p7-i8y5Mh92i0OjPKsED7c9twqRLGK9DIFOQk5b5-goIVMmh30kP641Zfx70eWieVj-16UNc7FwOdXMFqblpiytdgEsGMpbNR02xYKA0IywSZpV29N0Zh91Xs4pBAsfAdq2m9upaWI?purpose=inline"
  ],
  userReviews: [
    {
      user: "feelgoodfan",
      rating: 5,
      review: "Funny and emotional."
    }
  ],
  criticsReviews: [
    {
      critic: "Empire",
      rating: "4/5",
      review: "Heartwarming drama."
    }
  ]
},

{
  id: "31",
  title: "Cinema Paradiso",
  year: "1988",
  actors: [
    {
      name: "Philippe Noiret",
      character: "Alfredo",
      image: "https://images.openai.com/static-rsc-4/1IV5M3KIJsrqhLM0LZtrsoHIWCARCWnjc5sSWh6qeluTELysJe04ATzTYSrXTzw0W7bRCtKeB5_EEpO0YXyG7rRBMj6GFp3LRaXlw4KLFzGQoIyL0p-m01fN41aayqSIl-jv4TJMDaEqsLlWVy1--Q-ZiGGHT3dSOQprlo79AW2rW2dFCBAB8pXQg5_O6b5I?purpose=inline"
    },
    {
      name: "Salvatore Cascio",
      character: "Salvatore",
      image:"https://images.openai.com/static-rsc-4/MYGe3Td3ybkvKdaX6KAY6Sws8iokpPRWMQpL-2c6KqdidPoZElSiIllsJBNS8tCDv8QE0tVox7M81pXY3k2_i1DjOVU6O0uP7bfdAau3gntooqL-OHf-fM2902iVBzf1k56AW4VVUIiCFGkzseDPU5K-J1qOVDVB3R-wM3j5HQfxaPOoM6CgrQLekIvYtgJJ?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/vOQzd5LCl4iDelyZnWZ5wuXkS6miVUJpf-bwUrz8oiylvM5t6DslrxaBX1J-j5N_sTGiDLBy9Y5UvF3lqWUPjhrPyPVLFNY07Kmwfdz1pwI8BdCyBZiqleI7QTTew8fvEL3zSRA06QtnaMlfriiLCxrfHh4FLhPaIKEbWrsVUKY?purpose=inline",
    "https://images.openai.com/static-rsc-4/406EhDS4_ZtW2kgEQ36JD7VtaiRdweLsMcRUofxeS3yUwdlA_YTl3NWFX5O6jQEPpEWIJUP6ueM7sAWzltIlJ9_hpjvMnO7ixJMYTR_vUOgPixjn-O4Ny2MvoLAYQkP4dvWcG4w2ccvGJ0AuO8vBthviIha0xS58LO6rPelPJLM?purpose=inline"
  ],
  userReviews: [
    {
      user: "cinemalover",
      rating: 5,
      review: "Love letter to cinema."
    }
  ],
  criticsReviews: [
    {
      critic: "Variety",
      rating: "5/5",
      review: "Pure movie magic."
    }
  ]
},

{
  id: "32",
  title: "Dune: Part Two",
  year: "2024",
  actors: [
    {
      name: "Timothée Chalamet",
      character: "Paul Atreides",
      image: "https://images.openai.com/static-rsc-4/M9hMJ870cJVr5EXr-NepuZh1cel6QwuM_IAlA9S0-l_FvoiALhwaiEot7mw9NSas7O4Ps1BxtfjOr_etRMjiqmwTUXypZIMgT_JHnMj29L8xkKV9zPkb-KKcB6-IHK63fepGD14PlXfM2kXPv_nFIVeTK8YMzRyDtOc_eJZXwgE?purpose=inline"
    },
    {
      name: "Zendaya",
      character: "Chani",
      image:"https://images.openai.com/static-rsc-4/xco_A1MZ6ch8MLraM811R5DKAk8vbH_sb_a2-XNKBvdN5tyitduwRziXJrhw6ZxwcbD2VHq1MubUagT0BSr2ijN2Ru48sQKH8cSJVG1zWw7uu_-PHsfRFigBt1gSp3BqGSMhfpPEupSyM0cjYq2wa0SPZBjU3D-iDrTTnugRqw5-o4JPk98XQZIseSAOyjiH?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/6ZBLiNea9NcYUAdKm1-mdpwPzPgx8QNv_yeFqMsgQDPKsaQpgv8xPCLB5grnfdyC9KDUn_AACKBu9EFH-C6zGpLNZmPNAgyKYQfxuzmWz0xQwpAII0Rfa2S1aRqnIDRzuNtupRAm8GfXOjXpId7MVQPAcaFxDVEqewmQPiTn8MI?purpose=inline",
    "https://images.openai.com/static-rsc-4/7up7pnfrR0uyLh6ONOZ_eWguoOC3KAMzMZ6L9KqJq2zTIVudxQnnuIolbkrRpFQaq2f6MkknaTCnOM8QkRGy_W9a9ZwJz8JhMscnRRuTQEnAU4riQ8OzGG_Sc0DMG39RUJ_UIB7355Qm2_BieMp28va-JdQJos2vLdLqSgHDCks?purpose=inline"
  ],
  userReviews: [
    {
      user: "scififan",
      rating: 5,
      review: "Epic sci-fi spectacle."
    }
  ],
  criticsReviews: [
    {
      critic: "Empire",
      rating: "5/5",
      review: "Visually astonishing."
    }
  ]
},

{
  id: "33",
  title: "Spider-Man: Across the Spider-Verse",
  year: "2023",
  actors: [
    {
      name: "Shameik Moore",
      character: "Miles Morales",
      image: "https://images.openai.com/static-rsc-4/g525MrJD83OkDkKXKWEIgRbyxrCH9MiRq2OTlQeb5UWFhNqgiopTUm5KhdUDz1hczJgmrDfCMZH7BeTTjqXml5VS10el_1c6EufAnfwz1hZo4v5Ssw_qtDLJIdKwsSOzVtlZ8r6BkHomis3BwFb3lOG-6otUHouUdOnapbXytDg?purpose=inline"
    },
    {
      name: "Hailee Steinfeld",
      character: "Gwen Stacy",
      image:"https://images.openai.com/static-rsc-4/G3SFpSEWbFFo_g7gQQwocmJu0e498QgyJKbE-SpiqXP66i7kEtxLXKyGihrxRSxtrZucs6IsC9LwJZn_rsvAi8OtvTMfli6pyapVstV5iNtI6nzwlb748jpBILAHadVcZ-o0qDiZzNvHci9G5OIyjvzwbS_gWruqJ-ji7gdhwJI?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/Uu2qdA5No1aXV9MejHtg03e_pn29YghWHtb0i7zr8k8OYHzE3AcLOCtVoTMeE9mepQJe-ekU6jBxeO9rCg1dQAm9-hdLN4hk5Gd5GCioH8I6QgkCYorzqZ7k6Ae4zAEwfWMCgMFA8WCDzpwjvIDbE06rr6ov-a7sSbzIvh8Zcw0?purpose=inline",
    "https://images.openai.com/static-rsc-4/n3yrU87flJiTrlbGOwmGVglwJ7z8WVPBscFJFLKYsxZ9-l0GtYNkyU2eURGporM6F8oeAVKKukKZU0UEElbJv_clMAda1loAgpviJ8eE4UZuevdUBZKd7dnPZqZabV8tcpt00WzRKNdSF-ir0GryVCWDLd9ae3gjtXMFwBByXV4?purpose=inline"
  ],
  userReviews: [
    {
      user: "marvelfan",
      rating: 5,
      review: "Animation perfection."
    }
  ],
  criticsReviews: [
    {
      critic: "IGN",
      rating: "10/10",
      review: "Groundbreaking animation."
    }
  ]
},

{
  id: "34",
  title: "Psycho",
  year: "1960",
  actors: [
    {
      name: "Anthony Perkins",
      character: "Norman Bates",
      image: "https://images.openai.com/static-rsc-4/47GUTeeVmZfeVdJ-cTpZWCPYdvIvwbUivmLrAgEzO6kwC9USQ4ptOvHHcAxt1IQxXSrcbpKpaeutaMPoivNr9-vx1uOZcIHVFn8hxPWmSecd8FzhkK5tV2H-CLij154ZS0rbh4Pw90PGi2qrlmkhlD1c2jvwYUPD2KIHRfFvkIg?purpose=inline"
    },
    {
      name: "Janet Leigh",
      character: "Marion Crane",
      image:"https://images.openai.com/static-rsc-4/QeORRNGQrK7SRepr0YhsJbkVT4pb3vpY36f-iemR9jCRoc0u462FP-lz3H-hXx144betXG71B_jvJ9INRGyz3o_CQ6deOULIvuWPVfnE5v5V8FsA0r3JqtH0WUHE9j_hRsoLcqyMnur18DyofmeleLxLv3UrN6Q7erXhKrLH3Tu3W-InGyu5kwXuHxuZ4Xcr?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/1m6z7KCcGBx8igZKfDSvjjQST1dPQWFb92p72Albp_R374MIsOJ-3DtbgFfi1un9Wqg5yM6YbrlnGbIg47L7QhM7x4UB0I_9DI8L8qga3l_xo4EIFENscb13mahDNWUikKZ0uIu9YIJGxMd4x1FntrnW8Km_FO_fgr4MP3_ZXbE?purpose=inline",
    "https://images.openai.com/static-rsc-4/21DM7ZAOCFf71qxDYTMn-pph3OiwoTzeQfVoiW8xWIlxZ8rER0Lhqnh7-NlZwABtgfvOwNR9yziCPrZ7Az1cWZypJ-RLcHeEzU3vJXEfzKx9REzTwh2N5IVGgxxHJDWHsy4uubf7nGOoln_Q3MOvhQgkgrT3DbhPQ5Yk3-SBmLc?purpose=inline"
  ],
  userReviews: [
    {
      user: "horrorfan",
      rating: 5,
      review: "Classic Hitchcock suspense."
    }
  ],
  criticsReviews: [
    {
      critic: "Empire",
      rating: "5/5",
      review: "A horror masterpiece."
    }
  ]
},

{
  id: "35",
  title: "Goodfellas",
  year: "1990",
  actors: [
    {
      name: "Ray Liotta",
      character: "Henry Hill",
      image: "https://images.openai.com/static-rsc-4/wYd1AXTsBnF6WFrYp9wdQWSLhTyRxXoXWbsTZ_AHnjhdrE74CX1Sly5aV-8t2WcmW7pw-SkCZGh2hUeHoxNcn6TZrQHEXDWo2RvJt-CGJap1hZId7pXAkyAhXWGRdUb8-3mloYbZlXrtyHmeEdZUudS_sFQylCJdRSbPnuNmaIo?purpose=inline"
    },
    {
      name: "Robert De Niro",
      character: "Jimmy Conway",
      image:"https://images.openai.com/static-rsc-4/B8cpJoEvuY87u8et8n1HUMhDgVHDZd_MJfaKqWqLddudgvOuz8EdACZM_JMTsRhXREIR7vyyiU-GR2dzrp36SAs8ArUh2mzYLQsf6yXN2XpK5fr5qqOgy8UV1bOUN-qAhSP99EdZvRuaUe4pLQITjl-PVFg5ntNfYwzSZ2nxGWM?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/dxzUYZvXsSPv2nNKN1s3kd4G888Cdni5WytguyGqal9byFyyZAdTxqTylK_cRJviydpKbhygqnbcavzLEU_oTNuqhXXDkHZtALAqv5_ne4ZGs9HWmUuZNyANOnqkN8JAZOiQBbQiOMCLCSfxbS40rQOa_eo_j0bj-WDsWckpBt8?purpose=inline",
    "https://images.openai.com/static-rsc-4/QcJ5JNnHUHqsyrEv9JRf7mBIFwwBt6MR7qJr39S70rCsraKx5hNgte2TuAAMgFnbjEhRGC7cdkXz6y9o8ZYeeaVwJbfXRJL9OGQOfsEHZmt6VB6o_0xL30wv9VBeKDeb95aeMtBn-HsIHPZ2pVMatoapIK3Xo7z2ni8a8uGwKmg?purpose=inline"
  ],
  userReviews: [
    {
      user: "mafialover",
      rating: 5,
      review: "Perfect gangster movie."
    }
  ],
  criticsReviews: [
    {
      critic: "Rolling Stone",
      rating: "5/5",
      review: "Scorsese brilliance."
    }
  ]
},

{
  id: "36",
  title: "One Flew Over the Cuckoo's Nest",
  year: "1975",
  actors: [
    {
      name: "Jack Nicholson",
      character: "McMurphy",
      image: "https://images.openai.com/static-rsc-4/xB-Zgl9JqTq3h_jHfbt5vrqi_CRZDtBY8vGr4uGvXHNv_zNKUXfDXAlOpEe65NUaRpHHdSqlVgTbCC8XL9qk4fMYGUSSJSO8tFUHtcPnvt3LTJLFMpzrSzlejNam2isUaMQHvz1K0DcyKthjPQKE8G1VbSjCeGTP4lazOKV57-M?purpose=inline"
    },
    {
      name: "Louise Fletcher",
      character: "Nurse Ratched",
      image:"https://images.openai.com/static-rsc-4/KV3Etciog9RcWgoBceAaT2OPvi84im2TNs01elpzRIGpcalEqGc9SEfcBnbDBznvqKjVMO6w__OFF_rIwn5-2zKnr_CarvN_rAL-EM5pQzKR8NP6k4PeQvss-NaWuvntpZpHPBLJk9JBdfHbdjo_JJfdGMDY7TSQOAVI0TicvCI?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/XpfL731p_Q431SlfkeqWUmERnnsz7gFgQv6KV0I3UTqNE87D8u06Egzr5TFZuDeKv_8KSr232vjWAshm26Q2DhGX-CTFtovIIe1-vAVeY6T9t4swhjszJSy5Vx920pUO4tG06arYh8R50YlpYiXtdjiL-EgWeWYWDnr4oBINrojz1WS0tZU8fd5PzePZ_8EO?purpose=inline",
    "https://images.openai.com/static-rsc-4/Sszq-k95jWeAYrJ6H3lAmj0RdeEItzKeMGgQsfD9DjmRfCqnL9_7mskw40qIcxcRL8n4gZ3_iP49jD19zZakUq9OCdo7vwHRf_xEpqGeZVTEIc5ySl8h963QmLH5UzQQYPSnOdV4QOpbNe9wvXFYk5AMcAIUfCwq4lp3cL5RRpE?purpose=inline"
  ],
  userReviews: [
    {
      user: "dramafan",
      rating: 5,
      review: "Powerful performances."
    }
  ],
  criticsReviews: [
    {
      critic: "Variety",
      rating: "5/5",
      review: "Emotionally gripping."
    }
  ]
},

{
  id: "37",
  title: "Seven Samurai",
  year: "1954",
  actors: [
    {
      name: "Toshirô Mifune",
      character: "Kikuchiyo",
      image: "https://images.openai.com/static-rsc-4/MtNOeLKrI19qpIPTrL5rEdvx9hVLUyfh94I0-dMjCiBUMvicbZqLB3eK0bh7OHqD-ZowaSpc5Ddm6QD87VBZLU_ujcspIq4V100YcteriwfwOZcFXgDmcK8wvYfi86liorR3Yn31EHOil7UJN4x2HaxA4tVfYJy-yYtQNmvQXVE?purpose=inline"
    },
    {
      name: "Takashi Shimura",
      character: "Kambei Shimada",
      image:"https://images.openai.com/static-rsc-4/vPwTmN86mFHe3wYp7RVBppyzboerFA57kB2-9ZJnpAYtPe5YdP4N7zBD7Eok3eq4hoFzeD7JWv1qgx3u0tgm1twpmvYXdNt8EKN_TRteZp9KD65PQ1ZSxxFtnLnijZKFX9jlPKUmdIqmrP8eXvgwuN35fmGQOYGR8-UCQyvAsYQkd3tuq-X_cAJMDnEh8wfB?purpose=fullsize"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/hq6M_w9WhRLToPCRGeLilYZWZdiGNqrLUAPeHkQSBwY6ndhk7bsrUQ8fSCzGE6dXmgHuA-vLrZffHDJfG_uAPedRFw_JjMHZQAgjbP2rWitmaL0Q9uZnLH5k1iAu4RNHsxwfwhaE2Lx5ZXxed4bROBK7GIvGGnjOfJVz3JFb7UI?purpose=inline",
    "https://images.openai.com/static-rsc-4/vEJyDXd3MhHiHge6Pek-V2DZWlmx2maNl838CnrnuEz1sq0Hvf0JDc5clwmesgDaYcc-6r33_Ac29-qP8THxgkvis2apz-uWzk0_MY3W8terRxJRmkUMFvVEBBu_Tkq0kccUwon4scGgBOSH2HjiQQKLXFN8VMzMy2BO2Q4ebA4?purpose=inline"
  ],
  userReviews: [
    {
      user: "samuraifan",
      rating: 5,
      review: "Epic storytelling."
    }
  ],
  criticsReviews: [
    {
      critic: "Criterion",
      rating: "5/5",
      review: "Kurosawa masterpiece."
    }
  ]
},

{
  id: "38",
  title: "Life Is Beautiful",
  year: "1997",
  actors: [
    {
      name: "Roberto Benigni",
      character: "Guido",
      image: "https://images.openai.com/static-rsc-4/5V-0TrFr4lxsoNM9AsrUF60Wt3NnKOBr-hg-KXrEeUK6xkT9frCtc68dPQvdx-jtN1pPbAplKD8C4iuGy0kbqYNY1cqjWTXx0qZMP7K1Kp3uC0xcAoIGZz9eulLhEbWq1Kea6JQrqsCmB0-9ujQ1kuMEAhHxGI2UmPhn9AZRF_w?purpose=inline"
    },
    {
      name: "Giorgio Cantarini",
      character: "Giosuè",
      image:"https://images.openai.com/static-rsc-4/exjQ9TOZfhxwREMHvErwWIoIpfYnq_h0_qWxj-aJBLBYnLf45jC8jxnzngDuIWPEOaO3TS71qrV2GQ2R4JZg7et0-0lGrjx_uR8gaau6O2IIOr2sFju9KRFuLDnRtuE0vumIhyVe-qtRxLM7I3fMfk4ntvJV1BNcoZ4A9IueNDk?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/KBoZBBSy-8jyjWIOZ5GAtkxkqKqfOO5sQiPzV3rwMfxhUx6RBp5eO1lSERMDTekidtAm_HlX_uBw6koavGretvNLFEK2acmjrsEX_kvfgLvoYYdDRX31cJ-bPmz3OFsrVUO6C1-HNlif50Q3KiA3xf7_Md6zARAi9Ogro3wjTNM?purpose=inline",
    "https://images.openai.com/static-rsc-4/RrWDpPDh0XfbheDHf-e-J3DFqefoLGpOIsTuJwAvboS8GsKHfh1YO4IqhVFy8kjDXJQxD2Fs2fN2WZaV3KpUjK4iFe17BFFUizE8nGHmlhXmSesgiMjNKU3J1WkoLa9cfGcZpkb3xykP3cSpJcIMKJ-K-LfcJ_mW8xTd5AG4Bcw?purpose=inline"
  ],
  userReviews: [
    {
      user: "heartfan",
      rating: 5,
      review: "Funny and heartbreaking."
    }
  ],
  criticsReviews: [
    {
      critic: "Empire",
      rating: "5/5",
      review: "Beautifully emotional."
    }
  ]
},

{
  id: "39",
  title: "Terminator 2: Judgment Day",
  year: "1991",
  actors: [
    {
      name: "Arnold Schwarzenegger",
      character: "T-800",
      image: "https://images.openai.com/static-rsc-4/-63mtlDV5ygXYKChff8lX1p8XWF9B1uEqoDcWu2NgdzPG7giM7c88TvwJjaWsS88zf0towPmdDRyDxP5z3pfedCBia9sLBDBGpy-UTaulmDZ0P-Semh5K8pPh9FTiejau6Rpu8cwvPBLW9W7ATrvvNre7-0i9RnbNwvtlCeWFXOvKYguBhyMKa6P11MWgM7U?purpose=inline"
    },
    {
      name: "Linda Hamilton",
      character: "Sarah Connor",
      image:"https://images.openai.com/static-rsc-4/_rccFWc7MwwOJqNWOFctmuBo4Kpq66n565HDPKCsavGW0TpczJjOpAhyrzbe_nCV0H49muawQW3hIkr-iWtNAO5BwC0YpqiiyNfpWEIGIHcw5mabQXuNsXF13skDRnl_sgEcKyOyZDqsYvRF0TtIG6jphreUuBPc-tMVdY7r-K0?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/XjyqecpxG0-I1RMikJNyh5FLDW3PB1GTITab3cIYyHY4__KPAVI2IIzeA_2HPrAsSlxEcWAy370GpDw0BNwprWV46gii1esslGCFrviudr3SmANTfQiO7HepVq8kUTo61m2qGv_aFTRWSBMApiEPi3asyymbsc-dYUbwlt3Lc6o?purpose=inline",
    "https://images.openai.com/static-rsc-4/YAqrqNyE3Wl1gT4IxApVI-EPCRudIQKD8on16NbgwziH6Jws4WZzyvJkrgOzgUgkn3snYfetiqKSu5wm2qSe5XtGV9apCtchsUFZxPESeqMvpxL4PS4FmYleugqf4nozFFYAXuKObSrcWNm6nS2YorfzixdUp8BX0kiCFkVn624?purpose=inline"
  ],
  userReviews: [
    {
      user: "actionfan",
      rating: 5,
      review: "Best action sequel ever."
    }
  ],
  criticsReviews: [
    {
      critic: "IGN",
      rating: "10/10",
      review: "Action perfection."
    }
  ]
},

{
  id: "40",
  title: "Star Wars: Episode IV - A New Hope",
  year: "1977",
  actors: [
    {
      name: "Mark Hamill",
      character: "Luke Skywalker",
      image: "https://images.openai.com/static-rsc-4/Mdb7CZRYf-zQR6gMatuAnwnlEl-7IAmuTUeaR-W45XOAObYyGGEW9Q03kgcMaXlh-UG3dA-Qb_c2QLHgZFe0xVHO3dHFeCKYfzoltke1KLkqQ_7lB_JP0M_vZ-s4o3KHa-jKtSGDKier4rbxPNaAqbpXhesDx_DLjcZm1qNIKx9I2tbkkf2j78CaoCcXw9hQ?purpose=inline"
    },
    {
      name: "Harrison Ford",
      character: "Han Solo",
      image:"https://images.openai.com/static-rsc-4/-PTwXZusi4-okL3fgLfyvpSexGxSjyB1opJeQYbGKT9b0g8PlLRAnI_odVUquWmHwuEeB9xXGF_9Ib5khuz7t4BugFk2XYaMN2bltG27Sym003wySp2Sbe7HPo-hnGPs4RXMRJ6U-WaG2zXr99IxogPbaS3QFfJcEXYRhq0xQH48bNgYYh0dbS4ZhvetUQaW?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/_e7d4TPi5a14YK4yzt96CGA2X0Z5kE8JtnztLmotIoynko2sEC6IgmwafDWtjluBX82a3ZUpOX2lc31WLkE5YSPggXYpoqj9mIHynwHJbht5bF5tnX6s8I3wjw57iMPC1HL0M7gAHLrD9RVA8M8-Wwal05wyO9qdMKypBuYugqc?purpose=inline",
    "https://images.openai.com/static-rsc-4/6rLNUAX-LC3xdIzgzvQY33CZYAPGZq-7I5bB8wty2t__MGGdrSl82SlC-1YQP0ms96nrLsH8iQNCRNZxWHZeZ0VsF90cf_qVT1ba9-ikGkP_W4KOXsG5zUON-7yvMFRgWXMlYa7TKeG9lWua6co2lzH-10yReNt8Gav25TBZiow?purpose=inline"
  ],
  userReviews: [
    {
      user: "starwarsfan",
      rating: 5,
      review: "Legendary adventure."
    }
  ],
  criticsReviews: [
    {
      critic: "Empire",
      rating: "5/5",
      review: "Changed cinema forever."
    }
  ]
}
,
{
  id: "41",
  title: "Star Wars: Episode V - The Empire Strikes Back",
  year: "1980",
  actors: [
    {
      name: "Mark Hamill",
      character: "Luke Skywalker",
      image: "https://images.openai.com/static-rsc-4/-PTwXZusi4-okL3fgLfyvpSexGxSjyB1opJeQYbGKT9b0g8PlLRAnI_odVUquWmHwuEeB9xXGF_9Ib5khuz7t4BugFk2XYaMN2bltG27Sym003wySp2Sbe7HPo-hnGPs4RXMRJ6U-WaG2zXr99IxogPbaS3QFfJcEXYRhq0xQH48bNgYYh0dbS4ZhvetUQaW?purpose=inline"
    },
    {
      name: "Harrison Ford",
      character: "Han Solo",
      image:"https://images.openai.com/static-rsc-4/uyRQNEW1wW0Giqh1F1Whqrib53mZK8vj8_UKuAQHBycS_DvJ_8jBepGexmUs6tEXiPkVainqNPWs7GlS5t4dvGRN3f0x5GRTP1xKX7FFJPk-sQ-wbs2P8tf0T1tc8bPQeQJcZIC9K1VNDI6zpocMJvzAFKa7aDhejkClHO1NBbzlc-iOlHtUdxo3f_c2XkCA?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/TLuHA7otdyVofLpKefDzqs6pnF_pQe8xBunDo-9YJ3Kz_izE2ayvSuZOofgFBbdra5FzSGYwk_UDT-Ot-vebaw8y3g8DqPx-r97A5upsobIagRtUj79kncMIfQUR7Iz73nypkYno-1zwnH_DhVodItIiFGfyvAFM7dVPvkYu_SU?purpose=inline",
    "https://images.openai.com/static-rsc-4/OCM4a3dYauWL2Niebj1_RTY3d8_Lm7fqioZw6DbgqXJUUTnllVbW8D1EzkTuYhQ6fvc7Jxfr4FKT7CUAVhPShZlQgV2bwn_tQ3bETl_RftxLUgsn6mriPqR9LC1FS3_sXn5MB2WT52LPEM4-PUs9V1arZLvLOJIoFjUOVQ0ENZI?purpose=inline"
  ],
  userReviews: [
    {
      user: "starwarslover",
      rating: 5,
      review: "Best Star Wars movie."
    }
  ],
  criticsReviews: [
    {
      critic: "IGN",
      rating: "10/10",
      review: "A perfect sequel."
    }
  ]
},

{
  id: "42",
  title: "It's a Wonderful Life",
  year: "1946",
  actors: [
    {
      name: "James Stewart",
      character: "George Bailey",
      image: "https://images.openai.com/static-rsc-4/6OL9LHCnKWsTR9reOwRRmRjN1-COPK--Sr52AWzgxru2nQCT3h1BqxVifuQw9ysstmIlutuyty7urqhxvGkXlpN5bDtDRjDPA9k0Xz3frtUXrNeKDAN65JkfJ5BIQxPH_JRsbhnV_ngIjrmiSDyQr7B_3vkPKFt__fLT6fgMwtZ_pZUw4aEBd15MEhyNJ2kr?purpose=inline"
    },
    {
      name: "Donna Reed",
      character: "Mary Hatch",
      image:"https://images.openai.com/static-rsc-4/bE4SwkwBCjLfyi9p2vXXAwQV7Lofs8JrzBYGIhCuBuVxTGxey7Roeobz7c2UhGA6GG-9DftH9qGE3OhrJF_F2SwHm0o5cIiQf1CEPN_O04hExChOPOI_XXXT7F2dK_aCwjyNhcY-Q24pkY3sU7r3Hxq6IbI9iYYnWv8OcE5ZqWRJw1csllGBL-TKI_uCuM42?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/BHSCRpwzkH5ivUsKV7-1M6mbKq4Zp91hA8RuMJap43JCSThSwkDDkHfDGSHuae7IAGeR-UWrpKmmR4Qp4PmMz8n9tz0GLLThsv_4FN_UvWBLnG1wib2ni21ddvfhgiy1fcAg4XzTKFfpvtT0dO5k603UE4Qd_Pdg--eiApPSkQM?purpose=inline",
    "https://images.openai.com/static-rsc-4/SpR3qeAzP1o_jIDRDSFsNSlAbXdhXTwl8UJhFZJnnbN88zCm3UrvflKK9aTpOjHaOFHiRsT4JqT6SS4gcMPSLk8K41W59-4XmSC5LVdtDUvzxlls2jX-ZI2KRVMxy8LDQ5lllyz2xH-pppyKKSoiDAVEi6DhLSWtpwdOfCDNxQI?purpose=inline"
  ],
  userReviews: [
    {
      user: "holidayfan",
      rating: 5,
      review: "Heartwarming classic."
    }
  ],
  criticsReviews: [
    {
      critic: "NY Times",
      rating: "5/5",
      review: "A timeless masterpiece."
    }
  ]
},

{
  id: "43",
  title: "Harakiri",
  year: "1962",
  actors: [
    {
      name: "Tatsuya Nakadai",
      character: "Hanshirō",
      image: "https://images.openai.com/static-rsc-4/U1g901U8-7lxSk_1vUOCrUMKblUJnAuSDNjgUWsfLuQ8kpYdEFZMYIpWXldjI60w_MGEylD57CdbKPo2n96F_J2YO_st_kh0hnfX1DHRL03sQsC3vW0_hGvs_Je7WAukobLTvZNdMHAiGRLqHE1HUrpGkwOJmD-tqDOQ0aSDYkw?purpose=inline"
    },
    {
      name: "Akira Ishihama",
      character: "Motome",
      image:"https://images.openai.com/static-rsc-4/4Uo5ofaqnFAAwVK9_quSSbmz6E40sGC_PLxKl6XB0mDIL79JlWxy8cTPqPVfycYKDC9suNuxh9l0EiZX7oa4hby2wbR-N3jfMkNEk99z4PbmlgeAUWbHadnlN7RFOjFYl5soKXiGSXt3gMthpWR63R6UpQPX3f10Jc5TfiUCA9M?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/VdH2RlJUhoMWdTfshNAtoIj4vXyWfPk0boNSTKortYeawvEROmO0TjemMmUfKm0gORaC7jWgabQzoHOJqxeiUS0nfsIZu7HCZPH85gyCgryMAY_GTDXX-puzJg5mjNqa5TAu3HEwKJFl57ADkRhKDwOILiK7_OXlsj-7MDRDQxM?purpose=inline",
    "https://images.openai.com/static-rsc-4/UHyw4HP9raC1SO9toguvBSUrERgtlZRBleeKo6CSOfTU-eRiBSo_KIkpbe58Q5Yj6J0WVfnN9XiFuGuMajpgjfeET3cGI2kB7X-k7cQTr0FrrtRuos1o3vYz9G2sXfF_D4IjIFLqQ6E86o22KZfjEiD524eKF07kzjojV0I1e94?purpose=inline"
  ],
  userReviews: [
    {
      user: "samuraiworld",
      rating: 5,
      review: "Intense and philosophical."
    }
  ],
  criticsReviews: [
    {
      critic: "Criterion",
      rating: "5/5",
      review: "Masterpiece of samurai cinema."
    }
  ]
},

{
  id: "44",
  title: "Grave of the Fireflies",
  year: "1988",
  actors: [
    {
      name: "Tsutomu Tatsumi",
      character: "Seita",
      
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/6imd9HIRVmK_QQVQyKn8Upijp9CvxE4S8PjiEedv5UHPsYuLo4C67LHo64Aoc4MmYfrWKi6ny_mknP-xn-W1ge90b4eXvHDTAE27fz3oBc0eZn39nTpmzB7f2DdQwK4uxYwneMQ3-bLG1j_hX_kqDUcxyjbTEtj75sgZwxn87hQ?purpose=inline",
    "https://images.openai.com/static-rsc-4/Ny6z6mxOoFrER-EABX6DkGbv9eHfLS1IlXXNyL70JuCavxhO4GKZgboeYlbqzg_xbTfaT-O-ioPbKnQLFNRhEzFejW8Fn8XmHNfI0DS5cw6b5iIzhhk3ueDGs_09hSP25GYjKwI_v4nUwRSNFWVEpdsiGXmBSpup-jwwYY0WZkE?purpose=inline"
  ],
  userReviews: [
    {
      user: "animeworld",
      rating: 5,
      review: "Devastatingly emotional."
    }
  ],
  criticsReviews: [
    {
      critic: "Empire",
      rating: "5/5",
      review: "Animated tragedy at its best."
    }
  ]
},

{
  id: "45",
  title: "City of God",
  year: "2002",
  actors: [
    {
      name: "Alexandre Rodrigues",
      character: "Rocket",
      image: "https://images.openai.com/static-rsc-4/wmxSabXzPrzU2ulWZpQkTelsgsGdz2HzPelovxllQB_YIDObWndTNYJ9zwGphzS_XSJM1KsRqYrpRa3W31gZlhZq6ekez0u4CM5FQmPntr9siyX9Dr-DA7Q1WOKFujE3sllfNEz2gfTGyuAbimXhmk9Usauq4sghSE_weGvn-sI?purpose=inline"
    },
    {
      name: "Leandro Firmino",
      character: "Zé Pequeno",
      image:"https://images.openai.com/static-rsc-4/pZeqE2VhBk2_Oc1MS6CGtR6tHIqxvanP4nb8yZfC32-DLkl9sGReG3dA0KXSkiaZ8PbiBu9EfVPpi_UrZ4Z3TcVFKoFtkqRQBO1vta7kTZwYncnJtxN-IQq0qxutAFqIjhyuanwfuA1K_2zc964lThYtM2cW0z3lz5Pw5arZ9Uk?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/QAV2EF6oYi-drC2Kl9dO9rFMCAt6SQG9MZFcwUZR-xF0mi2-zPdV6gYOATdJN5mXB8tFBK8MPavt37T71EcRaSzXtaK22Cdt4LS2oP1hKGsSJCFPGJZBDS-TlzRkwv0EUn_qcLlNOmx7oKbfmcOb6LciTZod8anHjjJKUaChse8?purpose=inline",
    "https://images.openai.com/static-rsc-4/m7QfYyVEoBy1u6-vICq-OTMsafP_m5B9I590zL6XG8nA-_yZclIpsGORuw0VAVqvtjr7twLWFRGVM5alqkLLvQMVNeifgjsgKFEVZE0v_9wMga3S9oBxxQYDqvEUlM5D9LCrFND015aJt4T7tqCeElkaEWlGHzPWneFmolpaOeI?purpose=inline"
  ],
  userReviews: [
    {
      user: "crimecinema",
      rating: 5,
      review: "Raw and unforgettable."
    }
  ],
  criticsReviews: [
    {
      critic: "Rolling Stone",
      rating: "5/5",
      review: "Explosive filmmaking."
    }
  ]
},

{
  id: "46",
  title: "The Good, the Bad and the Ugly",
  year: "1966",
  actors: [
    {
      name: "Clint Eastwood",
      character: "Blondie",
      image: "https://images.openai.com/static-rsc-4/a8TQ6zxOXoBNVibA64N1f0sdHrQQ9Yq1BlliHVIfnGApRIl0zMukHMqcaKhEiDqCMAEdWoMdvp1TKo_zpgx_c1lo4bhb0wjYlbbsvFKbM102fDZ1nHnXwarCJm_KnGq0TWwwvS8lDrks18YO5NXYZ6lm3O6LpvG--bmacvgtlcZ5Cv-8NKOUp0iGvpXxLBVt?purpose=inline"
    },
    {
      name: "Eli Wallach",
      character: "Tuco",
      image:"https://images.openai.com/static-rsc-4/Jv9trWz4ZSD4UPTGDGjVnlbNfFM9IMzObUhqXFPPfr21C3i_rqyisBsD8ymmnrXlEl8bEwgGsIzzIzc8DGo-OJK_SRi09AUivj2sXPbfc80hB-eu1cKWulu7bRECOn24lfrktQ2HPiedmH3U8d63Vi6kttWriihmB-N-2GQ-0PA6IoC5A0D0aYm2J_9mNSsN?purpose=fullsize"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/2M0tYnsGYRNmVs2J8qxGIcZXfeUGQquccaxO12d46SpMbq2LYzmdi5wGg2JQ2G54fW8TaPFv4jXsf5_3egvfr6QIFY5zNtWbSnbUAPug4cbDyv5EttWOgBugdzE1DWRjWJfhHr9ZvEs0UEndBkpoyLjafbdtOQ9h23Qp_tZMxGc?purpose=inline",
    "https://images.openai.com/static-rsc-4/2M0tYnsGYRNmVs2J8qxGIcZXfeUGQquccaxO12d46SpMbq2LYzmdi5wGg2JQ2G54fW8TaPFv4jXsf5_3egvfr6QIFY5zNtWbSnbUAPug4cbDyv5EttWOgBugdzE1DWRjWJfhHr9ZvEs0UEndBkpoyLjafbdtOQ9h23Qp_tZMxGc?purpose=inline"
  ],
  userReviews: [
    {
      user: "westernfan",
      rating: 5,
      review: "Best western ever made."
    }
  ],
  criticsReviews: [
    {
      critic: "Empire",
      rating: "5/5",
      review: "Iconic spaghetti western."
    }
  ]
},

{
  id: "47",
  title: "The Lord of the Rings: The Fellowship of the Ring",
  year: "2001",
  actors: [
    {
      name: "Elijah Wood",
      character: "Frodo",
      image: "https://images.openai.com/static-rsc-4/j_m_X2F_7p20qVcziXbSxEtYttW-U9br6sYdeXxXVzaq4EyqBzuKbgBNcG4nTgJCbNfz6rlDfd-jQFwn_YxCRbigPj_NZfgTHWUr_03GHIgPEWZ_q7V8Lsp-4I_kNlY4LmF_Veu_faaCN62oaYI4UeRPaam7j6FR0gzXje4bn1tQUe7_5AbYK2tUgcme3CQd?purpose=inline"
    },
    {
      name: "Ian McKellen",
      character: "Gandalf",
      image:"https://images.openai.com/static-rsc-4/qRwJFvNaUZIQ4izl68fqPGDWkKy-5k825rgOiPHaDWEWDr7pTEzQWmUxRzjQfjAPcrqTazYGXMbvpAM8NsJhVWcbly5xOiNTjd9bPNsAkcKvnqpepc9Gv0JvS9WJov_ekU-vTaFvyJpwL658loJ8gVa5MEdYud2WF_CDic6uXj8?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/jRbkCtbfupj4WUyifeOBofQvSl2xu8-2aKGZLTpgYtMFHCoIt2sfFFfHQc5hPYRW8smA_Zwqi9-ZKUzDKPAk0KtHk7mt28R8CsdRCGqQmG3JA8_i_BRHbBRxFOu3oYZMongShBnmmywuys0en7y0_EOQr21Kz82Vm4OdV4qGrg0?purpose=inline",
    "https://images.openai.com/static-rsc-4/zpQ-8T640g-D8Lr8v82aDOojUsLsjEMMk9lD6J7TuzNYukkuwz-YdEppZehuBKtEzIKFffnn-xU0yEV676n7OCaJ04qtjKmvJOiEu0ERlhhyU1CbZxuQcKQrRDCUOsUJetRJYsJxmtrTZnQqm_PUmQ4nRplnIUzjI1bydiR27Xo?purpose=inline"
  ],
  userReviews: [
    {
      user: "middleearth",
      rating: 5,
      review: "Perfect fantasy adventure."
    }
  ],
  criticsReviews: [
    {
      critic: "IGN",
      rating: "10/10",
      review: "Epic filmmaking."
    }
  ]
},

{
  id: "48",
  title: "The Lord of the Rings: The Two Towers",
  year: "2002",
  actors: [
    {
      name: "Viggo Mortensen",
      character: "Aragorn",
      image: "https://images.openai.com/static-rsc-4/qRwJFvNaUZIQ4izl68fqPGDWkKy-5k825rgOiPHaDWEWDr7pTEzQWmUxRzjQfjAPcrqTazYGXMbvpAM8NsJhVWcbly5xOiNTjd9bPNsAkcKvnqpepc9Gv0JvS9WJov_ekU-vTaFvyJpwL658loJ8gVa5MEdYud2WF_CDic6uXj8?purpose=inline"
    },
    {
      name: "Orlando Bloom",
      character: "Legolas",
      image:"https://images.openai.com/static-rsc-4/awjjsd0PaWRv6FyE4VQxOJoKI5yc0DEiUSoGN1Jupp2YMZdWqgGjt5igPKeyQj5qLZxAMZ8FzPzmf4Gcc7xGlhp9An_g6pJ7Imd5JLRQBT5y4AYBTXhgEV138MIV3g180GO0UsG29r62ll28O1a2BWpCrwlLR3xc6ifgyQfMPcG8TQMXIT8QDchIruiMl596?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/4E0w8_gt_fsAFK1FHlRC7Ou1kJ8tL6e7PZiIk86ipEXU3rDVSBaAWoZWvOcoTbcCZv6FIk9_tjx7RuMrWrGAaxcqHGrwIHV5bfdtNtLr4Y1O0OpGwXDIIjlU85cX-Ly609faQ41vBRNT5zbqblFtuCdLXqgASOnVNC5c0WB8BnE?purpose=inline",
    "https://images.openai.com/static-rsc-4/qpioVYnULGRYsEqH-bDh_hrhezVmYZtQd4CeRC7CBTIUtlU0x_6spTIe7D9Bc4gzn3HeeK8WMIw8MiWb5NxEvsMuuW6EyLQF5M8AHswhQjWbawjtcVpNVoLRg7582YgKtOo5-56H_ETvB-vLuznPhSmw3NChuZuFP2t1Z2qnNnY?purpose=inline"
  ],
  userReviews: [
    {
      user: "lotrfan",
      rating: 5,
      review: "Helm's Deep was legendary."
    }
  ],
  criticsReviews: [
    {
      critic: "Empire",
      rating: "5/5",
      review: "Bigger and better sequel."
    }
  ]
},

{
  id: "49",
  title: "The Pianist",
  year: "2002",
  actors: [
    {
      name: "Adrien Brody",
      character: "Władysław Szpilman",
      image: "https://images.openai.com/static-rsc-4/go2M9t6gUyqdwUmjtABCiSk1oNvFuby9rf3Ue644cXJ4nosYQqN5rrzigqs4gGo1CpqTKUVws2Wt9g40qz9JQPeYLsIWJRsh2A-A12FYD5PtpuG5rtLCTkVpkdGu_H5l0M4F-BTM-rFjySf4KwClGlKM4WrsQygtm4Inc3tXM3k?purpose=inline"
    },
    {
      name: "Emilia Fox",
      character: "Dorota",
      image:"https://images.openai.com/static-rsc-4/Hm9SVQ89n8oNlU9Ec7-YaANXhRRz_-LBJvX26nlgyCM7RtQMBfLlPekXnE77pSgBiztCIPoc3KsQ_uoe-D2fSh6EU8iB_zuN4-XPe7ClneYSvLw3ebEqg7dtzO0pqIZQosAocE_Vn04cS_9bcalBbAxtcDqsvqnUlMFqg8O7YWw?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/x6Hk9wWPcvDez61BzNOcsUvc1Prl9zOpAXmE3lqs6WEzdPIcwlSl1N9_swiioscg7qegZoTpgUq9DVMUqmHv9jfVK70o-yu6M9NE8nsCzczTczAGg9EjGMlpgTFnwImsrIMDsp9489SzLsXUMyMGkZImd10aPt19YRQaiP8qyFM?purpose=inline",
    "https://images.openai.com/static-rsc-4/RY1vz1fqncPz_Q-9JsRfNIXivkSbfTwnout3WL2c3peO6tfbx56nnVhW2SV5NSRvRJd80kM113NCPrNUqr6Y_Rf2CFoy9EPF92JW6gZOMoO1pc_vSjY1Kwp91Chgy6gJxc7EVjG4Ioy8KCDP7HQPlksUZorurlvSVq4jy2VAybc?purpose=inline"
  ],
  userReviews: [
    {
      user: "historybuff",
      rating: 5,
      review: "Powerful survival story."
    }
  ],
  criticsReviews: [
    {
      critic: "Variety",
      rating: "5/5",
      review: "Emotionally devastating."
    }
  ]
},

{
  id: "50",
  title: "Django Unchained",
  year: "2012",
  actors: [
    {
      name: "Jamie Foxx",
      character: "Django",
      image: "https://images.openai.com/static-rsc-4/uBmA5y1XeOwjkcrBAmHFPWJKOsGM6pRz6R7TtezGz_pIbrhwugP3QO9zL_Iwo2Hah19xtHOUE37h0C7uBt_hm1e7fxprmiUVfjiJmxzYY-tuzwO70ca5--jsyFNs6UdHx6XVNKBqztni9nd8DqJnDrKZANPIr604t1h1kL-gfTE?purpose=inline"
    },
    {
      name: "Christoph Waltz",
      character: "Dr. King Schultz",
      image:"https://images.openai.com/static-rsc-4/aiZYZcNPqnSeLzMQi0-MkUbrJ3-yU6gfPaLNy5W_5rGT4fKlNhLoVdLrocsn4ikwzHrNezZKICNHD62A5asXj6KulR_Pjq8m9akhNsFKpEQbgPbcL6YzkLYgWXI_TEehNrckwMK2Qs-VIRw2YCNT3FDS3aUB5FbHL-0RYgM0v68?purpose=inline"
    }
  ],
  sceneImages: [
    "https://images.openai.com/static-rsc-4/iGWBc-Tm05CPH7Ol7iXj5CR7grXvksrhPhARt4Mxd78iGRp_wJkRPIWd8U0uS4MXIGfYqaZNq0bLBtI8K1haTlKZNnk_PK5IPx01Xlyy2Pp6LjfkDVlBxWqBacUCvqjIsLzEWorHXFUjHm6vLbFzIQDUlVWlcAe1j016UQkR_M8?purpose=inline",
    "https://images.openai.com/static-rsc-4/ieorxiOWnGkNcOC6PxGHZj9mQKrxq_TqL84_DPF3k9TWDy4rZrU_HkltY2IJIOUHfpldI1hIqz9mFnam2s-5WoB7bGlp5HH_aIRgy_ue8C0AyDuz11Hd4q-fkBcUNeiUxGGSaXYX0ugF751djFp6wafat3pPbV4BfnU00MGb4ro?purpose=inline"
  ],
  userReviews: [
    {
      user: "tarantinofan",
      rating: 5,
      review: "Stylish revenge western."
    }
  ],
  criticsReviews: [
    {
      critic: "Rolling Stone",
      rating: "5/5",
      review: "Tarantino at full power."
    }
  ]
}
];