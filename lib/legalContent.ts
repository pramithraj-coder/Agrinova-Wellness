export type LegalPage = {
  slug: string;
  title: string;
  content: string[];
};

export const legalPages: LegalPage[] = [
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    content: [
      'Agrinova Wellness respects your privacy and is committed to protecting your personal information. We collect data necessary for account management, order processing and communication with distributors.',
      'We do not sell or lease your personal data to third parties. Data is processed in compliance with applicable Indian privacy regulations.',
      'You may request access, correction or deletion of your personal information by contacting our support team.'
    ]
  },
  {
    slug: 'terms-conditions',
    title: 'Terms & Conditions',
    content: [
      'These terms govern the use of Agrinova Wellness website and distributor portal. By accessing our platform, you agree to use the services ethically and in compliance with applicable laws.',
      'Distributors are responsible for accurate KYC details, adherence to sales policies and professional conduct while representing the brand.',
      'Agrinova Wellness reserves the right to update terms, suspend accounts, and manage product availability as required.'
    ]
  },
  {
    slug: 'disclaimer',
    title: 'Disclaimer',
    content: [
      'Information provided on this website is for educational and corporate purposes only. Product benefits and income examples are illustrative and do not guarantee results.',
      'Distributor earnings depend on individual effort, market conditions and customer demand. Always refer to official product labels and consult professionals when needed.',
      'Agrinova Wellness is not liable for indirect losses arising from product usage or business decisions.'
    ]
  },
  {
    slug: 'refund-policy',
    title: 'Refund Policy',
    content: [
      'Refunds are available for eligible products returned in original condition within the specified timeframe. Requests must be submitted through our support channels with order details.',
      'Digital products, downloads and consumed goods are not eligible for refunds unless damaged or defective.',
      'Agrinova Wellness will review refund requests and provide resolution within 7 business days.'
    ]
  },
  {
    slug: 'terms-of-use',
    title: 'Terms of Use',
    content: [
      'Use of our website is subject to these terms of use. You agree not to misuse the service, post harmful content, or infringe on intellectual property rights.',
      'Access may be restricted for users who violate policies or upload unauthorized material. We maintain standard security practices to protect platform integrity.',
      'All users must comply with distributor policies, privacy terms, and applicable regulations while using our products and services.'
    ]
  },
  {
    slug: 'website-disclaimer',
    title: 'Website Disclaimer',
    content: [
      'The content published on this website is intended to provide general information about our direct selling business and wellness products.',
      'While we strive for accuracy, we do not guarantee that the information is complete, current, or suitable for your specific needs.',
      'Users should verify details independently and consult authorized Agrinova representatives before making business or purchase decisions.'
    ]
  }
];
