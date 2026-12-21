---

# DO NOT EDIT!
# Automatically generated via doxygen2docusaurus by Doxygen.

title: Wi-Fi
slug: /gc/picoboot-v2/libpicoboot/api/wifi
custom_edit_url: null
toc_max_heading_level: 4
keywords:
  - doxygen
  - reference
  - group

---

<div className="doxyPage">

# Wi-Fi

<p>The WiFi device of a Pico W / Pico 2 W: init, status, scan, connect. <a href="#details">More...</a></p>

## Classes Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">struct</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/picoboot-wifi-info-t">picoboot_wifi_info_t</a></td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>What <a href="#ga419a8eb9df0500375feb880449fac142">picoboot_wifi_init()</a> reports. <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-wifi-info-t#details">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">struct</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/picoboot-wifi-status-t">picoboot_wifi_status_t</a></td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>The link's state, signal and frame counters. <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-wifi-status-t#details">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">struct</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/picoboot-wifi-ap-t">picoboot_wifi_ap_t</a></td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>An access point found by a scan. <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-wifi-ap-t#details">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

</table>

## Enumerations Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">enum</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top">picoboot_wifi_state_t &#123; <a href="#gad4c7285e977ce706903708dc0b232182">...</a> }</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>The WiFi chip's state. <a href="#gad4c7285e977ce706903708dc0b232182">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">enum</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top">picoboot_wifi_link_t &#123; <a href="#gaad043bf2d057f2a05153756e1943e548">...</a> }</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>The link to the WiFi network. <a href="#gaad043bf2d057f2a05153756e1943e548">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">enum</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top">picoboot_wifi_auth_t &#123; <a href="#gae4aaccfa4515e24aa78507cdbf3c7d56">...</a> }</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>A WiFi network's security. <a href="#gae4aaccfa4515e24aa78507cdbf3c7d56">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

</table>

## Functions Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#gad3ddf0bcd80cf32baf3861362cf1be2c">picoboot_wifi_open</a> (void)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Find the WiFi device and claim PicoBoot's interrupt (IRQ_PI_DEBUG). <a href="#gad3ddf0bcd80cf32baf3861362cf1be2c">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga419a8eb9df0500375feb880449fac142">picoboot_wifi_init</a> (const char *country, picoboot_wifi_info_t *info)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Bring WiFi up (first call only) and start joining the saved network. <a href="#ga419a8eb9df0500375feb880449fac142">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga006c86608fcd047ce0543c1090f5aaca">picoboot_wifi_get_status</a> (picoboot_wifi_status_t *status)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Query the link's state, signal strength, SSID and frame counters. <a href="#ga006c86608fcd047ce0543c1090f5aaca">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga7ab6fe0b4e838b6c790b5be08f2884c6">picoboot_wifi_scan_start</a> (void)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Start an access point scan. <a href="#ga7ab6fe0b4e838b6c790b5be08f2884c6">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#gaa69bb7dcc1f34c1da3e770eb07db5e60">picoboot_wifi_scan_results</a> (picoboot_wifi_ap_t *access_points, u32 max_count, u32 *out_count, bool *out_scanning)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Read the scan results. <a href="#gaa69bb7dcc1f34c1da3e770eb07db5e60">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#gab2e4ffc6d948c1d2df0d5edfef107e66">picoboot_wifi_connect</a> (picoboot_wifi_auth_t auth, const char *ssid, const char *password, bool save)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Start joining a network. <a href="#gab2e4ffc6d948c1d2df0d5edfef107e66">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga546edcd99f43da5a26675b891555c108">picoboot_wifi_disconnect</a> (void)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Disconnect from the current network. <a href="#ga546edcd99f43da5a26675b891555c108">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

</table>

## Macro Definitions Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">#define</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga2c4df84f4002b1b556d892c2de327e87">PICOBOOT_WIFI_MAX_ACCESS_POINTS</a>&nbsp;&nbsp;&nbsp;16u</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Most access points a scan keeps. <a href="#ga2c4df84f4002b1b556d892c2de327e87">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

</table>

## Description \{#details}

<p>The WiFi device of a Pico W / Pico 2 W: init, status, scan, connect.</p>


<p>All commands go through this module: it locks the EXI bus, sequences commands, and waits for slow operations on PicoBoot's interrupt (Serial Port 2 INT -&gt; PI DEBUG). The network interface (<a href="/gc/picoboot-v2/libpicoboot/api/net">Network interface</a>) shares the same transport, so these can be called while the network is up.</p>


