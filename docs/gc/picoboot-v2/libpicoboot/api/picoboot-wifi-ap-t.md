---

# DO NOT EDIT!
# Automatically generated via doxygen2docusaurus by Doxygen.

title: picoboot_wifi_ap_t
slug: /gc/picoboot-v2/libpicoboot/api/picoboot-wifi-ap-t
custom_edit_url: null
toc_max_heading_level: 4
keywords:
  - doxygen
  - reference
  - struct

---

<div className="doxyPage">

# `picoboot_wifi_ap_t` Struct

<p>An access point found by a scan. <a href="#details">More...</a></p>

## Declaration

<div className="doxyDeclaration">
struct picoboot_wifi_ap_t &#123; ... }
</div>

## Included Headers

<div className="doxyIncludesList">
&#35;include &lt;picoboot/wifi.h&gt;
</div>

## Public Member Attributes Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">u8</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ac6f0cbf6f0afce090d9d880975921fe4">bssid</a>[6]</td>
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
<td className="doxyMemberIndexItemType" align="left" vAlign="top">s16</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#afaf5835530eb2af2dd98a4b9dc395b22">rssi</a></td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a5574f16d28534813ac7c50f684716dc5">channel</a></td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ae077654cd4192e780ca31a7781fad17a">auth</a></td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ac6b62ef143d2f65b3d79c18d9b495ce9">ssid</a>[33]</td>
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

<p>An access point found by a scan.</p>

<p>Definition at line 103 of file wifi.h.</p>


<div className="doxySectionDef">

## Public Member Attributes

### auth \{#ae077654cd4192e780ca31a7781fad17a}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u8 picoboot_wifi_ap_t::auth</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Scan auth bits: 0 = open, bit 0 WEP, bit 1 WPA, bit 2 WPA2</p>


<p>Definition at line 107 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ae077654cd4192e780ca31a7781fad17a">107</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u8 <a href="#ae077654cd4192e780ca31a7781fad17a">auth</a>;       </span></span></div>

</div>

</div>
</div>

### bssid \{#ac6f0cbf6f0afce090d9d880975921fe4}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u8 picoboot_wifi_ap_t::bssid[6]</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Its BSSID</p>


<p>Definition at line 104 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ac6f0cbf6f0afce090d9d880975921fe4">104</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u8 <a href="#ac6f0cbf6f0afce090d9d880975921fe4">bssid</a>[6];   </span></span></div>

</div>

</div>
</div>

### channel \{#a5574f16d28534813ac7c50f684716dc5}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u8 picoboot_wifi_ap_t::channel</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Its channel</p>


<p>Definition at line 106 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a5574f16d28534813ac7c50f684716dc5">106</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u8 <a href="#a5574f16d28534813ac7c50f684716dc5">channel</a>;    </span></span></div>

</div>

</div>
</div>

### rssi \{#afaf5835530eb2af2dd98a4b9dc395b22}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">s16 picoboot_wifi_ap_t::rssi</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Signal in dBm</p>


<p>Definition at line 105 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#afaf5835530eb2af2dd98a4b9dc395b22">105</a></span><span className="doxyLineContent"><span className="doxyHighlight">    s16 <a href="#afaf5835530eb2af2dd98a4b9dc395b22">rssi</a>;      </span></span></div>

</div>

</div>
</div>

### ssid \{#ac6b62ef143d2f65b3d79c18d9b495ce9}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">char picoboot_wifi_ap_t::ssid[33]</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Its SSID, NUL-terminated</p>


<p>Definition at line 108 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ac6b62ef143d2f65b3d79c18d9b495ce9">108</a></span><span className="doxyLineContent"><span className="doxyHighlight">    </span><span className="doxyHighlightKeywordType">char</span><span className="doxyHighlight"> <a href="#ac6b62ef143d2f65b3d79c18d9b495ce9">ssid</a>[33]; </span></span></div>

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
