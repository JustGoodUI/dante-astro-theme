export type ImageInput = {
    src: ImageMetadata | string;
    alt?: string;
    caption?: string;
};

export type Link = {
    text: string;
    href: string;
};

export type Hero = {
    title?: string;
    text?: string;
    image?: ImageInput;
    actions?: Link[];
};

export type SubscribeForm = {
    action: string;
    emailFieldName?: string;
    hiddenFields?: { name: string; value: string }[];
    honeypotFieldName?: string;
};

export type ContactFormConfig = {
    action: string;
    /** Set to true for Netlify Forms: adds data-netlify and a form-name hidden field. */
    netlify?: boolean;
    nameFieldName?: string;
    emailFieldName?: string;
    messageFieldName?: string;
    hiddenFields?: { name: string; value: string }[];
    honeypotFieldName?: string;
    submitLabel?: string;
};

export type ContactForm = {
    enabled?: boolean;
    title?: string;
    text?: string;
    form?: ContactFormConfig;
};

export type Subscribe = {
    enabled?: boolean;
    title?: string;
    text?: string;
    form?: SubscribeForm;
};

export type SiteConfig = {
    website: string;
    avatar?: ImageInput;
    title: string;
    subtitle?: string;
    description: string;
    image?: ImageInput;
    headerNavLinks?: Link[];
    footerNavLinks?: Link[];
    socialLinks?: Link[];
    hero?: Hero;
    subscribe?: Subscribe;
    contactForm?: ContactForm;
    postsPerPage?: number;
    projectsPerPage?: number;
};
