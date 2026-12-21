---

# DO NOT EDIT!
# Automatically generated via doxygen2docusaurus by Doxygen.

title: Info
slug: /gc/picoboot-v2/libpicoboot/api/info
custom_edit_url: null
toc_max_heading_level: 4
keywords:
  - doxygen
  - reference
  - group

---

<div className="doxyPage">

# Info

<p>Whether PicoBoot is there, its firmware version, board and devices. <a href="#details">More...</a></p>

## Classes Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">struct</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/picoboot-version-t">picoboot_version_t</a></td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>A firmware version, major.minor.patch. <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-version-t#details">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">struct</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/picoboot-info-t">picoboot_info_t</a></td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>What PicoBoot reports about itself. <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-info-t#details">More...</a></p>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top">picoboot_board_t &#123; <a href="#ga0c1eac9fba16c7879c205e80e026eb84">...</a> }</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>The Raspberry Pi board PicoBoot runs on. <a href="#ga0c1eac9fba16c7879c205e80e026eb84">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

</table>

## Functions Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/picoboot-version-t">picoboot_version_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga6fbf7ebd208dc502e05f61eeccdf2e12">picoboot_min_firmware_version</a> (void)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>The minimum PicoBoot firmware version compatible with this library. <a href="#ga6fbf7ebd208dc502e05f61eeccdf2e12">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">bool</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga8762caf408d32ce8d9789f9c51f6af4e">picoboot_is_compatible</a> (const picoboot_info_t *info)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Check whether a PicoBoot firmware is compatible with this library. <a href="#ga8762caf408d32ce8d9789f9c51f6af4e">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">bool</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#gaa1ddd128ef26f1d807213040fbfc8e9d">picoboot_is_present</a> (void)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Check whether a PicoBoot answers the info block. <a href="#gaa1ddd128ef26f1d807213040fbfc8e9d">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#gaa6061e9bc1f46fbb4d6d803e00f0ad7f">picoboot_info_get</a> (picoboot_info_t *info)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Read PicoBoot's info block. <a href="#gaa6061e9bc1f46fbb4d6d803e00f0ad7f">More...</a></p>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga4a41e09fdfdacc6e410ef941c5f8d54f">PICOBOOT_MIN_FIRMWARE_MAJOR</a>&nbsp;&nbsp;&nbsp;0u</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Minimum PicoBoot firmware major version compatible with this library. <a href="#ga4a41e09fdfdacc6e410ef941c5f8d54f">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">#define</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#gab18fc2c40263144c9baa2a3fe40fb4cf">PICOBOOT_MIN_FIRMWARE_MINOR</a>&nbsp;&nbsp;&nbsp;4u</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Minimum PicoBoot firmware minor version compatible with this library. <a href="#gab18fc2c40263144c9baa2a3fe40fb4cf">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">#define</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga7e4bed43137d83db620c2b3ba93e573c">PICOBOOT_MIN_FIRMWARE_PATCH</a>&nbsp;&nbsp;&nbsp;0u</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Minimum PicoBoot firmware patch version compatible with this library. <a href="#ga7e4bed43137d83db620c2b3ba93e573c">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">#define</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga03dd71765a8d361d9e6c289aec586944">PICOBOOT_DEVICE_ROM</a>&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 0)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Device bit: IPL ROM, serves the boot payload (enabled = ROM shadowing on). <a href="#ga03dd71765a8d361d9e6c289aec586944">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">#define</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga692241676a57e343aa49be97ed49629b">PICOBOOT_DEVICE_RTC</a>&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 1)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Device bit: RTC emulation. <a href="#ga692241676a57e343aa49be97ed49629b">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">#define</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#gaa89dd95ef78dc2991afde03e13e005dc">PICOBOOT_DEVICE_SRAM</a>&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 2)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Device bit: SRAM emulation, kept in the Pico's flash. <a href="#gaa89dd95ef78dc2991afde03e13e005dc">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">#define</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga4a2a888b80e5dad80f9af4ac019686c9">PICOBOOT_DEVICE_UART</a>&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 3)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Device bit: UART, the serial port of the emulated Walrus dev-kit board. <a href="#ga4a2a888b80e5dad80f9af4ac019686c9">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">#define</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga26e85125d155e7329a6430c6f5826176">PICOBOOT_DEVICE_WIFI</a>&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 8)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Device bit: WiFi (<a href="/gc/picoboot-v2/libpicoboot/api/wifi">WiFi</a>, <a href="/gc/picoboot-v2/libpicoboot/api/net">Network interface</a>). <a href="#ga26e85125d155e7329a6430c6f5826176">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">#define</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga92c7ed29573b9eceef3b3d859f78e7f0">PICOBOOT_DEVICE_I2C</a>&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 9)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Device bit: I2C bridge (<a href="/gc/picoboot-v2/libpicoboot/api/i2c">I2C bridge</a>). <a href="#ga92c7ed29573b9eceef3b3d859f78e7f0">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">#define</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#gaa9f8d652810968cb6af7d59496489a25">PICOBOOT_DEVICE_GAMEID</a>&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 10)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Device bit: GameID (<a href="/gc/picoboot-v2/libpicoboot/api/gameid">GameID</a>). <a href="#gaa9f8d652810968cb6af7d59496489a25">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">#define</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#gae0802f9ec1a89a91387e50b95a35b994">PICOBOOT_DEVICE_SETTINGS</a>&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 11)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Device bit: persistent settings (<a href="/gc/picoboot-v2/libpicoboot/api/settings">Settings</a>). <a href="#gae0802f9ec1a89a91387e50b95a35b994">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">#define</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga94987fe58bd1e67b9db600e825978d10">PICOBOOT_DEVICE_UPDATE</a>&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 12)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Device bit: firmware + payload update (<a href="/gc/picoboot-v2/libpicoboot/api/update">Update</a>). <a href="#ga94987fe58bd1e67b9db600e825978d10">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">#define</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga4e764ab5ef75da9f69b9c972b24ad44e">PICOBOOT_DEVICE_GPIO</a>&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 13)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Device bit: GPIO, the 8 pins of the emulated Walrus dev-kit board (<a href="/gc/picoboot-v2/libpicoboot/api/gpio">GPIO</a>). <a href="#ga4e764ab5ef75da9f69b9c972b24ad44e">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

