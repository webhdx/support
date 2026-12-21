---

# DO NOT EDIT!
# Automatically generated via doxygen2docusaurus by Doxygen.

title: picoboot_settings_t
slug: /gc/picoboot-v2/libpicoboot/api/picoboot-settings-t
custom_edit_url: null
toc_max_heading_level: 4
keywords:
  - doxygen
  - reference
  - struct

---

<div className="doxyPage">

# `picoboot_settings_t` Struct

<p>PicoBoot's settings. <a href="#details">More...</a></p>

## Declaration

<div className="doxyDeclaration">
struct picoboot_settings_t &#123; ... }
</div>

## Included Headers

<div className="doxyIncludesList">
&#35;include &lt;picoboot/settings.h&gt;
</div>

## Public Member Attributes Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">u32</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a3f26f758c97a6d80fac9588e0ec17dec">disabled_devices</a></td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/wifi#gae4aaccfa4515e24aa78507cdbf3c7d56">picoboot_wifi_auth_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ad039742b051bbe9cdc68d7cf9773aade">wifi_auth</a></td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">char</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a707a48e16a00ec477a03098610f2540d">wifi_ssid</a>[33]</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">char</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a7698283e695d9fc913c65229f2e27057">wifi_password</a>[65]</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

</table>

## Description \{#details}

<p>PicoBoot's settings.</p>

<p>Definition at line 44 of file settings.h.</p>


<div className="doxySectionDef">

## Public Member Attributes

### disabled\_devices \{#a3f26f758c97a6d80fac9588e0ec17dec}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u32 picoboot_settings_t::disabled_devices</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>PICOBOOT_DEVICE_* bits: not started at power-up</p>


<p>Definition at line 45 of file settings.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a3f26f758c97a6d80fac9588e0ec17dec">45</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u32 <a href="#a3f26f758c97a6d80fac9588e0ec17dec">disabled_devices</a>;           </span></span></div>

</div>

</div>
</div>

### wifi\_auth \{#ad039742b051bbe9cdc68d7cf9773aade}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_wifi_auth_t picoboot_settings_t::wifi_auth</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>The WiFi network's security</p>


<p>Definition at line 46 of file settings.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ad039742b051bbe9cdc68d7cf9773aade">46</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="/gc/picoboot-v2/libpicoboot/api/wifi#gae4aaccfa4515e24aa78507cdbf3c7d56">picoboot_wifi_auth_t</a> <a href="#ad039742b051bbe9cdc68d7cf9773aade">wifi_auth</a>; </span></span></div>

</div>

</div>
</div>

### wifi\_password \{#a7698283e695d9fc913c65229f2e27057}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">char picoboot_settings_t::wifi_password[65]</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Its password, NUL-terminated</p>


<p>Definition at line 48 of file settings.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a7698283e695d9fc913c65229f2e27057">48</a></span><span className="doxyLineContent"><span className="doxyHighlight">    </span><span className="doxyHighlightKeywordType">char</span><span className="doxyHighlight"> <a href="#a7698283e695d9fc913c65229f2e27057">wifi_password</a>[65];         </span></span></div>

</div>

</div>
</div>

### wifi\_ssid \{#a707a48e16a00ec477a03098610f2540d}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">char picoboot_settings_t::wifi_ssid[33]</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>The WiFi network, NUL-terminated; empty = none</p>


<p>Definition at line 47 of file settings.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a707a48e16a00ec477a03098610f2540d">47</a></span><span className="doxyLineContent"><span className="doxyHighlight">    </span><span className="doxyHighlightKeywordType">char</span><span className="doxyHighlight"> <a href="#a707a48e16a00ec477a03098610f2540d">wifi_ssid</a>[33];             </span></span></div>

</div>

</div>
</div>

</div>

<hr/>

The documentation for this struct was generated from the following file:

<ul>
<li>settings.h</li>
</ul>

<hr/>

<p className="doxyGeneratedBy">Generated via <a href="https://xpack.github.io/doxygen2docusaurus">doxygen2docusaurus</a> 2.2.8 by <a href="https://www.doxygen.nl">Doxygen</a> 1.18.0.</p>

</div>
