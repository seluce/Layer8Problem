// Who sends a mail, as the stage sees it.
//
//   cast:   someone on the stage; they press send and react to the answer
//   device: a machine on the floor that blinks instead
//   all:    a distribution list; every screen on the floor lights up
//   self:   Müller writing to himself; nobody reacts
//
// MAILS overrides by mail id and is asked first, SENDERS answers by the game's
// `senderId`. Anything listed in neither only drops an envelope on Müller's
// screen. That is the safe default: a wrong entry sends the wrong colleague to
// the keyboard, a missing one only leaves the reaction out. Entries are added
// as the mails are read, never from the look of an id: "kitchen" is a crowd
// writing as the kitchen, about the coffee machine once and the fridge twice,
// and "ceo_impostor" signs as Dr. Wlchtig.
export const MAILS = {
  mail_coffee_1: { device: 'coffee' },
  mail_fridge_1: { device: 'fridge' },
  mail_fridge_2: { device: 'fridge' }
};

export const SENDERS = {
  boss: { cast: 'wichtig' },
  chantal_marketing: { cast: 'chantal' },
  chantal_private: { cast: 'chantal' },
  kevin_apprentice: { cast: 'kevin' },
  kevin_private: { cast: 'kevin' },
  egon_caretaker: { cast: 'egon' },
  elster_accounts: { cast: 'elster' },
  markus_head_of_sales: { cast: 'markus' },
  gabi_reception: { cast: 'gabi' },
  system_alert: { device: 'rack' },
  your_own_thoughts: { self: true },
  all_staff_list: { all: true },
  all_employees: { all: true },
  all_colleagues: { all: true },
  distribution_all: { all: true },
  distribution_all_cat: { all: true }
};

export function mailSource(mailId, senderId) { return MAILS[mailId] || SENDERS[senderId] || {}; }