</table>

## Description \{#details}

<p>Whether PicoBoot is there, its firmware version, board and devices.</p>


<p>Every PicoBoot build answers the info block. The other modules check it (once) before they talk to a device, so a program can call them without probing first.</p>


<div className="doxySectionDef">

## Enumerations

### picoboot\_board\_t \{#ga0c1eac9fba16c7879c205e80e026eb84}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">enum picoboot_board_t </td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>The Raspberry Pi board PicoBoot runs on.</p>

<dl className="doxyEnumList">
<dt className="doxyEnumTableTitle">Enumeration values</dt>
<dd>
<table className="doxyEnumTable">

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_BOARD_UNKNOWN<a id="gga0c1eac9fba16c7879c205e80e026eb84ae5efcc30dd16a73b45bbc60f2b317b24"></a></td>
<td className="doxyEnumItemDescription">
<p>Not known (or not reported)</p>
<p>(= 0)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_BOARD_PICO<a id="gga0c1eac9fba16c7879c205e80e026eb84ab5236c907c846edca6795341fd696afc"></a></td>
<td className="doxyEnumItemDescription">
<p>Raspberry Pi Pico (RP2040)</p>
<p>(= 1)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_BOARD_PICO_W<a id="gga0c1eac9fba16c7879c205e80e026eb84a00a49a4a176b662e4e72ce0c7bf4708a"></a></td>
<td className="doxyEnumItemDescription">
<p>Raspberry Pi Pico W (RP2040, WiFi)</p>
<p>(= 2)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_BOARD_PICO2<a id="gga0c1eac9fba16c7879c205e80e026eb84abcbd2760c42d3b71d830f7fc53c7d15a"></a></td>
<td className="doxyEnumItemDescription">
<p>Raspberry Pi Pico 2 (RP2350)</p>
<p>(= 3)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_BOARD_PICO2_W<a id="gga0c1eac9fba16c7879c205e80e026eb84aa5e42d75b5af7484fdf726cb9923dd89"></a></td>
<td className="doxyEnumItemDescription">
<p>Raspberry Pi Pico 2 W (RP2350, WiFi)</p>
<p>(= 4)</p>
</td>
</tr>

