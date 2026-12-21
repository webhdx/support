---

# DO NOT EDIT!
# Automatically generated via doxygen2docusaurus by Doxygen.

title: picoboot_gameid_t
slug: /gc/picoboot-v2/libpicoboot/api/picoboot-gameid-t
custom_edit_url: null
toc_max_heading_level: 4
keywords:
  - doxygen
  - reference
  - struct

---

<div className="doxyPage">

# `picoboot_gameid_t` Struct

<p>The game a loader is booting. <a href="#details">More...</a></p>

## Declaration

<div className="doxyDeclaration">
struct picoboot_gameid_t &#123; ... }
</div>

## Included Headers

<div className="doxyIncludesList">
&#35;include &lt;picoboot/gameid.h&gt;
</div>

## Public Member Attributes Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">bool</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a575232ae55e6d47b2729d0c639a28a30">is_set</a></td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a654fbd50eb4887e0dea0ad88565ea378">id</a>[7]</td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a3c891f0099bf983bfa7744b4b1c90086">disc</a></td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#acf2aa95e080b4eb1ede7576e9fe64805">revision</a></td>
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
<td className="doxyMemberIndexItemType" align="left" vAlign="top">u64</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#a1a934b1302025cbc315edcde5be5b9d3">hash</a></td>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ace35daca0bc8a11956ef63b0f59c8f72">name</a>[65]</td>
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

<p>The game a loader is booting.</p>

<p>Definition at line 30 of file gameid.h.</p>


<div className="doxySectionDef">

## Public Member Attributes

### disc \{#a3c891f0099bf983bfa7744b4b1c90086}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u8 picoboot_gameid_t::disc</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Disc number (0 = first)</p>


<p>Definition at line 33 of file gameid.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a3c891f0099bf983bfa7744b4b1c90086">33</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u8 <a href="#a3c891f0099bf983bfa7744b4b1c90086">disc</a>;       </span></span></div>

</div>

</div>
</div>

### hash \{#a1a934b1302025cbc315edcde5be5b9d3}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u64 picoboot_gameid_t::hash</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>The loader's hash of the boot file, 0 if none</p>


<p>Definition at line 35 of file gameid.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a1a934b1302025cbc315edcde5be5b9d3">35</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u64 <a href="#a1a934b1302025cbc315edcde5be5b9d3">hash</a>;      </span></span></div>

</div>

</div>
</div>

### id \{#a654fbd50eb4887e0dea0ad88565ea378}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">char picoboot_gameid_t::id[7]</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>6-byte GameCube disc ID (e.g. "GALE01"), NUL-terminated</p>


<p>Definition at line 32 of file gameid.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a654fbd50eb4887e0dea0ad88565ea378">32</a></span><span className="doxyLineContent"><span className="doxyHighlight">    </span><span className="doxyHighlightKeywordType">char</span><span className="doxyHighlight"> </span><span className="doxyHighlightKeywordType">id</span><span className="doxyHighlight">[7];    </span></span></div>

</div>

</div>
</div>

### is\_set \{#a575232ae55e6d47b2729d0c639a28a30}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">bool picoboot_gameid_t::is_set</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>true when a game is set, false when cleared</p>


<p>Definition at line 31 of file gameid.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#a575232ae55e6d47b2729d0c639a28a30">31</a></span><span className="doxyLineContent"><span className="doxyHighlight">    </span><span className="doxyHighlightKeywordType">bool</span><span className="doxyHighlight"> <a href="#a575232ae55e6d47b2729d0c639a28a30">is_set</a>;   </span></span></div>

</div>

</div>
</div>

### name \{#ace35daca0bc8a11956ef63b0f59c8f72}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">char picoboot_gameid_t::name[65]</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Game title, NUL-terminated</p>


<p>Definition at line 36 of file gameid.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ace35daca0bc8a11956ef63b0f59c8f72">36</a></span><span className="doxyLineContent"><span className="doxyHighlight">    </span><span className="doxyHighlightKeywordType">char</span><span className="doxyHighlight"> <a href="#ace35daca0bc8a11956ef63b0f59c8f72">name</a>[65]; </span></span></div>

</div>

</div>
</div>

### revision \{#acf2aa95e080b4eb1ede7576e9fe64805}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">u8 picoboot_gameid_t::revision</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">




<p>Disc revision</p>


<p>Definition at line 34 of file gameid.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#acf2aa95e080b4eb1ede7576e9fe64805">34</a></span><span className="doxyLineContent"><span className="doxyHighlight">    u8 <a href="#acf2aa95e080b4eb1ede7576e9fe64805">revision</a>;   </span></span></div>

</div>

</div>
</div>

</div>

<hr/>

The documentation for this struct was generated from the following file:

<ul>
<li>gameid.h</li>
</ul>

<hr/>

<p className="doxyGeneratedBy">Generated via <a href="https://xpack.github.io/doxygen2docusaurus">doxygen2docusaurus</a> 2.2.8 by <a href="https://www.doxygen.nl">Doxygen</a> 1.18.0.</p>

</div>