<div className="doxySectionDef">

## Enumerations

### picoboot\_wifi\_auth\_t \{#gae4aaccfa4515e24aa78507cdbf3c7d56}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">enum picoboot_wifi_auth_t </td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>A WiFi network's security.</p>

<dl className="doxyEnumList">
<dt className="doxyEnumTableTitle">Enumeration values</dt>
<dd>
<table className="doxyEnumTable">

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_WIFI_AUTH_OPEN<a id="ggae4aaccfa4515e24aa78507cdbf3c7d56a3cb36adee71738b3dcdfccadf7931ac1"></a></td>
<td className="doxyEnumItemDescription">
<p>Open network</p>
<p>(= 0)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_WIFI_AUTH_WPA_TKIP<a id="ggae4aaccfa4515e24aa78507cdbf3c7d56a9cc9976942e679f782bd3433187d0e7e"></a></td>
<td className="doxyEnumItemDescription">
<p>WPA (TKIP)</p>
<p>(= 1)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_WIFI_AUTH_WPA2_AES<a id="ggae4aaccfa4515e24aa78507cdbf3c7d56a66b619f72cf0316ec6c77233d2838b06"></a></td>
<td className="doxyEnumItemDescription">
<p>WPA2 (AES)</p>
<p>(= 2)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_WIFI_AUTH_WPA2_MIXED<a id="ggae4aaccfa4515e24aa78507cdbf3c7d56ac4fb2efd38912f1b3b8c4ee28e939eeb"></a></td>
<td className="doxyEnumItemDescription">
<p>WPA2 / WPA mixed</p>
<p>(= 3)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_WIFI_AUTH_WPA3_SAE<a id="ggae4aaccfa4515e24aa78507cdbf3c7d56a37ddbc5aef477c8c18ce4a04ad7fd252"></a></td>
<td className="doxyEnumItemDescription">
<p>WPA3 (SAE)</p>
<p>(= 4)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_WIFI_AUTH_WPA3_WPA2<a id="ggae4aaccfa4515e24aa78507cdbf3c7d56af847504e0c9d0e8a8d3da9020805356e"></a></td>
<td className="doxyEnumItemDescription">
<p>WPA3 / WPA2 mixed</p>
<p>(= 5)</p>
</td>
</tr>

</table>
</dd>
</dl>

<p>Definition at line 62 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gae4aaccfa4515e24aa78507cdbf3c7d56">62</a></span><span className="doxyLineContent"><span className="doxyHighlightKeyword">typedef</span><span className="doxyHighlight"> </span><span className="doxyHighlightKeyword">enum</span><span className="doxyHighlight"> &#123;</span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggae4aaccfa4515e24aa78507cdbf3c7d56a3cb36adee71738b3dcdfccadf7931ac1">63</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggae4aaccfa4515e24aa78507cdbf3c7d56a3cb36adee71738b3dcdfccadf7931ac1">PICOBOOT_WIFI_AUTH_OPEN</a> = 0,       </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggae4aaccfa4515e24aa78507cdbf3c7d56a9cc9976942e679f782bd3433187d0e7e">64</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggae4aaccfa4515e24aa78507cdbf3c7d56a9cc9976942e679f782bd3433187d0e7e">PICOBOOT_WIFI_AUTH_WPA_TKIP</a> = 1,   </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggae4aaccfa4515e24aa78507cdbf3c7d56a66b619f72cf0316ec6c77233d2838b06">65</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggae4aaccfa4515e24aa78507cdbf3c7d56a66b619f72cf0316ec6c77233d2838b06">PICOBOOT_WIFI_AUTH_WPA2_AES</a> = 2,   </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggae4aaccfa4515e24aa78507cdbf3c7d56ac4fb2efd38912f1b3b8c4ee28e939eeb">66</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggae4aaccfa4515e24aa78507cdbf3c7d56ac4fb2efd38912f1b3b8c4ee28e939eeb">PICOBOOT_WIFI_AUTH_WPA2_MIXED</a> = 3, </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggae4aaccfa4515e24aa78507cdbf3c7d56a37ddbc5aef477c8c18ce4a04ad7fd252">67</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggae4aaccfa4515e24aa78507cdbf3c7d56a37ddbc5aef477c8c18ce4a04ad7fd252">PICOBOOT_WIFI_AUTH_WPA3_SAE</a> = 4,   </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggae4aaccfa4515e24aa78507cdbf3c7d56af847504e0c9d0e8a8d3da9020805356e">68</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggae4aaccfa4515e24aa78507cdbf3c7d56af847504e0c9d0e8a8d3da9020805356e">PICOBOOT_WIFI_AUTH_WPA3_WPA2</a> = 5,  </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber">69</span><span className="doxyLineContent"><span className="doxyHighlight">} <a href="#gae4aaccfa4515e24aa78507cdbf3c7d56">picoboot_wifi_auth_t</a>;</span></span></div>