</table>
</dd>
</dl>

<p>Definition at line 54 of file info.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ga0c1eac9fba16c7879c205e80e026eb84">54</a></span><span className="doxyLineContent"><span className="doxyHighlightKeyword">typedef</span><span className="doxyHighlight"> </span><span className="doxyHighlightKeyword">enum</span><span className="doxyHighlight"> &#123;</span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gga0c1eac9fba16c7879c205e80e026eb84ae5efcc30dd16a73b45bbc60f2b317b24">55</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#gga0c1eac9fba16c7879c205e80e026eb84ae5efcc30dd16a73b45bbc60f2b317b24">PICOBOOT_BOARD_UNKNOWN</a> = 0, </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gga0c1eac9fba16c7879c205e80e026eb84ab5236c907c846edca6795341fd696afc">56</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#gga0c1eac9fba16c7879c205e80e026eb84ab5236c907c846edca6795341fd696afc">PICOBOOT_BOARD_PICO</a> = 1,    </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gga0c1eac9fba16c7879c205e80e026eb84a00a49a4a176b662e4e72ce0c7bf4708a">57</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#gga0c1eac9fba16c7879c205e80e026eb84a00a49a4a176b662e4e72ce0c7bf4708a">PICOBOOT_BOARD_PICO_W</a> = 2,  </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gga0c1eac9fba16c7879c205e80e026eb84abcbd2760c42d3b71d830f7fc53c7d15a">58</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#gga0c1eac9fba16c7879c205e80e026eb84abcbd2760c42d3b71d830f7fc53c7d15a">PICOBOOT_BOARD_PICO2</a> = 3,   </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gga0c1eac9fba16c7879c205e80e026eb84aa5e42d75b5af7484fdf726cb9923dd89">59</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#gga0c1eac9fba16c7879c205e80e026eb84aa5e42d75b5af7484fdf726cb9923dd89">PICOBOOT_BOARD_PICO2_W</a> = 4, </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber">60</span><span className="doxyLineContent"><span className="doxyHighlight">} <a href="#ga0c1eac9fba16c7879c205e80e026eb84">picoboot_board_t</a>;</span></span></div>

</div>

</div>
</div>

</div>

<div className="doxySectionDef">

## Functions

### picoboot\_info\_get() \{#gaa6061e9bc1f46fbb4d6d803e00f0ad7f}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_info_get (<a href="/gc/picoboot-v2/libpicoboot/api/picoboot-info-t">picoboot_info_t</a> * info)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Read PicoBoot's info block.</p>


<p>Safe to call without PicoBoot. Succeeds on any PicoBoot with an info block, also one this library is not compatible with, so callers can inspect firmware_version.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">info</td>
<td className="doxyParamItemDescription"><p>where to store the info block; may be NULL to only check for PicoBoot</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a>, or <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a29c0099d32499b03a7ee0923645b7f4b">PICOBOOT_ERR_NOT_FOUND</a> if no PicoBoot answered</p></dd>
</dl>


<p>Definition at line 161 of file info.h.</p>

</div>
</div>

### picoboot\_is\_compatible() \{#ga8762caf408d32ce8d9789f9c51f6af4e}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">bool picoboot_is_compatible (const <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-info-t">picoboot_info_t</a> * info)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Check whether a PicoBoot firmware is compatible with this library.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">info</td>
<td className="doxyParamItemDescription"><p>the info block read by <a href="#gaa6061e9bc1f46fbb4d6d803e00f0ad7f">picoboot_info_get()</a></p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p>true if the firmware version is at least <a href="#ga6fbf7ebd208dc502e05f61eeccdf2e12">picoboot_min_firmware_version()</a></p></dd>
</dl>


<p>Definition at line 141 of file info.h.</p>

</div>
</div>

### picoboot\_is\_present() \{#gaa1ddd128ef26f1d807213040fbfc8e9d}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">bool picoboot_is_present (void)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Check whether a PicoBoot answers the info block.</p>


<p>Safe to call without PicoBoot.</p>


<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p>true if PicoBoot is present</p></dd>
</dl>


