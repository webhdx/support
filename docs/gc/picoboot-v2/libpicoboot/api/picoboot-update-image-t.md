---

# DO NOT EDIT!
# Automatically generated via doxygen2docusaurus by Doxygen.

title: picoboot_update_image_t
slug: /gc/picoboot-v2/libpicoboot/api/picoboot-update-image-t
custom_edit_url: null
toc_max_heading_level: 4
keywords:
  - doxygen
  - reference
  - struct

---

<div className="doxyPage">

# `picoboot_update_image_t` Struct

<p>A release UF2 split into the firmware and the payload. <a href="#details">More...</a></p>

## Declaration

<div className="doxyDeclaration">
struct picoboot_update_image_t &#123; ... }
</div>

## Included Headers

<div className="doxyIncludesList">
&#35;include &lt;picoboot/update.h&gt;
</div>

## Public Member Attributes Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/info#ga0c1eac9fba16c7879c205e80e026eb84">picoboot_board_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a902fdba7a2cf22a830e9fd48961244d3">board</a></td>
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
<td className="doxyMemberIndexItemType" align="left" vAlign="top">bool</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a5726e2776984ef6e5d2ebbee85663bdf">full_rom</a></td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#adbd4de0075730238a9c53cb6ce5e2b67">version_string</a>[32]</td>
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
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/picoboot-version-t">picoboot_version_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a528f834692cabac97a3c33f7487c98b3">version</a></td>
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
<td className="doxyMemberIndexItemType" align="left" vAlign="top">u8 *</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a787ffe292fb10b9cfb5390cbb3368b60">firmware</a></td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a7e3e76bf8c5712279aab6f36de835b40">firmware_bytes</a></td>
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
<td className="doxyMemberIndexItemType" align="left" vAlign="top">u8 *</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a44ba22529f231fc7b34b70d3c28df492">payload</a></td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ae598b316fe3179ddf98d8cb9d8772698">payload_bytes</a></td>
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

<p>A release UF2 split into the firmware and the payload.</p>

<p>Definition at line 43 of file update.h.</p>


<div className="doxySectionDef">

## Public Member Attributes

### board \{#a902fdba7a2cf22a830e9fd48961244d3}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_board_t picoboot_update_image_t::board</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>The board the firmware is for (its binary info pico_board)</p>


<p>Definition at line 44 of file update.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a902fdba7a2cf22a830e9fd48961244d3">44</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="/gc/picoboot-v2/libpicoboot/api/info#ga0c1eac9fba16c7879c205e80e026eb84">picoboot_board_t</a> <a href="#a902fdba7a2cf22a830e9fd48961244d3">board</a>;     </span></span></div>

</div>

</div>
</div>

### firmware \{#a787ffe292fb10b9cfb5390cbb3368b60}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u8* picoboot_update_image_t::firmware</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Flash [0, firmware_bytes)</p>


<p>Definition at line 49 of file update.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a787ffe292fb10b9cfb5390cbb3368b60">49</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u8 *<a href="#a787ffe292fb10b9cfb5390cbb3368b60">firmware</a>;               </span></span></div>

</div>

</div>
</div>

### firmware\_bytes \{#a7e3e76bf8c5712279aab6f36de835b40}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u32 picoboot_update_image_t::firmware_bytes</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Size of the firmware</p>


<p>Definition at line 50 of file update.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a7e3e76bf8c5712279aab6f36de835b40">50</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u32 <a href="#a7e3e76bf8c5712279aab6f36de835b40">firmware_bytes</a>;         </span></span></div>

</div>

</div>
</div>

### full\_rom \{#a5726e2776984ef6e5d2ebbee85663bdf}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">bool picoboot_update_image_t::full_rom</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>True if the firmware is a full-ROM build</p>


<p>Definition at line 46 of file update.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a5726e2776984ef6e5d2ebbee85663bdf">46</a></span><span className="doxyLineContent"><span className="doxyHighlight">    </span><span className="doxyHighlightKeywordType">bool</span><span className="doxyHighlight"> <a href="#a5726e2776984ef6e5d2ebbee85663bdf">full_rom</a>;              </span></span></div>

</div>

</div>
</div>

### payload \{#a44ba22529f231fc7b34b70d3c28df492}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u8* picoboot_update_image_t::payload</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Flash [payload_offset, + payload_bytes)</p>


<p>Definition at line 51 of file update.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a44ba22529f231fc7b34b70d3c28df492">51</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u8 *<a href="#a44ba22529f231fc7b34b70d3c28df492">payload</a>;                </span></span></div>

</div>

</div>
</div>

### payload\_bytes \{#ae598b316fe3179ddf98d8cb9d8772698}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u32 picoboot_update_image_t::payload_bytes</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Size of the payload</p>


<p>Definition at line 52 of file update.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ae598b316fe3179ddf98d8cb9d8772698">52</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u32 <a href="#ae598b316fe3179ddf98d8cb9d8772698">payload_bytes</a>;          </span></span></div>

</div>

</div>
</div>

### version \{#a528f834692cabac97a3c33f7487c98b3}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_version_t picoboot_update_image_t::version</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>The same as numbers (its image tag), to compare versions</p>


<p>Definition at line 48 of file update.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a528f834692cabac97a3c33f7487c98b3">48</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-version-t">picoboot_version_t</a> <a href="#a528f834692cabac97a3c33f7487c98b3">version</a>; </span></span></div>

</div>

</div>
</div>

### version\_string \{#adbd4de0075730238a9c53cb6ce5e2b67}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">char picoboot_update_image_t::version_string[32]</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>The firmware's version (its binary info program version)</p>


<p>Definition at line 47 of file update.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#adbd4de0075730238a9c53cb6ce5e2b67">47</a></span><span className="doxyLineContent"><span className="doxyHighlight">    </span><span className="doxyHighlightKeywordType">char</span><span className="doxyHighlight"> <a href="#adbd4de0075730238a9c53cb6ce5e2b67">version_string</a>[32];    </span></span></div>

</div>

</div>
</div>

</div>

<hr/>

The documentation for this struct was generated from the following file:

<ul>
<li>update.h</li>
</ul>

<hr/>

<p className="doxyGeneratedBy">Generated via <a href="https://xpack.github.io/doxygen2docusaurus">doxygen2docusaurus</a> 2.2.8 by <a href="https://www.doxygen.nl">Doxygen</a> 1.18.0.</p>

</div>
