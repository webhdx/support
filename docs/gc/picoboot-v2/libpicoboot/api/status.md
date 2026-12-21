---

# DO NOT EDIT!
# Automatically generated via doxygen2docusaurus by Doxygen.

title: Status codes
slug: /gc/picoboot-v2/libpicoboot/api/status
custom_edit_url: null
toc_max_heading_level: 4
keywords:
  - doxygen
  - reference
  - group

---

<div className="doxyPage">

# Status codes

<p>Status codes returned by every libpicoboot module. <a href="#details">More...</a></p>

## Enumerations Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">enum</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top">picoboot_status_t &#123; <a href="#gacf0bc69dae75079ce92c035abc4e4549">...</a> }</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Result of a libpicoboot call. <a href="#gacf0bc69dae75079ce92c035abc4e4549">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

</table>

## Description \{#details}

<p>Status codes returned by every libpicoboot module.</p>


<p>Functions return <a href="#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a> on success and a negative code on failure.</p>


<div className="doxySectionDef">

## Enumerations

### picoboot\_status\_t \{#gacf0bc69dae75079ce92c035abc4e4549}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">enum picoboot_status_t </td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Result of a libpicoboot call.</p>

<dl className="doxyEnumList">
<dt className="doxyEnumTableTitle">Enumeration values</dt>
<dd>
<table className="doxyEnumTable">

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_OK<a id="ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059"></a></td>
<td className="doxyEnumItemDescription">
<p>Success</p>
<p>(= 0)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_ERR_NOT_FOUND<a id="ggacf0bc69dae75079ce92c035abc4e4549a29c0099d32499b03a7ee0923645b7f4b"></a></td>
<td className="doxyEnumItemDescription">
<p>PicoBoot or the requested device is not present</p>
<p>(= -1)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_ERR_TIMEOUT<a id="ggacf0bc69dae75079ce92c035abc4e4549a53f6e4a09775b504c46177de5fabb5aa"></a></td>
<td className="doxyEnumItemDescription">
<p>The device did not answer in time</p>
<p>(= -2)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_ERR_INVALID_ARG<a id="ggacf0bc69dae75079ce92c035abc4e4549ac8862d91c6c093c11159eac49d24c14a"></a></td>
<td className="doxyEnumItemDescription">
<p>NULL pointer, bad length, or out-of-range value</p>
<p>(= -3)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_ERR_BUSY<a id="ggacf0bc69dae75079ce92c035abc4e4549a55307540fdc95c62fde53d095cbdcb3c"></a></td>
<td className="doxyEnumItemDescription">
<p>Another operation is still in progress</p>
<p>(= -4)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_ERR_NOT_READY<a id="ggacf0bc69dae75079ce92c035abc4e4549a414ab026f7060afe943b609320eaea13"></a></td>
<td className="doxyEnumItemDescription">
<p>The device is not initialized yet</p>
<p>(= -5)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_ERR_IO<a id="ggacf0bc69dae75079ce92c035abc4e4549a30f420a9fdd7c2c6b2567f7635faf12f"></a></td>
<td className="doxyEnumItemDescription">
<p>EXI, protocol, or checksum error</p>
<p>(= -6)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_ERR_NACK_ADDRESS<a id="ggacf0bc69dae75079ce92c035abc4e4549abf627a85a7f38183f6736befdc1ff384"></a></td>
<td className="doxyEnumItemDescription">
<p>I2C: no device ACKed the address</p>
<p>(= -7)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_ERR_NACK_DATA<a id="ggacf0bc69dae75079ce92c035abc4e4549a4347ecc0c1ef233d7ccd06180508b01d"></a></td>
<td className="doxyEnumItemDescription">
<p>I2C: a written byte was NACKed</p>
<p>(= -8)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_ERR_DRIVER<a id="ggacf0bc69dae75079ce92c035abc4e4549a25c6294c9d9f357123d240b92d6ea8b8"></a></td>
<td className="doxyEnumItemDescription">
<p>Error from a driver in the PicoBoot firmware</p>
<p>(= -9)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_ERR_INVALID_VERSION<a id="ggacf0bc69dae75079ce92c035abc4e4549ac38d09a9ff2bd2c30e21276daf11d4f4"></a></td>
<td className="doxyEnumItemDescription">
<p>The firmware version is incompatible with this library</p>
<p>(= -10)</p>
</td>
</tr>