</div>

</div>
</div>

### picoboot\_wifi\_link\_t \{#gaad043bf2d057f2a05153756e1943e548}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">enum picoboot_wifi_link_t </td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>The link to the WiFi network.</p>

<dl className="doxyEnumList">
<dt className="doxyEnumTableTitle">Enumeration values</dt>
<dd>
<table className="doxyEnumTable">

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_WIFI_LINK_DOWN<a id="ggaad043bf2d057f2a05153756e1943e548ab4e18cef36e5938dc78db6c7268dda76"></a></td>
<td className="doxyEnumItemDescription">
<p>Not joined</p>
<p>(= 0)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_WIFI_LINK_JOINED<a id="ggaad043bf2d057f2a05153756e1943e548a48a8aa56b15762c424456d90020748e4"></a></td>
<td className="doxyEnumItemDescription">
<p>Joined</p>
<p>(= 1)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_WIFI_LINK_JOINING<a id="ggaad043bf2d057f2a05153756e1943e548a87e011bd3735a3d31613fc70fe16e122"></a></td>
<td className="doxyEnumItemDescription">
<p>Joining</p>
<p>(= 2)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_WIFI_LINK_FAILED<a id="ggaad043bf2d057f2a05153756e1943e548a85a19b22cbdd44b91de8952af530be8b"></a></td>
<td className="doxyEnumItemDescription">
<p>The join failed</p>
<p>(= -1)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_WIFI_LINK_NO_NETWORK<a id="ggaad043bf2d057f2a05153756e1943e548a291ea47fa96fb48ad162d83dc6b00e33"></a></td>
<td className="doxyEnumItemDescription">
<p>The network was not found</p>
<p>(= -2)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_WIFI_LINK_BAD_AUTH<a id="ggaad043bf2d057f2a05153756e1943e548a4b48d534f17dd74aa2e386c238e016fd"></a></td>
<td className="doxyEnumItemDescription">
<p>Wrong password</p>
<p>(= -3)</p>
</td>
</tr>

</table>
</dd>
</dl>

<p>Definition at line 50 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gaad043bf2d057f2a05153756e1943e548">50</a></span><span className="doxyLineContent"><span className="doxyHighlightKeyword">typedef</span><span className="doxyHighlight"> </span><span className="doxyHighlightKeyword">enum</span><span className="doxyHighlight"> &#123;</span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggaad043bf2d057f2a05153756e1943e548ab4e18cef36e5938dc78db6c7268dda76">51</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggaad043bf2d057f2a05153756e1943e548ab4e18cef36e5938dc78db6c7268dda76">PICOBOOT_WIFI_LINK_DOWN</a> = 0,        </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggaad043bf2d057f2a05153756e1943e548a48a8aa56b15762c424456d90020748e4">52</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggaad043bf2d057f2a05153756e1943e548a48a8aa56b15762c424456d90020748e4">PICOBOOT_WIFI_LINK_JOINED</a> = 1,      </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggaad043bf2d057f2a05153756e1943e548a87e011bd3735a3d31613fc70fe16e122">53</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggaad043bf2d057f2a05153756e1943e548a87e011bd3735a3d31613fc70fe16e122">PICOBOOT_WIFI_LINK_JOINING</a> = 2,     </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggaad043bf2d057f2a05153756e1943e548a85a19b22cbdd44b91de8952af530be8b">54</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggaad043bf2d057f2a05153756e1943e548a85a19b22cbdd44b91de8952af530be8b">PICOBOOT_WIFI_LINK_FAILED</a> = -1,     </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggaad043bf2d057f2a05153756e1943e548a291ea47fa96fb48ad162d83dc6b00e33">55</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggaad043bf2d057f2a05153756e1943e548a291ea47fa96fb48ad162d83dc6b00e33">PICOBOOT_WIFI_LINK_NO_NETWORK</a> = -2, </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggaad043bf2d057f2a05153756e1943e548a4b48d534f17dd74aa2e386c238e016fd">56</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggaad043bf2d057f2a05153756e1943e548a4b48d534f17dd74aa2e386c238e016fd">PICOBOOT_WIFI_LINK_BAD_AUTH</a> = -3,   </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber">57</span><span className="doxyLineContent"><span className="doxyHighlight">} <a href="#gaad043bf2d057f2a05153756e1943e548">picoboot_wifi_link_t</a>;</span></span></div>

