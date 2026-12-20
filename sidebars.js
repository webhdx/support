/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */

// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */

const sidebars = {
  MainSidebar: [
    {
      type: 'category',
      label: 'GameCube',
      link: {type: 'doc', id: 'gc/index'},
      items: [
        {
          type: 'category',
          label: 'PicoBoot v2',
          link: {type: 'doc', id: 'gc/picoboot-v2/index'},
          items: [
            'gc/picoboot-v2/whats-new',
            'gc/picoboot-v2/comparison',
            'gc/picoboot-v2/choosing-a-board',
            'gc/picoboot-v2/installation-guide',
            'gc/picoboot-v2/update-picoboot',
            {
              type: 'category',
              label: 'Using PicoBoot',
              collapsed: false,
              items: ['gc/picoboot-v2/boot-menu', 'gc/picoboot-v2/configuration'],
            },
            {
              type: 'category',
              label: 'Advanced',
              items: [
                'gc/picoboot-v2/advanced/rtc-dol-replacement',
                {
                  type: 'category',
                  label: 'Peripherals',
                  link: {type: 'doc', id: 'gc/picoboot-v2/advanced/peripherals'},
                  items: [
                    {
                      type: 'category',
                      label: 'RTC-DOL peripherals',
                      customProps: {href: '/gc/picoboot-v2/advanced/peripherals#rtc-dol-peripherals'},
                      items: [
                        {type: 'link', label: 'ROM shadowing', href: '/gc/picoboot-v2/advanced/peripherals#rom-shadowing'},
                        {type: 'link', label: 'ROM', href: '/gc/picoboot-v2/advanced/peripherals#rom'},
                        {type: 'link', label: 'SRAM', href: '/gc/picoboot-v2/advanced/peripherals#sram'},
                        {type: 'link', label: 'RTC', href: '/gc/picoboot-v2/advanced/peripherals#rtc'},
                        {type: 'link', label: 'UART', href: '/gc/picoboot-v2/advanced/peripherals#uart'},
                      ],
                    },
                    {
                      type: 'category',
                      label: 'PicoBoot peripherals',
                      customProps: {href: '/gc/picoboot-v2/advanced/peripherals#picoboot-peripherals'},
                      items: [
                        {type: 'link', label: 'Info', href: '/gc/picoboot-v2/advanced/peripherals#info'},
                        {type: 'link', label: 'Settings', href: '/gc/picoboot-v2/advanced/peripherals#settings'},
                        {type: 'link', label: 'Legacy config', href: '/gc/picoboot-v2/advanced/peripherals#legacy-config'},
                        {type: 'link', label: 'GameID', href: '/gc/picoboot-v2/advanced/peripherals#gameid'},
                        {type: 'link', label: 'Flash', href: '/gc/picoboot-v2/advanced/peripherals#flash'},
                        {type: 'link', label: 'I2C', href: '/gc/picoboot-v2/advanced/peripherals#i2c'},
                        {type: 'link', label: 'Wi-Fi', href: '/gc/picoboot-v2/advanced/peripherals#wifi'},
                      ],
                    },
                  ],
                },
                'gc/picoboot-v2/advanced/usb',
              ],
            },
            'gc/picoboot-v2/troubleshooting',
            'gc/picoboot-v2/faq',
          ]
        },
        {
          type: 'category',
          label: 'ETH2GC',
          link: {type: 'doc', id: 'gc/eth2gc/index'},
          items: [
            {
              type: 'doc',
              id: 'gc/eth2gc/faq',
            },
            {
              type: 'category',
              label: 'Sidecar',
              collapsible: false,
              collapsed: false,
              items: [
                {
                  type: 'doc',
                  id: 'gc/eth2gc/sidecar/diy-assembly-guide',
                  label: 'DIY Assembly Guide',
                  customProps: {
                    badge: { text: 'Archive', style: 'secondary', uppercase: true }
                  },
                },
              ],
            },
            {
              type: 'category',
              label: 'Lite',
              collapsible: false,
              collapsed: false,
              items: [
                {
                  type: 'doc',
                  id: 'gc/eth2gc/lite/diy-assembly-guide',
                  label: 'DIY Assembly Guide',
                  customProps: {
                    badge: { text: 'Archive', style: 'secondary', uppercase: true }
                  },
                },
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'PicoBoot v1',
          className: 'sidebar-category--archive',
          collapsed: true,
          link: {type: 'doc', id: 'gc/picoboot/index'},
          items: [
            'gc/picoboot/installation-guide',
            'gc/picoboot/update-picoboot',
            'gc/picoboot/troubleshooting',
            'gc/picoboot/compiling-firmware',
            'gc/picoboot/faq',
          ]
        },
        {
          type: 'category',
          label: 'Other mods',
          link: {type: 'doc', id: 'gc/other-mods/index'},
          items: [
            'gc/other-mods/power-mods',
            'gc/other-mods/network-adapters',
          ]
        },
      ],
    },
  ],
};
export default sidebars;
