export interface WishCard {
  id: string;
  title: string;
  blessing: string;
  icon: 'sparkles' | 'sun' | 'heart' | 'compass' | 'feather' | 'star';
  tag: string;
}

export interface BirthdayConfig {
  recipientFullName: string;
  recipientNickname: string;
  creatorName: string;
  openingSubtitle: string;
  heroHeadline: string;
  heroMessage: string;
  cakeInscription: string;
  letter: {
    greeting: string;
    body: string[];
    closing: string;
    signOff: string;
  };
  wishes: WishCard[];
}
