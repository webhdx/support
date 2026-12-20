import React from 'react';
import {useLocation} from '@docusaurus/router';
import Category from '@theme-original/DocSidebarItem/Category';

export default function DocSidebarItemCategory({item, activePath, ...props}) {
  const {hash} = useLocation();
  const href = item.customProps?.href;

  return (
    <Category
      {...props}
      item={href ? {...item, href} : item}
      activePath={href ? activePath + hash : activePath}
    />
  );
}
