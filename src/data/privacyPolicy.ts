/**
 * Verbatim privacy policies published on the original AIM website.
 * Do not paraphrase or invent legal text.
 *
 * Sources:
 * - https://aim.management/privacy/
 * - https://aim.management/privacy-policy/
 */

export type PrivacyParagraph = {
  text: string
  lead?: string
}

export type PrivacySection = {
  title: string
  paragraphs: PrivacyParagraph[]
}

export type PrivacyDocument = {
  id: string
  title: string
  sourceUrl: string
  sections: PrivacySection[]
}

export const mainPrivacyPolicy: PrivacyDocument = {
  id: 'main-privacy-policy',
  title: 'Aberdeen Investment Management Privacy Policy',
  sourceUrl: 'https://aim.management/privacy/',
  sections: [
    {
      title: 'Aberdeen Investment Management Privacy Policy',
      paragraphs: [
        {
          text: 'Aberdeen Investment Management (the “Company”) is committed to protecting the privacy of its users. This Privacy Policy (“Privacy Policy”) is designed to help you understand what information we gather, how we use it, what we do to protect it, and to assist you in making informed decisions when using our Site. We own and operate https://aim.management (the “Site”). This page informs you of our policies regarding the collection, use and disclosure of Personal and Non-Personal Information we receive from users of the Site.',
        },
        {
          text: 'We use this information only for providing and improving the Site. By using the Site, you agree to the collection and use of information in accordance with this policy.',
        },
        {
          text: 'By accessing our website, you accept our Privacy Policy, and you consent to our collection, storage, use and disclosure of your personal information as described in this Privacy Policy. Each time you visit our website, and any time you voluntarily provide us with information, you agree that you are consenting to our collection, use and disclosure of the information that you provide, and you are consenting to receive emails or otherwise be contacted, as described in this Privacy Policy. Whether or not you register or create any kind of account with us, this Privacy Policy applies to all users of the website.',
        },
      ],
    },
    {
      title: 'Information Collection And Use',
      paragraphs: [
        {
          text: 'While using our Site, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you. Personally identifiable information may include, but is not limited to your name and/or email address (“Personal Information”).',
        },
        {
          text: 'Like many site operators, we collect information that your browser sends whenever you visit our Site (“Log Data”). This Log Data may include information such as your computer’s Internet Protocol (“IP”) address, browser type, browser version, the pages of our Site that you visit, the time and date of your visit, the time spent on those pages and other statistics.',
        },
        {
          text: 'We use this information for, among other things, to provide general statistics regarding use of the website and for other business purposes. We track this information using cookies, or small text files that include an anonymous unique identifier. Cookies are sent to a user’s browser from our servers and are stored on the user’s computer hard drive. Sending a cookie to a user’s browser enables us to collect Non-Personal Information about that user and keep a record of the user’s preferences when utilizing our services, both on an individual and aggregate basis. Cookies can be removed by following your Internet browser help file directions. If you choose to disable cookies, some areas of the Site may not work properly.',
        },
      ],
    },
    {
      title: 'Children Under the Age of 13',
      paragraphs: [
        {
          text: 'Our Site is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13, and ask that users under the age of 13 do not provide any information on this Site.',
        },
      ],
    },
    {
      title: 'Communications',
      paragraphs: [
        {
          text: 'We may use your Personal Information to contact you with newsletters, marketing or promotional materials and other information.',
        },
        {
          text: 'We do not sell, trade, rent or otherwise share your Personal Information with third parties without your consent. We may share your Personal Information with vendors and other third-party providers who are performing services for the Company. In general, the vendors and third-party providers used by us will only collect, use and disclose your information to the extent necessary to allow them to perform the services they provide for the Company.',
        },
        {
          text: 'We use Non-Personal Information to help us improve the Site and customize the user experience. We also aggregate Non-Personal Information in order to track trends and analyze use patterns of usage. This Privacy Policy does not limit in any way our use or disclosure of Non-Personal Information and we reserve the right to use and disclose such Non-Personal Information to our partners, advertisers and other third parties at our sole discretion.',
        },
      ],
    },
    {
      title: 'Security',
      paragraphs: [
        {
          text: 'The security of your Personal Information is important to us, but remember that no method of transmission over the Internet, or method of electronic storage, is 100% secure. While we strive to use commercially acceptable means to protect your Personal Information, we cannot guarantee its absolute security.',
        },
      ],
    },
    {
      title: 'Changes To This Privacy Policy',
      paragraphs: [
        {
          text: 'This Privacy Policy is effective as of January, 2020 and will remain in effect except with respect to any changes in its provisions in the future, which will be in effect immediately after being posted on this page. We reserve the right to update or change our Privacy Policy at any time and you should check this Privacy Policy periodically. Your continued use of the Service after we post any modifications to the Privacy Policy on this page will constitute your acknowledgment of the modifications and your consent to abide and be bound by the modified Privacy Policy.',
        },
        {
          text: 'If we make any material changes to this Privacy Policy, we will notify you either through the email address you have provided us, or by placing a prominent notice on our website.',
        },
      ],
    },
    {
      title: 'Contact Us',
      paragraphs: [
        {
          text: 'If you have any questions regarding this Privacy Policy or the practices of this Site, or wish to withdraw your consent for the continued collection, use or disclosure of your Personal Information, please contact us by sending an email to info@aim.management.',
        },
      ],
    },
  ],
}

