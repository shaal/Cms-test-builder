import { registerComponents } from '@builder.io/sdk/vue';

// Register Hero Component
registerComponents([
  {
    component: 'hero-component',
    name: 'Hero',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Welcome to Our Site',
        required: true,
      },
      {
        name: 'subtitle',
        type: 'string',
        defaultValue: 'Build amazing experiences with Astro and Builder.io',
      },
      {
        name: 'buttonText',
        type: 'string',
        defaultValue: 'Get Started',
      },
      {
        name: 'buttonLink',
        type: 'string',
        defaultValue: '#',
      },
      {
        name: 'backgroundImage',
        type: 'file',
        allowedFileTypes: ['jpeg', 'jpg', 'png', 'svg', 'webp'],
        helperText: 'Optional background image for the hero section',
      },
    ],
  },
  {
    component: 'video-player',
    name: 'Video Player',
    inputs: [
      {
        name: 'videoUrl',
        type: 'file',
        allowedFileTypes: ['mp4', 'webm', 'ogg'],
        required: true,
        helperText: 'The video file to play',
      },
      {
        name: 'posterUrl',
        type: 'file',
        allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp'],
        helperText: 'Thumbnail image shown before video plays',
      },
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Video',
      },
      {
        name: 'autoplay',
        type: 'boolean',
        defaultValue: false,
      },
      {
        name: 'controls',
        type: 'boolean',
        defaultValue: true,
      },
      {
        name: 'loop',
        type: 'boolean',
        defaultValue: false,
      },
      {
        name: 'muted',
        type: 'boolean',
        defaultValue: false,
      },
    ],
  },
  {
    component: 'header-component',
    name: 'Header',
    inputs: [
      {
        name: 'siteName',
        type: 'string',
        defaultValue: 'My Site',
        required: true,
      },
      {
        name: 'logo',
        type: 'file',
        allowedFileTypes: ['jpeg', 'jpg', 'png', 'svg', 'webp'],
        helperText: 'Optional logo image',
      },
      {
        name: 'navLinks',
        type: 'list',
        defaultValue: [
          { text: 'Home', url: '/' },
          { text: 'Page 2', url: '/page2' },
        ],
        subFields: [
          {
            name: 'text',
            type: 'string',
            required: true,
          },
          {
            name: 'url',
            type: 'string',
            required: true,
          },
        ],
      },
    ],
  },
  {
    component: 'footer-component',
    name: 'Footer',
    inputs: [
      {
        name: 'companyName',
        type: 'string',
        defaultValue: 'My Company',
        required: true,
      },
      {
        name: 'copyrightText',
        type: 'string',
        defaultValue: '© 2024 All rights reserved',
      },
      {
        name: 'links',
        type: 'list',
        defaultValue: [
          { text: 'Privacy Policy', url: '/privacy' },
          { text: 'Terms of Service', url: '/terms' },
          { text: 'Contact', url: '/contact' },
        ],
        subFields: [
          {
            name: 'text',
            type: 'string',
            required: true,
          },
          {
            name: 'url',
            type: 'string',
            required: true,
          },
        ],
      },
      {
        name: 'socialLinks',
        type: 'list',
        defaultValue: [],
        subFields: [
          {
            name: 'platform',
            type: 'string',
            enum: ['twitter', 'facebook', 'instagram', 'linkedin', 'github', 'youtube'],
            required: true,
          },
          {
            name: 'url',
            type: 'string',
            required: true,
          },
        ],
      },
    ],
  },
]);
