---

# DO NOT EDIT!
# Automatically generated via doxygen2docusaurus by Doxygen.

title: picoboot_wifi_status_t
slug: /gc/picoboot-v2/libpicoboot/api/picoboot-wifi-status-t
custom_edit_url: null
toc_max_heading_level: 4
keywords:
  - doxygen
  - reference
  - struct

---

<div className="doxyPage">

# `picoboot_wifi_status_t` Struct

<p>The link's state, signal and frame counters. <a href="#details">More...</a></p>

## Declaration

<div className="doxyDeclaration">
struct picoboot_wifi_status_t &#123; ... }
</div>

## Included Headers

<div className="doxyIncludesList">
&#35;include &lt;picoboot/wifi.h&gt;
</div>

## Public Member Attributes Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/wifi#gaad043bf2d057f2a05153756e1943e548">picoboot_wifi_link_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a3bd8dc92cb9ed27f9c25c471766721af">link</a></td>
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
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/wifi#gad4c7285e977ce706903708dc0b232182">picoboot_wifi_state_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#abde0eb1fda766dbb25e23278f7dc370d">state</a></td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a67cafcdb1a42fa9604ab410218950313">rssi</a></td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a1e76bada5816e52e029cce22917d6f7c">bssid</a>[6]</td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a8506afbf75ef8a55b68acf7b56cbd406">rx_queued</a></td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ad9df9063d4929c54631400b17d6a2622">tx_queued</a></td>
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
<td className="doxyMemberIndexItemType" align="left" vAlign="top">u32</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a16c5cf3ab389c71351d1456f9e804c8a">rx_frames</a></td>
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
<td className="doxyMemberIndexItemType" align="left" vAlign="top">u32</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#aa6aee5530e3d591d24bd83fe11e258cd">rx_dropped</a></td>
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
<td className="doxyMemberIndexItemType" align="left" vAlign="top">u32</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a6efdf4cec2c40924a2a985ff5af13944">tx_frames</a></td>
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
<td className="doxyMemberIndexItemType" align="left" vAlign="top">u32</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#aaac704b79946cbd1c9dfd4b4c105e537">tx_errors</a></td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a7a7ef14cf0f915753ddf807c7507b91e">ssid</a>[33]</td>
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

<p>The link's state, signal and frame counters.</p>

<p>Definition at line 85 of file wifi.h.</p>


<div className="doxySectionDef">

## Public Member Attributes

### bssid \{#a1e76bada5816e52e029cce22917d6f7c}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u8 picoboot_wifi_status_t::bssid[6]</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>The access point's BSSID</p>


<p>Definition at line 89 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a1e76bada5816e52e029cce22917d6f7c">89</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u8 <a href="#a1e76bada5816e52e029cce22917d6f7c">bssid</a>[6];                 </span></span></div>

</div>

</div>
</div>

### link \{#a3bd8dc92cb9ed27f9c25c471766721af}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_wifi_link_t picoboot_wifi_status_t::link</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>The link</p>


<p>Definition at line 86 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a3bd8dc92cb9ed27f9c25c471766721af">86</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="/gc/picoboot-v2/libpicoboot/api/wifi#gaad043bf2d057f2a05153756e1943e548">picoboot_wifi_link_t</a> <a href="#a3bd8dc92cb9ed27f9c25c471766721af">link</a>;   </span></span></div>

</div>

</div>
</div>

### rssi \{#a67cafcdb1a42fa9604ab410218950313}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">s16 picoboot_wifi_status_t::rssi</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Signal in dBm, 0 when not joined</p>


<p>Definition at line 88 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a67cafcdb1a42fa9604ab410218950313">88</a></span><span className="doxyLineContent"><span className="doxyHighlight">    s16 <a href="#a67cafcdb1a42fa9604ab410218950313">rssi</a>;                    </span></span></div>

</div>

</div>
</div>

### rx\_dropped \{#aa6aee5530e3d591d24bd83fe11e258cd}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u32 picoboot_wifi_status_t::rx_dropped</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Received frames dropped</p>


<p>Definition at line 94 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#aa6aee5530e3d591d24bd83fe11e258cd">94</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u32 <a href="#aa6aee5530e3d591d24bd83fe11e258cd">rx_dropped</a>;              </span></span></div>

</div>

</div>
</div>

### rx\_frames \{#a16c5cf3ab389c71351d1456f9e804c8a}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u32 picoboot_wifi_status_t::rx_frames</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Frames received</p>


<p>Definition at line 93 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a16c5cf3ab389c71351d1456f9e804c8a">93</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u32 <a href="#a16c5cf3ab389c71351d1456f9e804c8a">rx_frames</a>;               </span></span></div>

</div>

</div>
</div>

### rx\_queued \{#a8506afbf75ef8a55b68acf7b56cbd406}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u8 picoboot_wifi_status_t::rx_queued</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Received frames queued in PicoBoot (incl. the one last served)</p>


<p>Definition at line 90 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a8506afbf75ef8a55b68acf7b56cbd406">90</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u8 <a href="#a8506afbf75ef8a55b68acf7b56cbd406">rx_queued</a>;                </span></span></div>

</div>

</div>
</div>

### ssid \{#a7a7ef14cf0f915753ddf807c7507b91e}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">char picoboot_wifi_status_t::ssid[33]</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>The network, NUL-terminated; empty when not joined</p>


<p>Definition at line 97 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a7a7ef14cf0f915753ddf807c7507b91e">97</a></span><span className="doxyLineContent"><span className="doxyHighlight">    </span><span className="doxyHighlightKeywordType">char</span><span className="doxyHighlight"> <a href="#a7a7ef14cf0f915753ddf807c7507b91e">ssid</a>[33];               </span></span></div>

</div>

</div>
</div>

### state \{#abde0eb1fda766dbb25e23278f7dc370d}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_wifi_state_t picoboot_wifi_status_t::state</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>The WiFi chip's state</p>


<p>Definition at line 87 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#abde0eb1fda766dbb25e23278f7dc370d">87</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="/gc/picoboot-v2/libpicoboot/api/wifi#gad4c7285e977ce706903708dc0b232182">picoboot_wifi_state_t</a> <a href="#abde0eb1fda766dbb25e23278f7dc370d">state</a>; </span></span></div>

</div>

</div>
</div>

### tx\_errors \{#aaac704b79946cbd1c9dfd4b4c105e537}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u32 picoboot_wifi_status_t::tx_errors</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Frames that failed to send</p>


<p>Definition at line 96 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#aaac704b79946cbd1c9dfd4b4c105e537">96</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u32 <a href="#aaac704b79946cbd1c9dfd4b4c105e537">tx_errors</a>;               </span></span></div>

</div>

</div>
</div>

### tx\_frames \{#a6efdf4cec2c40924a2a985ff5af13944}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u32 picoboot_wifi_status_t::tx_frames</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Frames sent</p>


<p>Definition at line 95 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a6efdf4cec2c40924a2a985ff5af13944">95</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u32 <a href="#a6efdf4cec2c40924a2a985ff5af13944">tx_frames</a>;               </span></span></div>

</div>

</div>
</div>

### tx\_queued \{#ad9df9063d4929c54631400b17d6a2622}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u8 picoboot_wifi_status_t::tx_queued</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Frames to send waiting in PicoBoot</p>


<p>Definition at line 92 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ad9df9063d4929c54631400b17d6a2622">92</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u8 <a href="#ad9df9063d4929c54631400b17d6a2622">tx_queued</a>;                </span></span></div>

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
