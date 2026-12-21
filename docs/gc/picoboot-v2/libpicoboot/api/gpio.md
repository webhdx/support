---

# DO NOT EDIT!
# Automatically generated via doxygen2docusaurus by Doxygen.

title: GPIO
slug: /gc/picoboot-v2/libpicoboot/api/gpio
custom_edit_url: null
toc_max_heading_level: 4
keywords:
  - doxygen
  - reference
  - group

---

<div className="doxyPage">

# GPIO

<p>Drive and read PicoBoot's 8 general-purpose pins. <a href="#details">More...</a></p>

## Functions Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga8749681969180e2a98b4e29b243a1190">picoboot_gpio_set_direction</a> (u8 output_mask)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Set which pins are outputs. <a href="#ga8749681969180e2a98b4e29b243a1190">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#gaf475fba418f2411f5775463bd5bcd8f6">picoboot_gpio_get_direction</a> (u8 *output_mask)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Read which pins are outputs. <a href="#gaf475fba418f2411f5775463bd5bcd8f6">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#gad541b9abcfd9b6d47a48f3840852fcd4">picoboot_gpio_write</a> (u8 levels)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Set the levels of all output pins. <a href="#gad541b9abcfd9b6d47a48f3840852fcd4">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga4592385d1a881eb2c8d1c3ce8fc08724">picoboot_gpio_read</a> (u8 *levels)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Read the levels on all pins. <a href="#ga4592385d1a881eb2c8d1c3ce8fc08724">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga078e26c328f3155ca500714cca9820a8">picoboot_gpio_put</a> (u32 pin, bool level)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Set the level of one pin, keeping the others. <a href="#ga078e26c328f3155ca500714cca9820a8">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga52ef5b2e340cc37a67dd5ba87e260ca4">picoboot_gpio_get</a> (u32 pin, bool *level)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Read the level on one pin. <a href="#ga52ef5b2e340cc37a67dd5ba87e260ca4">More...</a></p>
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
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga67deef65f1bf34d04e4fae78a41dae8f">PICOBOOT_GPIO_COUNT</a>&nbsp;&nbsp;&nbsp;8</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Number of GPIO pins. <a href="#ga67deef65f1bf34d04e4fae78a41dae8f">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

</table>

## Description \{#details}

<p>Drive and read PicoBoot's 8 general-purpose pins.</p>


<p>PicoBoot copies Walrus, the serial board of Nintendo's dev kits, with its 8 GPIO pins. Pin n (0..7) is the Pico's GP(9 + n). After power-up every pin is an input with a pull-up. Pins are passed as bit masks: bit n is pin n.</p>


<p>The pins need <a href="/gc/picoboot-v2/libpicoboot/api/info#ga4e764ab5ef75da9f69b9c972b24ad44e">PICOBOOT_DEVICE_GPIO</a> enabled, which switches on and off apart from the UART. Every call is one or two EXI transfers at 8 MHz, under the EXI lock; <a href="#ga078e26c328f3155ca500714cca9820a8">picoboot_gpio_put()</a> is a read-modify-write of the outputs, so do not call it from two threads at once.</p>


<div className="doxySectionDef">

## Functions

### picoboot\_gpio\_get() \{#ga52ef5b2e340cc37a67dd5ba87e260ca4}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_gpio_get (u32 pin, bool * level)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Read the level on one pin.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">pin</td>
<td className="doxyParamItemDescription"><p>0..7</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">level</td>
<td className="doxyParamItemDescription"><p>where to store it: true = high</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a>, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549ac8862d91c6c093c11159eac49d24c14a">PICOBOOT_ERR_INVALID_ARG</a> for a bad pin or NULL, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a29c0099d32499b03a7ee0923645b7f4b">PICOBOOT_ERR_NOT_FOUND</a>, or <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a30f420a9fdd7c2c6b2567f7635faf12f">PICOBOOT_ERR_IO</a></p></dd>
</dl>


<p>Definition at line 100 of file gpio.h.</p>

</div>
</div>

### picoboot\_gpio\_get\_direction() \{#gaf475fba418f2411f5775463bd5bcd8f6}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_gpio_get_direction (u8 * output_mask)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Read which pins are outputs.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">output_mask</td>
<td className="doxyParamItemDescription"><p>where to store it: bit n set = pin n is an output</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a>, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549ac8862d91c6c093c11159eac49d24c14a">PICOBOOT_ERR_INVALID_ARG</a> for NULL, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a29c0099d32499b03a7ee0923645b7f4b">PICOBOOT_ERR_NOT_FOUND</a>, or <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a30f420a9fdd7c2c6b2567f7635faf12f">PICOBOOT_ERR_IO</a></p></dd>
</dl>


