---

# DO NOT EDIT!
# Automatically generated via doxygen2docusaurus by Doxygen.

title: Flash
slug: /gc/picoboot-v2/libpicoboot/api/flash
custom_edit_url: null
toc_max_heading_level: 4
keywords:
  - doxygen
  - reference
  - group

---

<div className="doxyPage">

# Flash

<p>Read the Pico's flash: the firmware and the boot payload. <a href="#details">More...</a></p>

## Functions Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">s32</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#gae0d1b4a51cbae494f5cd8150429a2c7b">picoboot_flash_read</a> (u32 offset, void *buffer, u32 length)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Read bytes from the Pico's flash. <a href="#gae0d1b4a51cbae494f5cd8150429a2c7b">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

</table>

## Description \{#details}

<p>Read the Pico's flash: the firmware and the boot payload.</p>


<p>Every PicoBoot build answers flash reads. Writing a new firmware + payload is <a href="/gc/picoboot-v2/libpicoboot/api/update">Update</a>.</p>


<div className="doxySectionDef">

## Functions

### picoboot\_flash\_read() \{#gae0d1b4a51cbae494f5cd8150429a2c7b}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">s32 picoboot_flash_read (u32 offset, void * buffer, u32 length)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Read bytes from the Pico's flash.</p>


<p>The firmware starts at offset 0, the boot payload at <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-info-t#af31470dd0bf07fdd843efde934bc7f8f">picoboot_info_t.payload_offset</a>. Reads at about 1 MB/s; the last 4 KB block is cached, so sequential small reads are cheap.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">offset</td>
<td className="doxyParamItemDescription"><p>flash offset to read from</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">buffer</td>
<td className="doxyParamItemDescription"><p>where to store the bytes</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">length</td>
<td className="doxyParamItemDescription"><p>number of bytes to read</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p>the number of bytes read (&gt;= 0, short only at the end of flash), or a negative <a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a> on error</p></dd>
</dl>


<p>Definition at line 39 of file flash.h.</p>

</div>
</div>

</div>

<hr/>

<p className="doxyGeneratedBy">Generated via <a href="https://xpack.github.io/doxygen2docusaurus">doxygen2docusaurus</a> 2.2.8 by <a href="https://www.doxygen.nl">Doxygen</a> 1.18.0.</p>

</div>
