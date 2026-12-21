---

# DO NOT EDIT!
# Automatically generated via doxygen2docusaurus by Doxygen.

title: I2C bridge
slug: /gc/picoboot-v2/libpicoboot/api/i2c
custom_edit_url: null
toc_max_heading_level: 4
keywords:
  - doxygen
  - reference
  - group

---

<div className="doxyPage">

# I2C bridge

<p>The I2C bus wired to the Pico: scan it, talk to a device by its address. <a href="#details">More...</a></p>

## Classes Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">struct</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/picoboot-i2c-info-t">picoboot_i2c_info_t</a></td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>The bus: its pins, their levels and its clock. <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-i2c-info-t#details">More...</a></p>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga050f94d943154dc228e90a2683dbd29b">picoboot_i2c_get_info</a> (picoboot_i2c_info_t *info)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Query the bus's GPIO pins, their levels and the bus clock. <a href="#ga050f94d943154dc228e90a2683dbd29b">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga30c7d71544a15c1c5bef1e4c61c4babb">picoboot_i2c_set_speed</a> (u32 clock_hz)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Set the bus clock. <a href="#ga30c7d71544a15c1c5bef1e4c61c4babb">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#gaf82bd266308494119aa63eda48f07d7a">picoboot_i2c_scan</a> (u8 address_map[16])</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Probe every address 0x08..0x77. <a href="#gaf82bd266308494119aa63eda48f07d7a">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">static bool</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga5f5bd73275365e199c6e6385327220e1">picoboot_i2c_scan_has</a> (const u8 address_map[16], u8 address)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Check whether an address ACKed in a scan. <a href="#ga5f5bd73275365e199c6e6385327220e1">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#gac59fb23e8b2944330375e10a7a76d1fd">picoboot_i2c_probe</a> (u8 address)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Check whether a device ACKs an address. <a href="#gac59fb23e8b2944330375e10a7a76d1fd">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga46113f28a7cc3ad0b9910572d4962cf6">picoboot_i2c_write</a> (u8 address, const void *data, u32 length)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Write bytes to a device. <a href="#ga46113f28a7cc3ad0b9910572d4962cf6">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#gaba20754c54a523e0435119e6b8aae11b">picoboot_i2c_read</a> (u8 address, void *data, u32 length)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Read bytes from a device. <a href="#gaba20754c54a523e0435119e6b8aae11b">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga2d1ae78faf66e0effa1e63facd01fdb1">picoboot_i2c_transfer</a> (u8 address, const void *write_data, u32 write_length, void *read_data, u32 read_length, u8 *acked_bytes)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Write bytes, then (repeated START) read bytes. <a href="#ga2d1ae78faf66e0effa1e63facd01fdb1">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga683f3179b473a827cfdbdff63263bbc0">picoboot_i2c_write_register</a> (u8 address, u8 reg_address, u8 value)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Write one 8-bit register (register address, then the value; e.g. ADV7513). <a href="#ga683f3179b473a827cfdbdff63263bbc0">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#gab54e8a327105a7ba3a9d5c5558cd03bd">picoboot_i2c_read_registers</a> (u8 address, u8 reg_address, void *buffer, u32 count)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Read consecutive 8-bit registers. <a href="#gab54e8a327105a7ba3a9d5c5558cd03bd">More...</a></p>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga041530cafe71793cceb43b6b4a593e22">PICOBOOT_I2C_MAX_WRITE</a>&nbsp;&nbsp;&nbsp;256u</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Most bytes one write sends. <a href="#ga041530cafe71793cceb43b6b4a593e22">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">#define</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga58c37ce72dfb59d37634d55319aad050">PICOBOOT_I2C_MAX_READ</a>&nbsp;&nbsp;&nbsp;256u</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Most bytes one read returns. <a href="#ga58c37ce72dfb59d37634d55319aad050">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

</table>

## Description \{#details}

<p>The I2C bus wired to the Pico: scan it, talk to a device by its address.</p>