<p>Definition at line 150 of file info.h.</p>

</div>
</div>

### picoboot\_min\_firmware\_version() \{#ga6fbf7ebd208dc502e05f61eeccdf2e12}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_version_t picoboot_min_firmware_version (void)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>The minimum PicoBoot firmware version compatible with this library.</p>


<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p>PICOBOOT_MIN_FIRMWARE_MAJOR.PICOBOOT_MIN_FIRMWARE_MINOR.PICOBOOT_MIN_FIRMWARE_PATCH</p></dd>
</dl>


<p>Definition at line 133 of file info.h.</p>

</div>
</div>

</div>

<div className="doxySectionDef">

## Macro Definitions

### PICOBOOT\_DEVICE\_GAMEID \{#gaa9f8d652810968cb6af7d59496489a25}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">#define PICOBOOT_DEVICE_GAMEID&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 10)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Device bit: GameID (<a href="/gc/picoboot-v2/libpicoboot/api/gameid">GameID</a>).</p>

<p>Definition at line 95 of file info.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gaa9f8d652810968cb6af7d59496489a25">95</a></span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">#define PICOBOOT_DEVICE_GAMEID (1u &lt;&lt; 10)</span></span></div>

</div>

</div>
</div>

### PICOBOOT\_DEVICE\_GPIO \{#ga4e764ab5ef75da9f69b9c972b24ad44e}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">#define PICOBOOT_DEVICE_GPIO&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 13)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Device bit: GPIO, the 8 pins of the emulated Walrus dev-kit board (<a href="/gc/picoboot-v2/libpicoboot/api/gpio">GPIO</a>).</p>

<p>Definition at line 110 of file info.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ga4e764ab5ef75da9f69b9c972b24ad44e">110</a></span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">#define PICOBOOT_DEVICE_GPIO (1u &lt;&lt; 13)</span></span></div>

</div>

</div>
</div>

### PICOBOOT\_DEVICE\_I2C \{#ga92c7ed29573b9eceef3b3d859f78e7f0}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">#define PICOBOOT_DEVICE_I2C&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 9)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Device bit: I2C bridge (<a href="/gc/picoboot-v2/libpicoboot/api/i2c">I2C bridge</a>).</p>

<p>Definition at line 90 of file info.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ga92c7ed29573b9eceef3b3d859f78e7f0">90</a></span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">#define PICOBOOT_DEVICE_I2C (1u &lt;&lt; 9)</span></span></div>

</div>

</div>
</div>

### PICOBOOT\_DEVICE\_ROM \{#ga03dd71765a8d361d9e6c289aec586944}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">#define PICOBOOT_DEVICE_ROM&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 0)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Device bit: IPL ROM, serves the boot payload (enabled = ROM shadowing on).</p>

<p>Definition at line 65 of file info.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ga03dd71765a8d361d9e6c289aec586944">65</a></span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">#define PICOBOOT_DEVICE_ROM (1u &lt;&lt; 0)</span></span></div>

</div>

</div>
</div>

### PICOBOOT\_DEVICE\_RTC \{#ga692241676a57e343aa49be97ed49629b}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">#define PICOBOOT_DEVICE_RTC&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 1)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Device bit: RTC emulation.</p>

<p>Definition at line 70 of file info.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ga692241676a57e343aa49be97ed49629b">70</a></span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">#define PICOBOOT_DEVICE_RTC (1u &lt;&lt; 1)</span></span></div>

</div>

</div>
</div>

### PICOBOOT\_DEVICE\_SETTINGS \{#gae0802f9ec1a89a91387e50b95a35b994}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">#define PICOBOOT_DEVICE_SETTINGS&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 11)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Device bit: persistent settings (<a href="/gc/picoboot-v2/libpicoboot/api/settings">Settings</a>).</p>

<p>Definition at line 100 of file info.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gae0802f9ec1a89a91387e50b95a35b994">100</a></span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">#define PICOBOOT_DEVICE_SETTINGS (1u &lt;&lt; 11)</span></span></div>

</div>

</div>
</div>

### PICOBOOT\_DEVICE\_SRAM \{#gaa89dd95ef78dc2991afde03e13e005dc}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">#define PICOBOOT_DEVICE_SRAM&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 2)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Device bit: SRAM emulation, kept in the Pico's flash.</p>

