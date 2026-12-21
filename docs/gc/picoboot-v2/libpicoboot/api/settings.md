---

# DO NOT EDIT!
# Automatically generated via doxygen2docusaurus by Doxygen.

title: Settings
slug: /gc/picoboot-v2/libpicoboot/api/settings
custom_edit_url: null
toc_max_heading_level: 4
keywords:
  - doxygen
  - reference
  - group

---

<div className="doxyPage">

# Settings

<p>What PicoBoot starts with: devices switched off, the WiFi network. <a href="#details">More...</a></p>

## Classes Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">struct</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/picoboot-settings-t">picoboot_settings_t</a></td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>PicoBoot's settings. <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-settings-t#details">More...</a></p>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#gaf4c65a0ee7b35876d67c34da14b32adf">picoboot_settings_get</a> (picoboot_settings_t *settings)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Read the settings PicoBoot holds. <a href="#gaf4c65a0ee7b35876d67c34da14b32adf">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga30003bf217d47b747278596c57e19672">picoboot_settings_set</a> (const picoboot_settings_t *settings)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Save the settings. <a href="#ga30003bf217d47b747278596c57e19672">More...</a></p>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga53d781a7cc6443df71f16198551369e6">PICOBOOT_SETTINGS_SWITCHABLE_DEVICES</a>&nbsp;&nbsp;&nbsp;...</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>The PICOBOOT_DEVICE_* bits <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-settings-t#a3f26f758c97a6d80fac9588e0ec17dec">picoboot_settings_t.disabled_devices</a> can switch off. <a href="#ga53d781a7cc6443df71f16198551369e6">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

</table>

## Description \{#details}

<p>What PicoBoot starts with: devices switched off, the WiFi network.</p>


<p>PicoBoot keeps its settings in the Pico's flash. Switching a device off takes effect at the next power-up: until then it keeps running, and <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-info-t#a26a9d02c54492493fdd111d809e834fa">picoboot_info_t.enabled</a> tells what runs now. The WiFi network is joined at the next <a href="/gc/picoboot-v2/libpicoboot/api/wifi#ga419a8eb9df0500375feb880449fac142">picoboot_wifi_init()</a>; <a href="/gc/picoboot-v2/libpicoboot/api/wifi#gab2e4ffc6d948c1d2df0d5edfef107e66">picoboot_wifi_connect()</a> with save = true replaces it too. Safe without PicoBoot (the functions return <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a29c0099d32499b03a7ee0923645b7f4b">PICOBOOT_ERR_NOT_FOUND</a>).</p>


<div className="doxySectionDef">

## Functions

### picoboot\_settings\_get() \{#gaf4c65a0ee7b35876d67c34da14b32adf}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_settings_get (<a href="/gc/picoboot-v2/libpicoboot/api/picoboot-settings-t">picoboot_settings_t</a> * settings)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Read the settings PicoBoot holds.</p>


<p>These are the last ones saved, not necessarily the ones PicoBoot started with.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">settings</td>
<td className="doxyParamItemDescription"><p>where to store them</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a> or an error</p></dd>
</dl>


<p>Definition at line 59 of file settings.h.</p>

</div>
</div>

### picoboot\_settings\_set() \{#ga30003bf217d47b747278596c57e19672}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_settings_set (const <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-settings-t">picoboot_settings_t</a> * settings)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Save the settings.</p>


<p>Saves all of them: read them with <a href="#gaf4c65a0ee7b35876d67c34da14b32adf">picoboot_settings_get()</a>, change, save.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">settings</td>
<td className="doxyParamItemDescription"><p>the settings</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a>, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549ac8862d91c6c093c11159eac49d24c14a">PICOBOOT_ERR_INVALID_ARG</a> for an SSID over 32 or a password over 64 characters, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a30f420a9fdd7c2c6b2567f7635faf12f">PICOBOOT_ERR_IO</a> if PicoBoot did not take them, or another error</p></dd>
</dl>


<p>Definition at line 70 of file settings.h.</p>

</div>
</div>

</div>

<div className="doxySectionDef">

## Macro Definitions

### PICOBOOT\_SETTINGS\_SWITCHABLE\_DEVICES \{#ga53d781a7cc6443df71f16198551369e6}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">#define PICOBOOT_SETTINGS_SWITCHABLE_DEVICES&nbsp;&nbsp;&nbsp;...</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>The PICOBOOT_DEVICE_* bits <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-settings-t#a3f26f758c97a6d80fac9588e0ec17dec">picoboot_settings_t.disabled_devices</a> can switch off.</p>

<dl className="doxySectionUser">
<dt>Value</dt>
<dd>
<div className="doxyVerbatim">
(<a href="/gc/picoboot-v2/libpicoboot/api/info#ga692241676a57e343aa49be97ed49629b">PICOBOOT_DEVICE_RTC</a> | <a href="/gc/picoboot-v2/libpicoboot/api/info#gaa89dd95ef78dc2991afde03e13e005dc">PICOBOOT_DEVICE_SRAM</a> | <a href="/gc/picoboot-v2/libpicoboot/api/info#ga4a2a888b80e5dad80f9af4ac019686c9">PICOBOOT_DEVICE_UART</a> | <a href="/gc/picoboot-v2/libpicoboot/api/info#ga4e764ab5ef75da9f69b9c972b24ad44e">PICOBOOT_DEVICE_GPIO</a> |    \
&nbsp;<a href="/gc/picoboot-v2/libpicoboot/api/info#ga26e85125d155e7329a6430c6f5826176">PICOBOOT_DEVICE_WIFI</a> | <a href="/gc/picoboot-v2/libpicoboot/api/info#ga92c7ed29573b9eceef3b3d859f78e7f0">PICOBOOT_DEVICE_I2C</a> | <a href="/gc/picoboot-v2/libpicoboot/api/info#gaa9f8d652810968cb6af7d59496489a25">PICOBOOT_DEVICE_GAMEID</a>)
</div>
</dd>
</dl>


<p>Other bits are ignored.</p>


<p>Definition at line 37 of file settings.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ga53d781a7cc6443df71f16198551369e6">37</a></span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">#define PICOBOOT_SETTINGS_SWITCHABLE_DEVICES                                                       &#92;</span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber">38</span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">    (PICOBOOT_DEVICE_RTC | PICOBOOT_DEVICE_SRAM | PICOBOOT_DEVICE_UART | PICOBOOT_DEVICE_GPIO |    &#92;</span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber">39</span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">     PICOBOOT_DEVICE_WIFI | PICOBOOT_DEVICE_I2C | PICOBOOT_DEVICE_GAMEID)</span></span></div>

</div>

</div>
</div>

</div>

<hr/>

<p className="doxyGeneratedBy">Generated via <a href="https://xpack.github.io/doxygen2docusaurus">doxygen2docusaurus</a> 2.2.8 by <a href="https://www.doxygen.nl">Doxygen</a> 1.18.0.</p>

</div>