</div>

</div>
</div>

### picoboot\_wifi\_state\_t \{#gad4c7285e977ce706903708dc0b232182}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">enum picoboot_wifi_state_t </td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>The WiFi chip's state.</p>

<dl className="doxyEnumList">
<dt className="doxyEnumTableTitle">Enumeration values</dt>
<dd>
<table className="doxyEnumTable">

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_WIFI_STATE_OFF<a id="ggad4c7285e977ce706903708dc0b232182a653b62f88d76c116856f2307e30d0b98"></a></td>
<td className="doxyEnumItemDescription">
<p>Not started</p>
<p>(= 0)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_WIFI_STATE_STARTING<a id="ggad4c7285e977ce706903708dc0b232182a5883f7763e6ab9d7a695607dd16e91c7"></a></td>
<td className="doxyEnumItemDescription">
<p>Starting</p>
<p>(= 1)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_WIFI_STATE_READY<a id="ggad4c7285e977ce706903708dc0b232182a6862e17b9a2a408d989675773987f786"></a></td>
<td className="doxyEnumItemDescription">
<p>Up</p>
<p>(= 2)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_WIFI_STATE_FAILED<a id="ggad4c7285e977ce706903708dc0b232182a0d338065fdd6271f7955fd9043e222c8"></a></td>
<td className="doxyEnumItemDescription">
<p>Failed to start: needs a Pico reset</p>
<p>(= 3)</p>
</td>
</tr>

</table>
</dd>
</dl>

<p>Definition at line 40 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gad4c7285e977ce706903708dc0b232182">40</a></span><span className="doxyLineContent"><span className="doxyHighlightKeyword">typedef</span><span className="doxyHighlight"> </span><span className="doxyHighlightKeyword">enum</span><span className="doxyHighlight"> &#123;</span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggad4c7285e977ce706903708dc0b232182a653b62f88d76c116856f2307e30d0b98">41</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggad4c7285e977ce706903708dc0b232182a653b62f88d76c116856f2307e30d0b98">PICOBOOT_WIFI_STATE_OFF</a> = 0,      </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggad4c7285e977ce706903708dc0b232182a5883f7763e6ab9d7a695607dd16e91c7">42</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggad4c7285e977ce706903708dc0b232182a5883f7763e6ab9d7a695607dd16e91c7">PICOBOOT_WIFI_STATE_STARTING</a> = 1, </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggad4c7285e977ce706903708dc0b232182a6862e17b9a2a408d989675773987f786">43</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggad4c7285e977ce706903708dc0b232182a6862e17b9a2a408d989675773987f786">PICOBOOT_WIFI_STATE_READY</a> = 2,    </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggad4c7285e977ce706903708dc0b232182a0d338065fdd6271f7955fd9043e222c8">44</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggad4c7285e977ce706903708dc0b232182a0d338065fdd6271f7955fd9043e222c8">PICOBOOT_WIFI_STATE_FAILED</a> = 3,   </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber">45</span><span className="doxyLineContent"><span className="doxyHighlight">} <a href="#gad4c7285e977ce706903708dc0b232182">picoboot_wifi_state_t</a>;</span></span></div>

</div>

</div>
</div>

</div>

<div className="doxySectionDef">

## Functions

### picoboot\_wifi\_connect() \{#gab2e4ffc6d948c1d2df0d5edfef107e66}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_wifi_connect (<a href="#gae4aaccfa4515e24aa78507cdbf3c7d56">picoboot_wifi_auth_t</a> auth, const char * ssid, const char * password, bool save)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Start joining a network.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">auth</td>
<td className="doxyParamItemDescription"><p>the network's security</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">ssid</td>
<td className="doxyParamItemDescription"><p>the network</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">password</td>
<td className="doxyParamItemDescription"><p>its password; NULL or "" for an open network</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">save</td>
<td className="doxyParamItemDescription"><p>true: once joined, store the network in flash so <a href="#ga419a8eb9df0500375feb880449fac142">picoboot_wifi_init()</a> joins it automatically</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a> or an error</p></dd>
</dl>