<p>Definition at line 75 of file info.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gaa89dd95ef78dc2991afde03e13e005dc">75</a></span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">#define PICOBOOT_DEVICE_SRAM (1u &lt;&lt; 2)</span></span></div>

</div>

</div>
</div>

### PICOBOOT\_DEVICE\_UART \{#ga4a2a888b80e5dad80f9af4ac019686c9}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">#define PICOBOOT_DEVICE_UART&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 3)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Device bit: UART, the serial port of the emulated Walrus dev-kit board.</p>

<p>Definition at line 80 of file info.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ga4a2a888b80e5dad80f9af4ac019686c9">80</a></span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">#define PICOBOOT_DEVICE_UART (1u &lt;&lt; 3)</span></span></div>

</div>

</div>
</div>

### PICOBOOT\_DEVICE\_UPDATE \{#ga94987fe58bd1e67b9db600e825978d10}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">#define PICOBOOT_DEVICE_UPDATE&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 12)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Device bit: firmware + payload update (<a href="/gc/picoboot-v2/libpicoboot/api/update">Update</a>).</p>

<p>Definition at line 105 of file info.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ga94987fe58bd1e67b9db600e825978d10">105</a></span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">#define PICOBOOT_DEVICE_UPDATE (1u &lt;&lt; 12)</span></span></div>

</div>

</div>
</div>

### PICOBOOT\_DEVICE\_WIFI \{#ga26e85125d155e7329a6430c6f5826176}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">#define PICOBOOT_DEVICE_WIFI&nbsp;&nbsp;&nbsp;(1u &lt;&lt; 8)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Device bit: WiFi (<a href="/gc/picoboot-v2/libpicoboot/api/wifi">WiFi</a>, <a href="/gc/picoboot-v2/libpicoboot/api/net">Network interface</a>).</p>

<p>Definition at line 85 of file info.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ga26e85125d155e7329a6430c6f5826176">85</a></span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">#define PICOBOOT_DEVICE_WIFI (1u &lt;&lt; 8)</span></span></div>

</div>

</div>
</div>

### PICOBOOT\_MIN\_FIRMWARE\_MAJOR \{#ga4a41e09fdfdacc6e410ef941c5f8d54f}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">#define PICOBOOT_MIN_FIRMWARE_MAJOR&nbsp;&nbsp;&nbsp;0u</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Minimum PicoBoot firmware major version compatible with this library.</p>

<p>Definition at line 30 of file info.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ga4a41e09fdfdacc6e410ef941c5f8d54f">30</a></span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">#define PICOBOOT_MIN_FIRMWARE_MAJOR 0u</span></span></div>

</div>

</div>
</div>

### PICOBOOT\_MIN\_FIRMWARE\_MINOR \{#gab18fc2c40263144c9baa2a3fe40fb4cf}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">#define PICOBOOT_MIN_FIRMWARE_MINOR&nbsp;&nbsp;&nbsp;4u</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Minimum PicoBoot firmware minor version compatible with this library.</p>

<p>Definition at line 35 of file info.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gab18fc2c40263144c9baa2a3fe40fb4cf">35</a></span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">#define PICOBOOT_MIN_FIRMWARE_MINOR 4u</span></span></div>

</div>

</div>
</div>

### PICOBOOT\_MIN\_FIRMWARE\_PATCH \{#ga7e4bed43137d83db620c2b3ba93e573c}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">#define PICOBOOT_MIN_FIRMWARE_PATCH&nbsp;&nbsp;&nbsp;0u</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Minimum PicoBoot firmware patch version compatible with this library.</p>

<p>Definition at line 40 of file info.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ga7e4bed43137d83db620c2b3ba93e573c">40</a></span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">#define PICOBOOT_MIN_FIRMWARE_PATCH 0u</span></span></div>

</div>

</div>
</div>

</div>

<hr/>

<p className="doxyGeneratedBy">Generated via <a href="https://xpack.github.io/doxygen2docusaurus">doxygen2docusaurus</a> 2.2.8 by <a href="https://www.doxygen.nl">Doxygen</a> 1.18.0.</p>

</div>