<p>Definition at line 56 of file gpio.h.</p>

</div>
</div>

### picoboot\_gpio\_put() \{#ga078e26c328f3155ca500714cca9820a8}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_gpio_put (u32 pin, bool level)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Set the level of one pin, keeping the others.</p>


<p>PicoBoot cannot read back the written levels, so the library remembers what it wrote. Before the first write it takes them from the pins that are outputs (inputs as low).</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">pin</td>
<td className="doxyParamItemDescription"><p>0..7</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">level</td>
<td className="doxyParamItemDescription"><p>true = high</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a>, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549ac8862d91c6c093c11159eac49d24c14a">PICOBOOT_ERR_INVALID_ARG</a> for a bad pin, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a29c0099d32499b03a7ee0923645b7f4b">PICOBOOT_ERR_NOT_FOUND</a>, or <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a30f420a9fdd7c2c6b2567f7635faf12f">PICOBOOT_ERR_IO</a></p></dd>
</dl>


<p>Definition at line 90 of file gpio.h.</p>

</div>
</div>

### picoboot\_gpio\_read() \{#ga4592385d1a881eb2c8d1c3ce8fc08724}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_gpio_read (u8 * levels)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Read the levels on all pins.</p>


<p>This is what the pins are at, inputs and outputs alike, not what was written.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">levels</td>
<td className="doxyParamItemDescription"><p>where to store them: bit n set = pin n high</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a>, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549ac8862d91c6c093c11159eac49d24c14a">PICOBOOT_ERR_INVALID_ARG</a> for NULL, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a29c0099d32499b03a7ee0923645b7f4b">PICOBOOT_ERR_NOT_FOUND</a>, or <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a30f420a9fdd7c2c6b2567f7635faf12f">PICOBOOT_ERR_IO</a></p></dd>
</dl>


<p>Definition at line 77 of file gpio.h.</p>

</div>
</div>

### picoboot\_gpio\_set\_direction() \{#ga8749681969180e2a98b4e29b243a1190}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_gpio_set_direction (u8 output_mask)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Set which pins are outputs.</p>


<p>An output drives the level last written with <a href="#gad541b9abcfd9b6d47a48f3840852fcd4">picoboot_gpio_write()</a> or <a href="#ga078e26c328f3155ca500714cca9820a8">picoboot_gpio_put()</a>; an input floats with a pull-up. Write the levels first to switch a pin to output glitch-free.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">output_mask</td>
<td className="doxyParamItemDescription"><p>bit n set = pin n is an output</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a>, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a29c0099d32499b03a7ee0923645b7f4b">PICOBOOT_ERR_NOT_FOUND</a> without PicoBoot / its GPIO device, or <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a30f420a9fdd7c2c6b2567f7635faf12f">PICOBOOT_ERR_IO</a></p></dd>
</dl>


<p>Definition at line 47 of file gpio.h.</p>

</div>
</div>

### picoboot\_gpio\_write() \{#gad541b9abcfd9b6d47a48f3840852fcd4}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_gpio_write (u8 levels)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Set the levels of all output pins.</p>


<p>Bits of input pins are kept and take effect when the pin becomes an output.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">levels</td>
<td className="doxyParamItemDescription"><p>bit n set = pin n high</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a>, <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a29c0099d32499b03a7ee0923645b7f4b">PICOBOOT_ERR_NOT_FOUND</a>, or <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a30f420a9fdd7c2c6b2567f7635faf12f">PICOBOOT_ERR_IO</a></p></dd>
</dl>


<p>Definition at line 66 of file gpio.h.</p>

</div>
</div>

</div>

<div className="doxySectionDef">

## Macro Definitions

### PICOBOOT\_GPIO\_COUNT \{#ga67deef65f1bf34d04e4fae78a41dae8f}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">#define PICOBOOT_GPIO_COUNT&nbsp;&nbsp;&nbsp;8</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Number of GPIO pins.</p>

<p>Definition at line 35 of file gpio.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ga67deef65f1bf34d04e4fae78a41dae8f">35</a></span><span className="doxyLineContent"><span className="doxyHighlightPreprocessor">#define PICOBOOT_GPIO_COUNT 8</span></span></div>

</div>

</div>
</div>

</div>

<hr/>

<p className="doxyGeneratedBy">Generated via <a href="https://xpack.github.io/doxygen2docusaurus">doxygen2docusaurus</a> 2.2.8 by <a href="https://www.doxygen.nl">Doxygen</a> 1.18.0.</p>

</div>
