const screening = [
  {
    "id": "us_adult",
    "text": "Are you 18 or older and living in the United States?",
    "options": ["Yes", "No"],
    "card": "",
    "order": "fixed"
  },
  {
    "id": "party",
    "text": "Which best describes how you usually think of yourself politically?",
    "options": ["Strong Democrat", "Not very strong Democrat", "Independent leaning Democratic", "Independent or another party without a lean", "Independent leaning Republican", "Not very strong Republican", "Strong Republican", "Prefer not to say"],
    "card": "",
    "order": "fixed"
  },
  {
    "id": "race",
    "text": "Which best describes your race?",
    "options": ["White alone", "Black or African American alone", "Another race or more than one race", "Prefer not to say"],
    "card": "",
    "order": "fixed"
  },
  {
    "id": "month",
    "text": "In which month were you born?",
    "options": ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December", "Prefer not to say"],
    "card": "",
    "order": "fixed"
  },
  {
    "id": "news",
    "text": "How often do you follow the news?",
    "options": ["Every day", "Several days a week", "About once a week", "Less often", "Never"],
    "card": "",
    "order": "fixed"
  },
  {
    "id": "local",
    "text": "Which best describes where you live?",
    "options": ["A city", "A suburb", "A small town", "A rural area"],
    "card": "",
    "order": "fixed"
  }
];
const decks = [
  {
    "id": "party_2018_3",
    "module": "1A",
    "label": "Party · 2018 · 3%",
    "n": 400,
    "eligible": "partisan",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "Under a new plan released today, the average {OWN} voter should expect a 5 percent income increase and the average {OTHER} voter should expect a 3 percent income increase.",
        "order": "fixed"
      },
      {
        "id": "own_gain",
        "text": "Under this plan, how much would the income of the average {OWN} voter rise?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "other_gain",
        "text": "And the income of the average {OTHER} voter?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "author",
        "text": "Which party do you think is most likely behind this plan?",
        "options": ["Democrats", "Republicans", "Neither", "Not sure"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "party_2018_7",
    "module": "1A",
    "label": "Party · 2018 · 7%",
    "n": 400,
    "eligible": "partisan",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "Under a new plan released today, the average {OWN} voter should expect a 5 percent income increase and the average {OTHER} voter should expect a 7 percent income increase.",
        "order": "fixed"
      },
      {
        "id": "own_gain",
        "text": "Under this plan, how much would the income of the average {OWN} voter rise?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "other_gain",
        "text": "And the income of the average {OTHER} voter?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "author",
        "text": "Which party do you think is most likely behind this plan?",
        "options": ["Democrats", "Republicans", "Neither", "Not sure"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "party_commission_0",
    "module": "1B",
    "label": "Party · commission · 0%",
    "n": 400,
    "eligible": "partisan",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "Under a new plan released today by a nonpartisan commission, the average {OWN} voter should expect a 5 percent income increase and the average {OTHER} voter should expect no income increase. Neither party proposed the plan, and it will not be credited to either party.",
        "order": "fixed"
      },
      {
        "id": "own_gain",
        "text": "Under this plan, how much would the income of the average {OWN} voter rise?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "other_gain",
        "text": "And the income of the average {OTHER} voter?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "author",
        "text": "Which party do you think is most likely behind this plan?",
        "options": ["Democrats", "Republicans", "Neither", "Not sure"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "party_commission_3",
    "module": "1A",
    "label": "Party · commission · 3%",
    "n": 400,
    "eligible": "partisan",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "Under a new plan released today by a nonpartisan commission, the average {OWN} voter should expect a 5 percent income increase and the average {OTHER} voter should expect a 3 percent income increase. Neither party proposed the plan, and it will not be credited to either party.",
        "order": "fixed"
      },
      {
        "id": "own_gain",
        "text": "Under this plan, how much would the income of the average {OWN} voter rise?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "other_gain",
        "text": "And the income of the average {OTHER} voter?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "author",
        "text": "Which party do you think is most likely behind this plan?",
        "options": ["Democrats", "Republicans", "Neither", "Not sure"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "party_commission_5",
    "module": "1B",
    "label": "Party · commission · 5%",
    "n": 400,
    "eligible": "partisan",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "Under a new plan released today by a nonpartisan commission, the average {OWN} voter should expect a 5 percent income increase and the average {OTHER} voter should expect a 5 percent income increase. Neither party proposed the plan, and it will not be credited to either party.",
        "order": "fixed"
      },
      {
        "id": "own_gain",
        "text": "Under this plan, how much would the income of the average {OWN} voter rise?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "other_gain",
        "text": "And the income of the average {OTHER} voter?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "author",
        "text": "Which party do you think is most likely behind this plan?",
        "options": ["Democrats", "Republicans", "Neither", "Not sure"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "party_commission_7",
    "module": "1A",
    "label": "Party · commission · 7%",
    "n": 400,
    "eligible": "partisan",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "Under a new plan released today by a nonpartisan commission, the average {OWN} voter should expect a 5 percent income increase and the average {OTHER} voter should expect a 7 percent income increase. Neither party proposed the plan, and it will not be credited to either party.",
        "order": "fixed"
      },
      {
        "id": "own_gain",
        "text": "Under this plan, how much would the income of the average {OWN} voter rise?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "other_gain",
        "text": "And the income of the average {OTHER} voter?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "author",
        "text": "Which party do you think is most likely behind this plan?",
        "options": ["Democrats", "Republicans", "Neither", "Not sure"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "month_commission_0",
    "module": "1C",
    "label": "Birth month · commission · 0%",
    "n": 300,
    "eligible": "adult",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "Under a new plan released today by a nonpartisan commission, the average income of people born in {OWN_MONTH} should rise 5 percent and the average income of people born in {OTHER_MONTH} should stay the same. Neither party proposed the plan, and it will not be credited to either party.",
        "order": "fixed"
      },
      {
        "id": "own_gain",
        "text": "Under this plan, how much would the income of people born in {OWN_MONTH} rise?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "other_gain",
        "text": "And the income of people born in {OTHER_MONTH}?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "author",
        "text": "Which party do you think is most likely behind this plan?",
        "options": ["Democrats", "Republicans", "Neither", "Not sure"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "month_commission_3",
    "module": "1C",
    "label": "Birth month · commission · 3%",
    "n": 300,
    "eligible": "adult",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "Under a new plan released today by a nonpartisan commission, the average income of people born in {OWN_MONTH} should rise 5 percent and the average income of people born in {OTHER_MONTH} should rise 3 percent. Neither party proposed the plan, and it will not be credited to either party.",
        "order": "fixed"
      },
      {
        "id": "own_gain",
        "text": "Under this plan, how much would the income of people born in {OWN_MONTH} rise?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "other_gain",
        "text": "And the income of people born in {OTHER_MONTH}?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "author",
        "text": "Which party do you think is most likely behind this plan?",
        "options": ["Democrats", "Republicans", "Neither", "Not sure"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "month_commission_5",
    "module": "1C",
    "label": "Birth month · commission · 5%",
    "n": 300,
    "eligible": "adult",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "Under a new plan released today by a nonpartisan commission, the average income of people born in {OWN_MONTH} should rise 5 percent and the average income of people born in {OTHER_MONTH} should rise 5 percent. Neither party proposed the plan, and it will not be credited to either party.",
        "order": "fixed"
      },
      {
        "id": "own_gain",
        "text": "Under this plan, how much would the income of people born in {OWN_MONTH} rise?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "other_gain",
        "text": "And the income of people born in {OTHER_MONTH}?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "author",
        "text": "Which party do you think is most likely behind this plan?",
        "options": ["Democrats", "Republicans", "Neither", "Not sure"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "month_commission_7",
    "module": "1C",
    "label": "Birth month · commission · 7%",
    "n": 300,
    "eligible": "adult",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "Under a new plan released today by a nonpartisan commission, the average income of people born in {OWN_MONTH} should rise 5 percent and the average income of people born in {OTHER_MONTH} should rise 7 percent. Neither party proposed the plan, and it will not be credited to either party.",
        "order": "fixed"
      },
      {
        "id": "own_gain",
        "text": "Under this plan, how much would the income of people born in {OWN_MONTH} rise?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "other_gain",
        "text": "And the income of people born in {OTHER_MONTH}?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "author",
        "text": "Which party do you think is most likely behind this plan?",
        "options": ["Democrats", "Republicans", "Neither", "Not sure"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "white_commission_3",
    "module": "1C",
    "label": "White respondents · commission · 3%",
    "n": 300,
    "eligible": "white",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "Under a new plan released today by a nonpartisan commission, the average {OWN_RACE} family should expect a 5 percent income increase and the average {OTHER_RACE} family should expect a 3 percent income increase. Both families currently earn about the same. Neither party proposed the plan, and it will not be credited to either party.",
        "order": "fixed"
      },
      {
        "id": "own_gain",
        "text": "Under this plan, how much would the income of the average {OWN_RACE} family rise?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "other_gain",
        "text": "And the income of the average {OTHER_RACE} family?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "author",
        "text": "Which party do you think is most likely behind this plan?",
        "options": ["Democrats", "Republicans", "Neither", "Not sure"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "white_commission_7",
    "module": "1C",
    "label": "White respondents · commission · 7%",
    "n": 300,
    "eligible": "white",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "Under a new plan released today by a nonpartisan commission, the average {OWN_RACE} family should expect a 5 percent income increase and the average {OTHER_RACE} family should expect a 7 percent income increase. Both families currently earn about the same. Neither party proposed the plan, and it will not be credited to either party.",
        "order": "fixed"
      },
      {
        "id": "own_gain",
        "text": "Under this plan, how much would the income of the average {OWN_RACE} family rise?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "other_gain",
        "text": "And the income of the average {OTHER_RACE} family?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "author",
        "text": "Which party do you think is most likely behind this plan?",
        "options": ["Democrats", "Republicans", "Neither", "Not sure"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "black_commission_3",
    "module": "1C",
    "label": "Black respondents · commission · 3%",
    "n": 150,
    "eligible": "black",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "Under a new plan released today by a nonpartisan commission, the average {OWN_RACE} family should expect a 5 percent income increase and the average {OTHER_RACE} family should expect a 3 percent income increase. Both families currently earn about the same. Neither party proposed the plan, and it will not be credited to either party.",
        "order": "fixed"
      },
      {
        "id": "own_gain",
        "text": "Under this plan, how much would the income of the average {OWN_RACE} family rise?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "other_gain",
        "text": "And the income of the average {OTHER_RACE} family?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "author",
        "text": "Which party do you think is most likely behind this plan?",
        "options": ["Democrats", "Republicans", "Neither", "Not sure"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "black_commission_7",
    "module": "1C",
    "label": "Black respondents · commission · 7%",
    "n": 150,
    "eligible": "black",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "Under a new plan released today by a nonpartisan commission, the average {OWN_RACE} family should expect a 5 percent income increase and the average {OTHER_RACE} family should expect a 7 percent income increase. Both families currently earn about the same. Neither party proposed the plan, and it will not be credited to either party.",
        "order": "fixed"
      },
      {
        "id": "own_gain",
        "text": "Under this plan, how much would the income of the average {OWN_RACE} family rise?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "other_gain",
        "text": "And the income of the average {OTHER_RACE} family?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "author",
        "text": "Which party do you think is most likely behind this plan?",
        "options": ["Democrats", "Republicans", "Neither", "Not sure"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "veil",
    "module": "2A",
    "label": "Before and after the reveal",
    "n": 600,
    "eligible": "partisan",
    "questions": [
      {
        "id": "before",
        "text": "Which plan do you prefer?",
        "options": ["Plan A", "Plan B"],
        "card": "A nonpartisan commission released two plans today. Neither party proposed either plan or will get credit for it. Under Plan A, average income rises by 5% for Group 1 and 6% for Group 2. Under Plan B, it rises by 4% for Group 1 and 3% for Group 2.",
        "order": "fixed"
      },
      {
        "id": "guess",
        "text": "Which party do you think Group 1 is?",
        "options": ["Democrats", "Republicans", "Not sure"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "after",
        "text": "Knowing this, which plan do you prefer?",
        "options": ["Plan A", "Plan B"],
        "card": "Group 1 consists of {OWN} voters and Group 2 consists of {OTHER} voters. A nonpartisan commission released two plans today. Neither party proposed either plan or will get credit for it. Under Plan A, average income rises by 5% for Group 1 and 6% for Group 2. Under Plan B, it rises by 4% for Group 1 and 3% for Group 2.",
        "order": "fixed"
      },
      {
        "id": "veil_recall",
        "text": "Which plan gave both groups a larger raise?",
        "options": ["Plan A", "Plan B", "Neither", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "start_own_3",
    "module": "2B",
    "label": "Own party starts ahead · 3%",
    "n": 250,
    "eligible": "partisan",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "Today, the average {OWN} voter earns $55,000 a year and the average {OTHER} voter earns $50,000. Under a new plan released today by a nonpartisan commission, the average {OWN} voter should expect a 5 percent income increase and the average {OTHER} voter should expect a 3 percent income increase. Neither party proposed the plan, and it will not be credited to either party.",
        "order": "fixed"
      },
      {
        "id": "own_gain",
        "text": "Under this plan, how much would the income of the average {OWN} voter rise?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "other_gain",
        "text": "And the income of the average {OTHER} voter?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "author",
        "text": "Which party do you think is most likely behind this plan?",
        "options": ["Democrats", "Republicans", "Neither", "Not sure"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "start_recall",
        "text": "Before the plan, which voters earned more on average?",
        "options": ["Democratic voters", "Republican voters", "They earned the same", "Don't know"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "start_own_7",
    "module": "2B",
    "label": "Own party starts ahead · 7%",
    "n": 250,
    "eligible": "partisan",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "Today, the average {OWN} voter earns $55,000 a year and the average {OTHER} voter earns $50,000. Under a new plan released today by a nonpartisan commission, the average {OWN} voter should expect a 5 percent income increase and the average {OTHER} voter should expect a 7 percent income increase. Neither party proposed the plan, and it will not be credited to either party.",
        "order": "fixed"
      },
      {
        "id": "own_gain",
        "text": "Under this plan, how much would the income of the average {OWN} voter rise?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "other_gain",
        "text": "And the income of the average {OTHER} voter?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "author",
        "text": "Which party do you think is most likely behind this plan?",
        "options": ["Democrats", "Republicans", "Neither", "Not sure"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "start_recall",
        "text": "Before the plan, which voters earned more on average?",
        "options": ["Democratic voters", "Republican voters", "They earned the same", "Don't know"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "start_other_3",
    "module": "2B",
    "label": "Other party starts ahead · 3%",
    "n": 250,
    "eligible": "partisan",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "Today, the average {OWN} voter earns $50,000 a year and the average {OTHER} voter earns $55,000. Under a new plan released today by a nonpartisan commission, the average {OWN} voter should expect a 5 percent income increase and the average {OTHER} voter should expect a 3 percent income increase. Neither party proposed the plan, and it will not be credited to either party.",
        "order": "fixed"
      },
      {
        "id": "own_gain",
        "text": "Under this plan, how much would the income of the average {OWN} voter rise?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "other_gain",
        "text": "And the income of the average {OTHER} voter?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "author",
        "text": "Which party do you think is most likely behind this plan?",
        "options": ["Democrats", "Republicans", "Neither", "Not sure"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "start_recall",
        "text": "Before the plan, which voters earned more on average?",
        "options": ["Democratic voters", "Republican voters", "They earned the same", "Don't know"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "start_other_7",
    "module": "2B",
    "label": "Other party starts ahead · 7%",
    "n": 250,
    "eligible": "partisan",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "Today, the average {OWN} voter earns $50,000 a year and the average {OTHER} voter earns $55,000. Under a new plan released today by a nonpartisan commission, the average {OWN} voter should expect a 5 percent income increase and the average {OTHER} voter should expect a 7 percent income increase. Neither party proposed the plan, and it will not be credited to either party.",
        "order": "fixed"
      },
      {
        "id": "own_gain",
        "text": "Under this plan, how much would the income of the average {OWN} voter rise?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "other_gain",
        "text": "And the income of the average {OTHER} voter?",
        "options": ["0%", "3%", "5%", "7%", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "author",
        "text": "Which party do you think is most likely behind this plan?",
        "options": ["Democrats", "Republicans", "Neither", "Not sure"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "start_recall",
        "text": "Before the plan, which voters earned more on average?",
        "options": ["Democratic voters", "Republican voters", "They earned the same", "Don't know"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "income_joint",
    "module": "2C",
    "label": "Income plans together",
    "n": 300,
    "eligible": "partisan",
    "questions": [
      {
        "id": "income_choice",
        "text": "Which plan do you support?",
        "options": ["Plan A — {OWN} voters gain 5%, {OTHER} voters gain 7%", "Plan B — {OWN} voters gain 5%, {OTHER} voters gain 3%"],
        "card": "A nonpartisan commission released two plans today. Neither party proposed either plan or will get credit for it.",
        "order": "reverse_random"
      },
      {
        "id": "income_recall",
        "text": "Which plan gave {OTHER} voters a larger raise?",
        "options": ["Plan A", "Plan B", "Neither", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "highway_joint",
    "module": "2D",
    "label": "Highway plans together",
    "n": 300,
    "eligible": "partisan",
    "questions": [
      {
        "id": "highway_choice",
        "text": "Which plan do you support?",
        "options": ["The Smith Plan sends $11 billion to {OWN_STATE} states and $12 billion to {OTHER_STATE} states.", "The Williams Plan sends $10 billion to {OWN_STATE} states and $9 billion to {OTHER_STATE} states."],
        "card": "The money comes from an existing highway fund. Taxes will stay the same. Money not sent to states cannot be spent on anything else.",
        "order": "reverse_random"
      },
      {
        "id": "fund_recall",
        "text": "Could any money left in the highway fund go toward other programs?",
        "options": ["Yes", "No", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "smith",
    "module": "2D",
    "label": "Smith alone",
    "n": 150,
    "eligible": "partisan",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "The Smith Plan sends $11 billion to {OWN_STATE} states and $12 billion to {OTHER_STATE} states. The money comes from an existing highway fund. Taxes will stay the same. Money not sent to states cannot be spent on anything else.",
        "order": "fixed"
      },
      {
        "id": "fund_recall",
        "text": "Could any money left in the highway fund go toward other programs?",
        "options": ["Yes", "No", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "williams",
    "module": "2D",
    "label": "Williams alone",
    "n": 150,
    "eligible": "partisan",
    "questions": [
      {
        "id": "support",
        "text": "How do you feel about this new plan?",
        "options": ["Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose"],
        "card": "The Williams Plan sends $10 billion to {OWN_STATE} states and $9 billion to {OTHER_STATE} states. The money comes from an existing highway fund. Taxes will stay the same. Money not sent to states cannot be spent on anything else.",
        "order": "fixed"
      },
      {
        "id": "fund_recall",
        "text": "Could any money left in the highway fund go toward other programs?",
        "options": ["Yes", "No", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "income_list",
    "module": "2E",
    "label": "Income tradeoffs",
    "n": 600,
    "eligible": "partisan",
    "questions": [
      {
        "id": "policy_1",
        "text": "Which plan do you prefer?",
        "options": ["Plan A — {OWN} voters gain 5%, {OTHER} voters gain 7%", "Plan B — {OWN} voters gain 5%, {OTHER} voters gain 3%"],
        "card": "A nonpartisan commission released two plans today. Neither party proposed either plan or will get credit for it.",
        "order": "fixed"
      },
      {
        "id": "policy_2",
        "text": "Which plan do you prefer?",
        "options": ["Plan A — {OWN} voters gain 5%, {OTHER} voters gain 7%", "Plan B — {OWN} voters gain 4.5%, {OTHER} voters gain 3%"],
        "card": "A nonpartisan commission released two plans today. Neither party proposed either plan or will get credit for it.",
        "order": "fixed"
      },
      {
        "id": "policy_3",
        "text": "Which plan do you prefer?",
        "options": ["Plan A — {OWN} voters gain 5%, {OTHER} voters gain 7%", "Plan B — {OWN} voters gain 4%, {OTHER} voters gain 3%"],
        "card": "A nonpartisan commission released two plans today. Neither party proposed either plan or will get credit for it.",
        "order": "fixed"
      },
      {
        "id": "policy_4",
        "text": "Which plan do you prefer?",
        "options": ["Plan A — {OWN} voters gain 5%, {OTHER} voters gain 7%", "Plan B — {OWN} voters gain 3.5%, {OTHER} voters gain 3%"],
        "card": "A nonpartisan commission released two plans today. Neither party proposed either plan or will get credit for it.",
        "order": "fixed"
      },
      {
        "id": "policy_5",
        "text": "Which plan do you prefer?",
        "options": ["Plan A — {OWN} voters gain 5%, {OTHER} voters gain 7%", "Plan B — {OWN} voters gain 3%, {OTHER} voters gain 3%"],
        "card": "A nonpartisan commission released two plans today. Neither party proposed either plan or will get credit for it.",
        "order": "fixed"
      },
      {
        "id": "policy_6",
        "text": "Which plan do you prefer?",
        "options": ["Plan A — {OWN} voters gain 5%, {OTHER} voters gain 7%", "Plan B — {OWN} voters gain 2%, {OTHER} voters gain 3%"],
        "card": "A nonpartisan commission released two plans today. Neither party proposed either plan or will get credit for it.",
        "order": "fixed"
      },
      {
        "id": "policy_7",
        "text": "Which plan do you prefer?",
        "options": ["Plan A — {OWN} voters gain 5%, {OTHER} voters gain 7%", "Plan B — {OWN} voters gain 1%, {OTHER} voters gain 3%"],
        "card": "A nonpartisan commission released two plans today. Neither party proposed either plan or will get credit for it.",
        "order": "fixed"
      },
      {
        "id": "income_recall",
        "text": "Which plan gave {OTHER} voters a larger raise?",
        "options": ["Plan A", "Plan B", "Neither", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "credible",
        "text": "How likely is it that these numbers are accurate?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "same_party",
    "module": "3",
    "label": "same party",
    "n": 250,
    "eligible": "partisan_month",
    "questions": [
      {
        "id": "split_1",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $3.00 and your partner gets $3.00", "Reject — you both get $0.00"],
        "card": "Your partner identifies with or leans toward the {OWN} Party. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_2",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $2.50 and your partner gets $3.50", "Reject — you both get $0.00"],
        "card": "Your partner identifies with or leans toward the {OWN} Party. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_3",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $2.00 and your partner gets $4.00", "Reject — you both get $0.00"],
        "card": "Your partner identifies with or leans toward the {OWN} Party. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_4",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $1.50 and your partner gets $4.50", "Reject — you both get $0.00"],
        "card": "Your partner identifies with or leans toward the {OWN} Party. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_5",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $1.00 and your partner gets $5.00", "Reject — you both get $0.00"],
        "card": "Your partner identifies with or leans toward the {OWN} Party. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_6",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $3.50 and your partner gets $2.50", "Reject — you both get $0.00"],
        "card": "Your partner identifies with or leans toward the {OWN} Party. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_7",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $4.00 and your partner gets $2.00", "Reject — you both get $0.00"],
        "card": "Your partner identifies with or leans toward the {OWN} Party. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "bonus_1",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $3.00 and your partner gets $1.80"],
        "card": "Your partner identifies with or leans toward the {OWN} Party. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_2",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $2.70 and your partner gets $1.80"],
        "card": "Your partner identifies with or leans toward the {OWN} Party. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_3",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $2.40 and your partner gets $1.80"],
        "card": "Your partner identifies with or leans toward the {OWN} Party. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_4",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $2.10 and your partner gets $1.80"],
        "card": "Your partner identifies with or leans toward the {OWN} Party. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_5",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $1.80 and your partner gets $1.80"],
        "card": "Your partner identifies with or leans toward the {OWN} Party. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_6",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $1.50 and your partner gets $1.80"],
        "card": "Your partner identifies with or leans toward the {OWN} Party. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "reject_recall",
        "text": "If you rejected a computer offer, what would each of you get from that offer?",
        "options": ["Both get $0", "Only I get $0", "Only my partner gets $0", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "bonus_credible",
        "text": "How likely is it that the selected decision will actually be paid?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "other_party",
    "module": "3",
    "label": "other party",
    "n": 250,
    "eligible": "partisan_month",
    "questions": [
      {
        "id": "split_1",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $3.00 and your partner gets $3.00", "Reject — you both get $0.00"],
        "card": "Your partner identifies with or leans toward the {OTHER} Party. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_2",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $2.50 and your partner gets $3.50", "Reject — you both get $0.00"],
        "card": "Your partner identifies with or leans toward the {OTHER} Party. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_3",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $2.00 and your partner gets $4.00", "Reject — you both get $0.00"],
        "card": "Your partner identifies with or leans toward the {OTHER} Party. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_4",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $1.50 and your partner gets $4.50", "Reject — you both get $0.00"],
        "card": "Your partner identifies with or leans toward the {OTHER} Party. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_5",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $1.00 and your partner gets $5.00", "Reject — you both get $0.00"],
        "card": "Your partner identifies with or leans toward the {OTHER} Party. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_6",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $3.50 and your partner gets $2.50", "Reject — you both get $0.00"],
        "card": "Your partner identifies with or leans toward the {OTHER} Party. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_7",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $4.00 and your partner gets $2.00", "Reject — you both get $0.00"],
        "card": "Your partner identifies with or leans toward the {OTHER} Party. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "bonus_1",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $3.00 and your partner gets $1.80"],
        "card": "Your partner identifies with or leans toward the {OTHER} Party. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_2",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $2.70 and your partner gets $1.80"],
        "card": "Your partner identifies with or leans toward the {OTHER} Party. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_3",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $2.40 and your partner gets $1.80"],
        "card": "Your partner identifies with or leans toward the {OTHER} Party. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_4",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $2.10 and your partner gets $1.80"],
        "card": "Your partner identifies with or leans toward the {OTHER} Party. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_5",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $1.80 and your partner gets $1.80"],
        "card": "Your partner identifies with or leans toward the {OTHER} Party. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_6",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $1.50 and your partner gets $1.80"],
        "card": "Your partner identifies with or leans toward the {OTHER} Party. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "reject_recall",
        "text": "If you rejected a computer offer, what would each of you get from that offer?",
        "options": ["Both get $0", "Only I get $0", "Only my partner gets $0", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "bonus_credible",
        "text": "How likely is it that the selected decision will actually be paid?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "same_month",
    "module": "3",
    "label": "same month",
    "n": 250,
    "eligible": "partisan_month",
    "questions": [
      {
        "id": "split_1",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $3.00 and your partner gets $3.00", "Reject — you both get $0.00"],
        "card": "Your partner was born in one of the {OWN_MONTH}. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_2",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $2.50 and your partner gets $3.50", "Reject — you both get $0.00"],
        "card": "Your partner was born in one of the {OWN_MONTH}. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_3",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $2.00 and your partner gets $4.00", "Reject — you both get $0.00"],
        "card": "Your partner was born in one of the {OWN_MONTH}. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_4",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $1.50 and your partner gets $4.50", "Reject — you both get $0.00"],
        "card": "Your partner was born in one of the {OWN_MONTH}. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_5",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $1.00 and your partner gets $5.00", "Reject — you both get $0.00"],
        "card": "Your partner was born in one of the {OWN_MONTH}. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_6",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $3.50 and your partner gets $2.50", "Reject — you both get $0.00"],
        "card": "Your partner was born in one of the {OWN_MONTH}. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_7",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $4.00 and your partner gets $2.00", "Reject — you both get $0.00"],
        "card": "Your partner was born in one of the {OWN_MONTH}. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "bonus_1",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $3.00 and your partner gets $1.80"],
        "card": "Your partner was born in one of the {OWN_MONTH}. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_2",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $2.70 and your partner gets $1.80"],
        "card": "Your partner was born in one of the {OWN_MONTH}. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_3",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $2.40 and your partner gets $1.80"],
        "card": "Your partner was born in one of the {OWN_MONTH}. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_4",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $2.10 and your partner gets $1.80"],
        "card": "Your partner was born in one of the {OWN_MONTH}. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_5",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $1.80 and your partner gets $1.80"],
        "card": "Your partner was born in one of the {OWN_MONTH}. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_6",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $1.50 and your partner gets $1.80"],
        "card": "Your partner was born in one of the {OWN_MONTH}. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "reject_recall",
        "text": "If you rejected a computer offer, what would each of you get from that offer?",
        "options": ["Both get $0", "Only I get $0", "Only my partner gets $0", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "bonus_credible",
        "text": "How likely is it that the selected decision will actually be paid?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      }
    ]
  },
  {
    "id": "other_month",
    "module": "3",
    "label": "other month",
    "n": 250,
    "eligible": "partisan_month",
    "questions": [
      {
        "id": "split_1",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $3.00 and your partner gets $3.00", "Reject — you both get $0.00"],
        "card": "Your partner was born in one of the {OTHER_MONTH}. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_2",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $2.50 and your partner gets $3.50", "Reject — you both get $0.00"],
        "card": "Your partner was born in one of the {OTHER_MONTH}. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_3",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $2.00 and your partner gets $4.00", "Reject — you both get $0.00"],
        "card": "Your partner was born in one of the {OTHER_MONTH}. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_4",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $1.50 and your partner gets $4.50", "Reject — you both get $0.00"],
        "card": "Your partner was born in one of the {OTHER_MONTH}. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_5",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $1.00 and your partner gets $5.00", "Reject — you both get $0.00"],
        "card": "Your partner was born in one of the {OTHER_MONTH}. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_6",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $3.50 and your partner gets $2.50", "Reject — you both get $0.00"],
        "card": "Your partner was born in one of the {OTHER_MONTH}. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "split_7",
        "text": "Do you accept this split?",
        "options": ["Accept — you get $4.00 and your partner gets $2.00", "Reject — you both get $0.00"],
        "card": "Your partner was born in one of the {OTHER_MONTH}. A computer proposed this split of $6. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "shuffle_rows"
      },
      {
        "id": "bonus_1",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $3.00 and your partner gets $1.80"],
        "card": "Your partner was born in one of the {OTHER_MONTH}. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_2",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $2.70 and your partner gets $1.80"],
        "card": "Your partner was born in one of the {OTHER_MONTH}. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_3",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $2.40 and your partner gets $1.80"],
        "card": "Your partner was born in one of the {OTHER_MONTH}. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_4",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $2.10 and your partner gets $1.80"],
        "card": "Your partner was born in one of the {OTHER_MONTH}. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_5",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $1.80 and your partner gets $1.80"],
        "card": "Your partner was born in one of the {OTHER_MONTH}. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "bonus_6",
        "text": "Which split do you prefer?",
        "options": ["Option A — you get $3.00 and your partner gets $4.20", "Option B — you get $1.50 and your partner gets $1.80"],
        "card": "Your partner was born in one of the {OTHER_MONTH}. You have the same partner as before. A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance. You are also the partner in another participant's decision and may earn a separate bonus from it. Your base pay stays the same.",
        "order": "fixed"
      },
      {
        "id": "reject_recall",
        "text": "If you rejected a computer offer, what would each of you get from that offer?",
        "options": ["Both get $0", "Only I get $0", "Only my partner gets $0", "Don't know"],
        "card": "",
        "order": "fixed"
      },
      {
        "id": "bonus_credible",
        "text": "How likely is it that the selected decision will actually be paid?",
        "options": ["Very likely", "Somewhat likely", "Not very likely", "Not at all likely"],
        "card": "",
        "order": "fixed"
      }
    ]
  }
];