</table>
</dd>
</dl>

<p>Definition at line 26 of file status.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gacf0bc69dae75079ce92c035abc4e4549">26</a></span><span className="doxyLineContent"><span className="doxyHighlightKeyword">typedef</span><span className="doxyHighlight"> </span><span className="doxyHighlightKeyword">enum</span><span className="doxyHighlight"> &#123;</span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">27</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a> = 0,                    </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggacf0bc69dae75079ce92c035abc4e4549a29c0099d32499b03a7ee0923645b7f4b">28</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggacf0bc69dae75079ce92c035abc4e4549a29c0099d32499b03a7ee0923645b7f4b">PICOBOOT_ERR_NOT_FOUND</a> = -1,        </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggacf0bc69dae75079ce92c035abc4e4549a53f6e4a09775b504c46177de5fabb5aa">29</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggacf0bc69dae75079ce92c035abc4e4549a53f6e4a09775b504c46177de5fabb5aa">PICOBOOT_ERR_TIMEOUT</a> = -2,          </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggacf0bc69dae75079ce92c035abc4e4549ac8862d91c6c093c11159eac49d24c14a">30</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggacf0bc69dae75079ce92c035abc4e4549ac8862d91c6c093c11159eac49d24c14a">PICOBOOT_ERR_INVALID_ARG</a> = -3,      </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggacf0bc69dae75079ce92c035abc4e4549a55307540fdc95c62fde53d095cbdcb3c">31</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggacf0bc69dae75079ce92c035abc4e4549a55307540fdc95c62fde53d095cbdcb3c">PICOBOOT_ERR_BUSY</a> = -4,             </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggacf0bc69dae75079ce92c035abc4e4549a414ab026f7060afe943b609320eaea13">32</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggacf0bc69dae75079ce92c035abc4e4549a414ab026f7060afe943b609320eaea13">PICOBOOT_ERR_NOT_READY</a> = -5,        </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggacf0bc69dae75079ce92c035abc4e4549a30f420a9fdd7c2c6b2567f7635faf12f">33</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggacf0bc69dae75079ce92c035abc4e4549a30f420a9fdd7c2c6b2567f7635faf12f">PICOBOOT_ERR_IO</a> = -6,               </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggacf0bc69dae75079ce92c035abc4e4549abf627a85a7f38183f6736befdc1ff384">34</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggacf0bc69dae75079ce92c035abc4e4549abf627a85a7f38183f6736befdc1ff384">PICOBOOT_ERR_NACK_ADDRESS</a> = -7,     </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggacf0bc69dae75079ce92c035abc4e4549a4347ecc0c1ef233d7ccd06180508b01d">35</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggacf0bc69dae75079ce92c035abc4e4549a4347ecc0c1ef233d7ccd06180508b01d">PICOBOOT_ERR_NACK_DATA</a> = -8,        </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggacf0bc69dae75079ce92c035abc4e4549a25c6294c9d9f357123d240b92d6ea8b8">36</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggacf0bc69dae75079ce92c035abc4e4549a25c6294c9d9f357123d240b92d6ea8b8">PICOBOOT_ERR_DRIVER</a> = -9,           </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggacf0bc69dae75079ce92c035abc4e4549ac38d09a9ff2bd2c30e21276daf11d4f4">37</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggacf0bc69dae75079ce92c035abc4e4549ac38d09a9ff2bd2c30e21276daf11d4f4">PICOBOOT_ERR_INVALID_VERSION</a> = -10, </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber">39</span><span className="doxyLineContent"><span className="doxyHighlight">} <a href="#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a>;</span></span></div>

</div>

</div>
</div>

</div>

<hr/>

<p className="doxyGeneratedBy">Generated via <a href="https://xpack.github.io/doxygen2docusaurus">doxygen2docusaurus</a> 2.2.8 by <a href="https://www.doxygen.nl">Doxygen</a> 1.18.0.</p>

</div>