<p>Definition at line 168 of file wifi.h.</p>

</div>
</div>

### picoboot\_wifi\_disconnect() \{#ga546edcd99f43da5a26675b891555c108}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_wifi_disconnect (void)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Disconnect from the current network.</p>


<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a> or an error</p></dd>
</dl>


<p>Definition at line 176 of file wifi.h.</p>

</div>
</div>

### picoboot\_wifi\_get\_status() \{#ga006c86608fcd047ce0543c1090f5aaca}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_wifi_get_status (<a href="/gc/picoboot-v2/libpicoboot/api/picoboot-wifi-status-t">picoboot_wifi_status_t</a> * status)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Query the link's state, signal strength, SSID and frame counters.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">status</td>
<td className="doxyParamItemDescription"><p>where to store them</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a> or an error</p></dd>
</dl>


<p>Definition at line 135 of file wifi.h.</p>

</div>
</div>

### picoboot\_wifi\_init() \{#ga419a8eb9df0500375feb880449fac142}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_wifi_init (const char * country, <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-wifi-info-t">picoboot_wifi_info_t</a> * info)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Bring WiFi up (first call only) and start joining the saved network.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">country</td>
<td className="doxyParamItemDescription"><p>2-letter ISO country code, or NULL for worldwide</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">info</td>
<td className="doxyParamItemDescription"><p>receives the chip's state and MAC address; may be NULL</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a> or an error</p></dd>
</dl>


<p>Definition at line 127 of file wifi.h.</p>

</div>
</div>

### picoboot\_wifi\_open() \{#gad3ddf0bcd80cf32baf3861362cf1be2c}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_wifi_open (void)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Find the WiFi device and claim PicoBoot's interrupt (IRQ_PI_DEBUG).</p>


<p>Called by the functions below; safe without PicoBoot.</p>


<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a>, or <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a29c0099d32499b03a7ee0923645b7f4b">PICOBOOT_ERR_NOT_FOUND</a> without PicoBoot WiFi</p></dd>
</dl>


<p>Definition at line 118 of file wifi.h.</p>

</div>
</div>

### picoboot\_wifi\_scan\_results() \{#gaa69bb7dcc1f34c1da3e770eb07db5e60}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_wifi_scan_results (<a href="/gc/picoboot-v2/libpicoboot/api/picoboot-wifi-ap-t">picoboot_wifi_ap_t</a> * access_points, u32 max_count, u32 * out_count, bool * out_scanning)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Read the scan results.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">access_points</td>
<td className="doxyParamItemDescription"><p>where to copy the access points; may be NULL if max_count is 0</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">max_count</td>
<td className="doxyParamItemDescription"><p>most entries to copy</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">out_count</td>
<td className="doxyParamItemDescription"><p>receives the number of entries copied</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">out_scanning</td>
<td className="doxyParamItemDescription"><p>set to true while the scan is still running; may be NULL</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a> or an error</p></dd>
</dl>


<p>Definition at line 155 of file wifi.h.</p>

</div>
</div>

### picoboot\_wifi\_scan\_start() \{#ga7ab6fe0b4e838b6c790b5be08f2884c6}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_wifi_scan_start (void)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Start an access point scan.</p>


<p>Clears the previous results. Poll with <a href="#gaa69bb7dcc1f34c1da3e770eb07db5e60">picoboot_wifi_scan_results()</a>.</p>


<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a> or an error</p></dd>
</dl>


<p>Definition at line 144 of file wifi.h.</p>

</div>
</div>

</div>

<div className="doxySectionDef">

## Macro Definitions

### PICOBOOT\_WIFI\_MAX\_ACCESS\_POINTS \{#ga2c4df84f4002b1b556d892c2de327e87}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">#define PICOBOOT_WIFI_MAX_ACCESS_POINTS&nbsp;&nbsp;&nbsp;16u</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Most access points a scan keeps.</p>

<p>Definition at line 32 of file wifi.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ga2c4df84f4002b1b556d892c2de327e87">32</a></span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">#define PICOBOOT_WIFI_MAX_ACCESS_POINTS 16u</span></span></div>

</div>

</div>
</div>

</div>

<hr/>

<p className="doxyGeneratedBy">Generated via <a href="https://xpack.github.io/doxygen2docusaurus">doxygen2docusaurus</a> 2.2.8 by <a href="https://www.doxygen.nl">Doxygen</a> 1.18.0.</p>

</div>
