---

# DO NOT EDIT!
# Automatically generated via doxygen2docusaurus by Doxygen.

title: picoboot_wifi_info_t
slug: /gc/picoboot-v2/libpicoboot/api/picoboot-wifi-info-t
custom_edit_url: null
toc_max_heading_level: 4
keywords:
  - doxygen
  - reference
  - struct

---

<div className="doxyPage">

# `picoboot_wifi_info_t` Struct

<p>What <a href="/gc/picoboot-v2/libpicoboot/api/wifi#ga419a8eb9df0500375feb880449fac142">picoboot_wifi_init()</a> reports. <a href="#details">More...</a></p>

## Declaration

<div className="doxyDeclaration">
struct picoboot_wifi_info_t &#123; ... }
</div>

## Included Headers

<div className="doxyIncludesList">
&#35;include &lt;picoboot/wifi.h&gt;
</div>

## Public Member Attributes Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/wifi#gad4c7285e977ce706903708dc0b232182">picoboot_wifi_state_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a8e38f39bc76c98789ee3e5c3ff500783">state</a></td>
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
<td className="doxyMemberIndexItemType" align="left" vAlign="top">u8</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a732be9f391c2ee5e27cda23b9d76354c">mac</a>[6]</td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a0685ea2a1de1b6b73f7f03f7ac32f254">firmware</a>[17]</td>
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

<p>What <a href="/gc/picoboot-v2/libpicoboot/api/wifi#ga419a8eb9df0500375feb880449fac142">picoboot_wifi_init()</a> reports.</p>

<p>Definition at line 76 of file wifi.h.</p>


<div className="doxySectionDef">

## Public Member Attributes

### firmware \{#a0685ea2a1de1b6b73f7f03f7ac32f254}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">char picoboot_wifi_info_t::firmware[17]</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>PicoBoot's firmware version string, NUL-terminated</p>


<p>Definition at line 79 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a0685ea2a1de1b6b73f7f03f7ac32f254">79</a></span><span className="doxyLineContent"><span className="doxyHighlight">    </span><span className="doxyHighlightKeywordType">char</span><span className="doxyHighlight"> <a href="#a0685ea2a1de1b6b73f7f03f7ac32f254">firmware</a>[17];           </span></span></div>

</div>

</div>
</div>

### mac \{#a732be9f391c2ee5e27cda23b9d76354c}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u8 picoboot_wifi_info_t::mac[6]</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>The Pico's WiFi MAC address</p>


<p>Definition at line 78 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a732be9f391c2ee5e27cda23b9d76354c">78</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u8 <a href="#a732be9f391c2ee5e27cda23b9d76354c">mac</a>[6];                   </span></span></div>

</div>

</div>
</div>

### state \{#a8e38f39bc76c98789ee3e5c3ff500783}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_wifi_state_t picoboot_wifi_info_t::state</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>The WiFi chip's state</p>


<p>Definition at line 77 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a8e38f39bc76c98789ee3e5c3ff500783">77</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="/gc/picoboot-v2/libpicoboot/api/wifi#gad4c7285e977ce706903708dc0b232182">picoboot_wifi_state_t</a> <a href="#a8e38f39bc76c98789ee3e5c3ff500783">state</a>; </span></span></div>

</div>

</div>
</div>

</div>

<hr/>

The documentation for this struct was generated from the following file:

<ul>
<li>wifi.h</li>
</ul>

<hr/>

<p className="doxyGeneratedBy">Generated via <a href="https://xpack.github.io/doxygen2docusaurus">doxygen2docusaurus</a> 2.2.8 by <a href="https://www.doxygen.nl">Doxygen</a> 1.18.0.</p>

</div>