<p>Addresses are 7-bit (0x08..0x77). Calls block for the bus operation (a byte is ~90 us at 100 kHz) and must not run concurrently. Safe without PicoBoot (they return <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a29c0099d32499b03a7ee0923645b7f4b">PICOBOOT_ERR_NOT_FOUND</a>).</p>


<div className="doxySectionDef">

## Functions

### picoboot\_i2c\_get\_info() \{#ga050f94d943154dc228e90a2683dbd29b}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_i2c_get_info (<a href="/gc/picoboot-v2/libpicoboot/api/picoboot-i2c-info-t">picoboot_i2c_info_t</a> * info)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Query the bus's GPIO pins, their levels and the bus clock.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">info</td>
<td className="doxyParamItemDescription"><p>where to store them</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a> or an error</p></dd>
</dl>


<p>Definition at line 55 of file i2c.h.</p>

</div>
</div>

### picoboot\_i2c\_probe() \{#gac59fb23e8b2944330375e10a7a76d1fd}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_i2c_probe (u8 address)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Check whether a device ACKs an address.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">address</td>
<td className="doxyParamItemDescription"><p>7-bit address</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a> if it ACKed, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549abf627a85a7f38183f6736befdc1ff384">PICOBOOT_ERR_NACK_ADDRESS</a> if not, or another error</p></dd>
</dl>


<p>Definition at line 95 of file i2c.h.</p>

</div>
</div>

### picoboot\_i2c\_read() \{#gaba20754c54a523e0435119e6b8aae11b}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_i2c_read (u8 address, void * data, u32 length)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Read bytes from a device.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">address</td>
<td className="doxyParamItemDescription"><p>7-bit address</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">data</td>
<td className="doxyParamItemDescription"><p>where to store the bytes</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">length</td>
<td className="doxyParamItemDescription"><p>number of bytes, up to <a href="#ga58c37ce72dfb59d37634d55319aad050">PICOBOOT_I2C_MAX_READ</a></p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a>, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549abf627a85a7f38183f6736befdc1ff384">PICOBOOT_ERR_NACK_ADDRESS</a>, or another error</p></dd>
</dl>


<p>Definition at line 115 of file i2c.h.</p>

</div>
</div>

### picoboot\_i2c\_read\_registers() \{#gab54e8a327105a7ba3a9d5c5558cd03bd}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_i2c_read_registers (u8 address, u8 reg_address, void * buffer, u32 count)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Read consecutive 8-bit registers.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">address</td>
<td className="doxyParamItemDescription"><p>7-bit device address</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">reg_address</td>
<td className="doxyParamItemDescription"><p>the first register's address</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">buffer</td>
<td className="doxyParamItemDescription"><p>where to store the values</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">count</td>
<td className="doxyParamItemDescription"><p>number of registers</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a> or an error from <a href="#ga2d1ae78faf66e0effa1e63facd01fdb1">picoboot_i2c_transfer()</a></p></dd>
</dl>


<p>Definition at line 151 of file i2c.h.</p>

</div>
</div>

### picoboot\_i2c\_scan() \{#gaf82bd266308494119aa63eda48f07d7a}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_i2c_scan (u8 address_map[16])</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Probe every address 0x08..0x77.</p>


<p>Test an address with picoboot_i2c_scan_has().</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">address_map</td>
<td className="doxyParamItemDescription"><p>receives one bit per address, set when the address ACKed</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a> or an error</p></dd>
</dl>


<p>Definition at line 73 of file i2c.h.</p>

</div>
</div>

### picoboot\_i2c\_scan\_has() \{#ga5f5bd73275365e199c6e6385327220e1}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">bool picoboot_i2c_scan_has (const u8 address_map[16], u8 address)</td>
</tr>
</table>
</td>
<td className="doxyMemberLabelsRight">
<span className="doxyMemberLabels">
<span className="doxyMemberLabel inline">inline</span>
<span className="doxyMemberLabel static">static</span>
</span>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Check whether an address ACKed in a scan.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">address_map</td>
<td className="doxyParamItemDescription"><p>the map from <a href="#gaf82bd266308494119aa63eda48f07d7a">picoboot_i2c_scan()</a></p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">address</td>
<td className="doxyParamItemDescription"><p>7-bit address</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p>true if the address ACKed</p></dd>
</dl>


<p>Definition at line 82 of file i2c.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber">82</span><span className="doxyLineContent"><span className="doxyHighlightKeyword">static</span><span className="doxyHighlight"> </span><span className="doxyHighlightKeyword">inline</span><span className="doxyHighlight"> </span><span className="doxyHighlightKeywordType">bool</span><span className="doxyHighlight"> picoboot_i2c_scan_has(</span><span className="doxyHighlightKeyword">const</span><span className="doxyHighlight"> u8 address_map[16], u8 address) &#123;</span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber">83</span><span className="doxyLineContent"><span className="doxyHighlight">    </span><span className="doxyHighlightKeywordFlow">if</span><span className="doxyHighlight"> (!address_map || address &gt; 0x77u) &#123;</span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber">84</span><span className="doxyLineContent"><span className="doxyHighlight">        </span><span className="doxyHighlightKeywordFlow">return</span><span className="doxyHighlight"> </span><span className="doxyHighlightKeyword">false</span><span className="doxyHighlight">;</span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber">85</span><span className="doxyLineContent"><span className="doxyHighlight">    }</span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber">86</span><span className="doxyLineContent"><span className="doxyHighlight">    </span><span className="doxyHighlightKeywordFlow">return</span><span className="doxyHighlight"> (address_map[address &gt;&gt; 3] &amp; (1u &lt;&lt; (address &amp; 7u))) != 0u;</span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber">87</span><span className="doxyLineContent"><span className="doxyHighlight">}</span></span></div>

</div>

</div>
</div>

### picoboot\_i2c\_set\_speed() \{#ga30c7d71544a15c1c5bef1e4c61c4babb}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_i2c_set_speed (u32 clock_hz)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Set the bus clock.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">clock_hz</td>
<td className="doxyParamItemDescription"><p>clock in Hz, 10000..1000000 (100 kHz after reset)</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a> or an error</p></dd>
</dl>


<p>Definition at line 63 of file i2c.h.</p>

</div>
</div>

### picoboot\_i2c\_transfer() \{#ga2d1ae78faf66e0effa1e63facd01fdb1}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_i2c_transfer (u8 address, const void * write_data, u32 write_length, void * read_data, u32 read_length, u8 * acked_bytes)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Write bytes, then (repeated START) read bytes.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">address</td>
<td className="doxyParamItemDescription"><p>7-bit address</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">write_data</td>
<td className="doxyParamItemDescription"><p>the bytes to write</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">write_length</td>
<td className="doxyParamItemDescription"><p>number of bytes to write, up to <a href="#ga041530cafe71793cceb43b6b4a593e22">PICOBOOT_I2C_MAX_WRITE</a></p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">read_data</td>
<td className="doxyParamItemDescription"><p>where to store the bytes read</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">read_length</td>
<td className="doxyParamItemDescription"><p>number of bytes to read, up to <a href="#ga58c37ce72dfb59d37634d55319aad050">PICOBOOT_I2C_MAX_READ</a></p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">acked_bytes</td>
<td className="doxyParamItemDescription"><p>on <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a4347ecc0c1ef233d7ccd06180508b01d">PICOBOOT_ERR_NACK_DATA</a> receives how many written bytes were ACKed; may be NULL</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a>, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549abf627a85a7f38183f6736befdc1ff384">PICOBOOT_ERR_NACK_ADDRESS</a>, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a4347ecc0c1ef233d7ccd06180508b01d">PICOBOOT_ERR_NACK_DATA</a>, or another error</p></dd>
</dl>


<p>Definition at line 129 of file i2c.h.</p>

</div>
</div>

### picoboot\_i2c\_write() \{#ga46113f28a7cc3ad0b9910572d4962cf6}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_i2c_write (u8 address, const void * data, u32 length)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Write bytes to a device.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">address</td>
<td className="doxyParamItemDescription"><p>7-bit address</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">data</td>
<td className="doxyParamItemDescription"><p>the bytes</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">length</td>
<td className="doxyParamItemDescription"><p>number of bytes, up to <a href="#ga041530cafe71793cceb43b6b4a593e22">PICOBOOT_I2C_MAX_WRITE</a></p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a>, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549abf627a85a7f38183f6736befdc1ff384">PICOBOOT_ERR_NACK_ADDRESS</a>, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a4347ecc0c1ef233d7ccd06180508b01d">PICOBOOT_ERR_NACK_DATA</a>, or another error</p></dd>
</dl>


<p>Definition at line 105 of file i2c.h.</p>

</div>
</div>

### picoboot\_i2c\_write\_register() \{#ga683f3179b473a827cfdbdff63263bbc0}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_i2c_write_register (u8 address, u8 reg_address, u8 value)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Write one 8-bit register (register address, then the value; e.g. ADV7513).</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">address</td>
<td className="doxyParamItemDescription"><p>7-bit device address</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">reg_address</td>
<td className="doxyParamItemDescription"><p>register address</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">value</td>
<td className="doxyParamItemDescription"><p>the value</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a> or an error from <a href="#ga46113f28a7cc3ad0b9910572d4962cf6">picoboot_i2c_write()</a></p></dd>
</dl>


<p>Definition at line 140 of file i2c.h.</p>

</div>
</div>

</div>

<div className="doxySectionDef">

## Macro Definitions

### PICOBOOT\_I2C\_MAX\_READ \{#ga58c37ce72dfb59d37634d55319aad050}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">#define PICOBOOT_I2C_MAX_READ&nbsp;&nbsp;&nbsp;256u</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Most bytes one read returns.</p>

<p>Definition at line 36 of file i2c.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ga58c37ce72dfb59d37634d55319aad050">36</a></span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">#define PICOBOOT_I2C_MAX_READ 256u</span></span></div>

</div>

</div>
</div>

### PICOBOOT\_I2C\_MAX\_WRITE \{#ga041530cafe71793cceb43b6b4a593e22}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">#define PICOBOOT_I2C_MAX_WRITE&nbsp;&nbsp;&nbsp;256u</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Most bytes one write sends.</p>

<p>Definition at line 31 of file i2c.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ga041530cafe71793cceb43b6b4a593e22">31</a></span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">#define PICOBOOT_I2C_MAX_WRITE 256u</span></span></div>

</div>

</div>
</div>

</div>

<hr/>

<p className="doxyGeneratedBy">Generated via <a href="https://xpack.github.io/doxygen2docusaurus">doxygen2docusaurus</a> 2.2.8 by <a href="https://www.doxygen.nl">Doxygen</a> 1.18.0.</p>

</div>
