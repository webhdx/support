---

# DO NOT EDIT!
# Automatically generated via doxygen2docusaurus by Doxygen.

title: GameID
slug: /gc/picoboot-v2/libpicoboot/api/gameid
custom_edit_url: null
toc_max_heading_level: 4
keywords:
  - doxygen
  - reference
  - group

---

<div className="doxyPage">

# GameID

<p>Tell PicoBoot which game is booting, read it back. <a href="#details">More...</a></p>

## Classes Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">struct</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/picoboot-gameid-t">picoboot_gameid_t</a></td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>The game a loader is booting. <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-gameid-t#details">More...</a></p>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga36590f2c9326d99a5c4eee55d57eeeba">picoboot_gameid_set</a> (const picoboot_gameid_t *game_id)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Send a GameID to PicoBoot. <a href="#ga36590f2c9326d99a5c4eee55d57eeeba">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#gab6685d8ec44d8bd62703a0e1f78fbaa6">picoboot_gameid_set_from_disc</a> (const void *disc_header, u64 hash)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Send a GameID built from a disc header and a boot-file hash. <a href="#gab6685d8ec44d8bd62703a0e1f78fbaa6">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga274f5b92ddfdae2f3025419ebbfaa3e5">picoboot_gameid_clear</a> (void)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Clear the GameID (no game running, e.g. back in the loader's menu). <a href="#ga274f5b92ddfdae2f3025419ebbfaa3e5">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga3d3c82fa36d46fe41f71e0574b94a229">picoboot_gameid_get</a> (picoboot_gameid_t *game_id)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Read the GameID PicoBoot holds. <a href="#ga3d3c82fa36d46fe41f71e0574b94a229">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

</table>

## Description \{#details}

<p>Tell PicoBoot which game is booting, read it back.</p>


<p>PicoBoot keeps the last GameID in RAM while it has power. A loader sets it before booting a game, and clears it when back in its menu.</p>


<div className="doxySectionDef">

## Functions

### picoboot\_gameid\_clear() \{#ga274f5b92ddfdae2f3025419ebbfaa3e5}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_gameid_clear (void)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Clear the GameID (no game running, e.g. back in the loader's menu).</p>


<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a> or an error from <a href="#ga36590f2c9326d99a5c4eee55d57eeeba">picoboot_gameid_set()</a></p></dd>
</dl>


<p>Definition at line 65 of file gameid.h.</p>

</div>
</div>

### picoboot\_gameid\_get() \{#ga3d3c82fa36d46fe41f71e0574b94a229}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_gameid_get (<a href="/gc/picoboot-v2/libpicoboot/api/picoboot-gameid-t">picoboot_gameid_t</a> * game_id)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Read the GameID PicoBoot holds.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">game_id</td>
<td className="doxyParamItemDescription"><p>where to store it</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a>, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549ac8862d91c6c093c11159eac49d24c14a">PICOBOOT_ERR_INVALID_ARG</a> for NULL, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a29c0099d32499b03a7ee0923645b7f4b">PICOBOOT_ERR_NOT_FOUND</a> without PicoBoot / GameID, or <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a30f420a9fdd7c2c6b2567f7635faf12f">PICOBOOT_ERR_IO</a></p></dd>
</dl>


<p>Definition at line 74 of file gameid.h.</p>

</div>
</div>

### picoboot\_gameid\_set() \{#ga36590f2c9326d99a5c4eee55d57eeeba}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_gameid_set (const <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-gameid-t">picoboot_gameid_t</a> * game_id)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Send a GameID to PicoBoot.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">game_id</td>
<td className="doxyParamItemDescription"><p>the game to report</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a>, or <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a29c0099d32499b03a7ee0923645b7f4b">PICOBOOT_ERR_NOT_FOUND</a> if no PicoBoot with GameID is present (nothing is written to the bus then)</p></dd>
</dl>


<p>Definition at line 46 of file gameid.h.</p>

</div>
</div>

### picoboot\_gameid\_set\_from\_disc() \{#gab6685d8ec44d8bd62703a0e1f78fbaa6}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_gameid_set_from_disc (const void * disc_header, u64 hash)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Send a GameID built from a disc header and a boot-file hash.</p>


<p>Pass disc_header == NULL with a non-zero hash for a DOL without a disc header. Pass both NULL / 0 to clear.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">disc_header</td>
<td className="doxyParamItemDescription"><p>the GameCube disc header (its first 0x40 bytes), or NULL</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">hash</td>
<td className="doxyParamItemDescription"><p>the loader's hash of the boot file, 0 if none</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a> or an error from <a href="#ga36590f2c9326d99a5c4eee55d57eeeba">picoboot_gameid_set()</a></p></dd>
</dl>


<p>Definition at line 58 of file gameid.h.</p>

</div>
</div>

</div>

<hr/>

<p className="doxyGeneratedBy">Generated via <a href="https://xpack.github.io/doxygen2docusaurus">doxygen2docusaurus</a> 2.2.8 by <a href="https://www.doxygen.nl">Doxygen</a> 1.18.0.</p>

</div>
