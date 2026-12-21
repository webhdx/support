---

# DO NOT EDIT!
# Automatically generated via doxygen2docusaurus by Doxygen.

title: picoboot_i2c_info_t
slug: /gc/picoboot-v2/libpicoboot/api/picoboot-i2c-info-t
custom_edit_url: null
toc_max_heading_level: 4
keywords:
  - doxygen
  - reference
  - struct

---

<div className="doxyPage">

# `picoboot_i2c_info_t` Struct

<p>The bus: its pins, their levels and its clock. <a href="#details">More...</a></p>

## Declaration

<div className="doxyDeclaration">
struct picoboot_i2c_info_t &#123; ... }
</div>

## Included Headers

<div className="doxyIncludesList">
&#35;include &lt;picoboot/i2c.h&gt;
</div>

## Public Member Attributes Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">u8</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#acd8aef530821c5c4608e55a7291d3641">sda_pin</a></td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#af518d90a63913df726a2851b6df98476">scl_pin</a></td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a44abefae515189066be8e2870235680a">sda_high</a></td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a4b84df3e868257bb13a4695dcaf2ee55">scl_high</a></td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a8a2e840f474384afb0c6be0918174502">speed_hz</a></td>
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

<p>The bus: its pins, their levels and its clock.</p>

<p>Definition at line 41 of file i2c.h.</p>


<div className="doxySectionDef">

## Public Member Attributes

### scl\_high \{#a4b84df3e868257bb13a4695dcaf2ee55}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">bool picoboot_i2c_info_t::scl_high</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>SCL level right now</p>


<p>Definition at line 45 of file i2c.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a4b84df3e868257bb13a4695dcaf2ee55">45</a></span><span className="doxyLineContent"><span className="doxyHighlight">    </span><span className="doxyHighlightKeywordType">bool</span><span className="doxyHighlight"> <a href="#a4b84df3e868257bb13a4695dcaf2ee55">scl_high</a>; </span></span></div>

</div>

</div>
</div>

### scl\_pin \{#af518d90a63913df726a2851b6df98476}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u8 picoboot_i2c_info_t::scl_pin</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Pico GPIO of SCL</p>


<p>Definition at line 43 of file i2c.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#af518d90a63913df726a2851b6df98476">43</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u8 <a href="#af518d90a63913df726a2851b6df98476">scl_pin</a>;    </span></span></div>

</div>

</div>
</div>

### sda\_high \{#a44abefae515189066be8e2870235680a}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">bool picoboot_i2c_info_t::sda_high</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>SDA level right now</p>


<p>Definition at line 44 of file i2c.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a44abefae515189066be8e2870235680a">44</a></span><span className="doxyLineContent"><span className="doxyHighlight">    </span><span className="doxyHighlightKeywordType">bool</span><span className="doxyHighlight"> <a href="#a44abefae515189066be8e2870235680a">sda_high</a>; </span></span></div>

</div>

</div>
</div>

### sda\_pin \{#acd8aef530821c5c4608e55a7291d3641}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u8 picoboot_i2c_info_t::sda_pin</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Pico GPIO of SDA</p>


<p>Definition at line 42 of file i2c.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#acd8aef530821c5c4608e55a7291d3641">42</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u8 <a href="#acd8aef530821c5c4608e55a7291d3641">sda_pin</a>;    </span></span></div>

</div>

</div>
</div>

### speed\_hz \{#a8a2e840f474384afb0c6be0918174502}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u32 picoboot_i2c_info_t::speed_hz</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Bus clock in Hz</p>


<p>Definition at line 46 of file i2c.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a8a2e840f474384afb0c6be0918174502">46</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u32 <a href="#a8a2e840f474384afb0c6be0918174502">speed_hz</a>;  </span></span></div>

</div>

</div>
</div>

</div>

<hr/>

The documentation for this struct was generated from the following file:

<ul>
<li>i2c.h</li>
</ul>

<hr/>

<p className="doxyGeneratedBy">Generated via <a href="https://xpack.github.io/doxygen2docusaurus">doxygen2docusaurus</a> 2.2.8 by <a href="https://www.doxygen.nl">Doxygen</a> 1.18.0.</p>

</div>