export const messagingPrivacyPolicy: PrivacyDocument = {
  id: 'messaging-privacy-policy',
  title: 'Messaging Privacy Policy',
  sourceUrl: 'https://aim.management/privacy-policy/',
  sections: [
    {
      title: 'Messaging Privacy Policy',
      paragraphs: [
        {
          text: 'This Messaging Privacy Policy explains how Aberdeen Investment Management collects and uses information about you in relation to its text message program (the “Messaging Service”). We use SimpleVoIP to provide the Messaging Service to you. For the purposes of the Messaging Service, SimpleVoIP acts as our service provider and data processor of your information.',
        },
      ],
    },
    {
      title: 'Collection of Information',
      paragraphs: [
        {
          text: 'We collect various information on our behalf from and about you, including information you directly provide when you use the Messaging Service. For example, we collect the phone number you provided when signing up for the Messaging Service. When you send messages via the Messaging Service, we will also collect your messaging history and any information included in those messages.',
        },
      ],
    },
    {
      title: 'Use of Information',
      paragraphs: [
        {
          text: 'We use your information to deliver, analyze, maintain and support the Messaging Service. We may also use your information to enhance the Messaging Service features and customize and personalize your experiences on the Messaging Service.',
        },
      ],
    },
    {
      title: 'Sharing of Information',
      paragraphs: [
        {
          text: 'We may share, transfer, or disclose your information, if you consent to us doing so, as well as in the following circumstances:',
        },
        {
          lead: 'Service Providers.',
          text: 'We may share your information with third parties to help us provide the Messaging Service to you.',
        },
        {
          lead: 'Legal Requirement and Protection of SimpleVoIP and Others.',
          text: 'We may disclose your information as we believe such disclosure is necessary or appropriate to: (i) comply with applicable law and legal processes; (ii) respond to requests from public and government authorities, including public and government authorities outside your country of residence; (iii) enforce a contract with us; (iv) protect our rights, privacy, safety, or property, and/or that of our affiliates, you or others; and (v) allow us to pursue available remedies or limit the damages that we may sustain.',
        },
      ],
    },
    {
      title: 'Protection of Information',
      paragraphs: [
        {
          text: 'We take a variety of physical, technical, administrative, and organizational security measures based on the sensitivity of the information we collect to protect your information against accidental or unlawful destruction or accidental loss, alteration, unauthorized disclosure or access. Unfortunately, no online activity can be guaranteed to be 100% secure. While we strive to protect your information against unauthorized use or disclosure, we cannot ensure or warrant the security of any information you provide. We do not accept liability for unintentional disclosure.',
        },
      ],
    },
    {
      title: 'Retention of Information',
      paragraphs: [
        {
          text: 'We retain your information for as long as you participate in the Messaging Service or as needed to comply with applicable legal obligations. We will also retain and use your information as necessary to resolve disputes, protect us and our customers, and enforce our agreements.',
        },
      ],
    },
    {
      title: 'Choices and Controls',
      paragraphs: [
        {
          text: 'Consent to receive automated text messages is not a condition of any purchase. You can opt-out of receiving further commercial text messages via the Messaging Service by responding to any of our text messages with any of the following replies: STOP, or OPTOUT. For additional opt-out information, please review our Terms.',
        },
      ],
    },
    {
      title: 'Customer Care',
      paragraphs: [
        {
          text: 'If you are experiencing any problems with the Messaging Service, please email riley@aim.management',
        },
        {
          text: 'By signing up to receive text messages from us, you also agree to our main Privacy Policy.',
        },
      ],
    },
  ],
}
