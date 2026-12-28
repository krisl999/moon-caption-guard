function _M0TP28krisl99920moon__caption__guard9QcOptions(param0, param1, param2, param3, param4, param5) {
  this.min_duration_ms = param0;
  this.max_duration_ms = param1;
  this.min_gap_ms = param2;
  this.max_chars_per_second = param3;
  this.max_line_chars = param4;
  this.max_lines = param5;
}
function _M0TP28krisl99920moon__caption__guard8AssStyle(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
  this.name = param0;
  this.font_name = param1;
  this.font_size_x100 = param2;
  this.primary_colour = param3;
  this.secondary_colour = param4;
  this.outline_colour = param5;
  this.back_colour = param6;
  this.bold = param7;
  this.italic = param8;
  this.underline = param9;
  this.strike_out = param10;
  this.scale_x_x100 = param11;
  this.scale_y_x100 = param12;
  this.spacing_x100 = param13;
  this.angle_x100 = param14;
  this.border_style = param15;
  this.outline_x100 = param16;
  this.shadow_x100 = param17;
  this.alignment = param18;
  this.margin_l = param19;
  this.margin_r = param20;
  this.margin_v = param21;
  this.encoding = param22;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
var _M0FPB21int64__to__string__js = (num, radix) => BigInt.asIntN(64, num).toString(radix);
function _M0TPB4IterGRPC16string10StringViewE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGRPC16string10StringViewE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGORPC16string10StringViewE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP28krisl99920moon__caption__guard11AssOverrideE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28krisl99920moon__caption__guard11AssOverride(param0, param1, param2) {
  this.name = param0;
  this.args = param1;
  this.raw = param2;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP28krisl99920moon__caption__guard8AssStyleE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP28krisl99920moon__caption__guard8AssEventE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP28krisl99920moon__caption__guard13AssRawSectionE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28krisl99920moon__caption__guard13AssRawSection(param0, param1, param2) {
  this.name = param0;
  this.lines = param1;
  this.after_events = param2;
}
function _M0TP28krisl99920moon__caption__guard8AssEvent(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
  this.index = param0;
  this.layer = param1;
  this.start_ms = param2;
  this.end_ms = param3;
  this.style = param4;
  this.name = param5;
  this.margin_l = param6;
  this.margin_r = param7;
  this.margin_v = param8;
  this.effect = param9;
  this.raw_text = param10;
  this.text = param11;
  this.overrides = param12;
  this.is_comment = param13;
}
function _M0TP28krisl99920moon__caption__guard11AssDocument(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this.title = param0;
  this.play_res_x = param1;
  this.play_res_y = param2;
  this.script_info = param3;
  this.styles = param4;
  this.other_styles = param5;
  this.events = param6;
  this.other_events = param7;
  this.extra_sections = param8;
  this.issues = param9;
}
function _M0TP28krisl99920moon__caption__guard14VttCueSettings(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.vertical = param0;
  this.line_percent_x100 = param1;
  this.line_number = param2;
  this.line_align = param3;
  this.position_percent_x100 = param4;
  this.position_align = param5;
  this.size_percent_x100 = param6;
  this.align = param7;
  this.region = param8;
}
function _M0TPB5ArrayGRP28krisl99920moon__caption__guard12VttVoiceSpanE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28krisl99920moon__caption__guard12VttVoiceSpan(param0, param1, param2) {
  this.voice = param0;
  this.classes = param1;
  this.text = param2;
}
function _M0TP28krisl99920moon__caption__guard9VttRegion(param0, param1, param2, param3, param4, param5, param6) {
  this.id = param0;
  this.width_percent_x100 = param1;
  this.lines = param2;
  this.region_anchor_x100 = param3;
  this.viewport_anchor_x100 = param4;
  this.scroll = param5;
  this.raw = param6;
}
function _M0TPB5ArrayGRP28krisl99920moon__caption__guard9VttRegionE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP28krisl99920moon__caption__guard6VttCueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28krisl99920moon__caption__guard6VttCue(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.index = param0;
  this.identifier = param1;
  this.start_ms = param2;
  this.end_ms = param3;
  this.settings = param4;
  this.text = param5;
  this.voices = param6;
  this.timestamps = param7;
}
function _M0TP28krisl99920moon__caption__guard11VttDocument(param0, param1, param2, param3, param4, param5, param6) {
  this.header = param0;
  this.metadata = param1;
  this.styles = param2;
  this.regions = param3;
  this.notes = param4;
  this.cues = param5;
  this.issues = param6;
}
function _M0TP28krisl99920moon__caption__guard14SrtCoordinates(param0, param1, param2, param3) {
  this.x1 = param0;
  this.x2 = param1;
  this.y1 = param2;
  this.y2 = param3;
}
function _M0TPB5ArrayGRP28krisl99920moon__caption__guard6SrtCueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28krisl99920moon__caption__guard6SrtCue(param0, param1, param2, param3, param4, param5) {
  this.index = param0;
  this.source_index = param1;
  this.start_ms = param2;
  this.end_ms = param3;
  this.coordinates = param4;
  this.text = param5;
}
function _M0TP28krisl99920moon__caption__guard10SrtOutcome(param0, param1) {
  this.cues = param0;
  this.issues = param1;
}
function _M0TP28krisl99920moon__caption__guard10Diagnostic(param0, param1, param2, param3) {
  this.cue_index = param0;
  this.severity = param1;
  this.code = param2;
  this.message = param3;
}
function _M0TPB5ArrayGRPB5ArrayGRP28krisl99920moon__caption__guard10DiagnosticEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP28krisl99920moon__caption__guard10DiagnosticE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP28krisl99920moon__caption__guard3CueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28krisl99920moon__caption__guard3Cue(param0, param1, param2, param3) {
  this.index = param0;
  this.start_ms = param1;
  this.end_ms = param2;
  this.text = param3;
}
function _M0TP28krisl99920moon__caption__guard12ParseOutcome(param0, param1) {
  this.cues = param0;
  this.issues = param1;
}
function _M0TP28krisl99920moon__caption__guard10FixOutcome(param0, param1) {
  this.cues = param0;
  this.changes = param1;
}
function _M0TP28krisl99920moon__caption__guard13SubtitleStats(param0, param1, param2, param3, param4, param5, param6) {
  this.cue_count = param0;
  this.first_start_ms = param1;
  this.last_end_ms = param2;
  this.total_on_screen_ms = param3;
  this.total_visible_chars = param4;
  this.avg_cps_x10 = param5;
  this.max_cps_x10 = param6;
}
function _M0TPB5ArrayGbE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28krisl99920moon__caption__guard16AlignmentOutcome(param0, param1, param2) {
  this.matched = param0;
  this.missing_in_secondary = param1;
  this.extra_in_secondary = param2;
}
var _M0FP48krisl99920moon__caption__guard3web6bridge8register = (analyze, align, presets) => {
   globalThis.MoonCaptionGuard = {
     analyze, align, presets,
     engine: "MoonBit library compiled to JS (moon build --target js)",
   };
 };
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0MPB4Iter4nextN6constrS527GRPC16string10StringViewE = 0;
var _M0MPB4Iter4nextN6constrS528GRPC16string10StringViewE = 0;
var _M0MPB4Iter4nextN6constrS535GcE = 0;
var _M0MPB4Iter4nextN6constrS536GcE = 0;
var _M0MPB4Iter4IterN6constrS547GRPC16string10StringViewE = 0;
var _M0MPB4Iter4IterN6constrS553GcE = 0;
var _M0MP28krisl99920moon__caption__guard9QcOptions7defaultN6recordS1008 = new _M0TP28krisl99920moon__caption__guard9QcOptions(800, 7000, 80, 20, 42, 2);
var _M0MP28krisl99920moon__caption__guard9QcOptions15chinese__presetN6recordS1009 = new _M0TP28krisl99920moon__caption__guard9QcOptions(1000, 7000, 100, 10, 18, 2);
var _M0MP28krisl99920moon__caption__guard9QcOptions20short__video__presetN6recordS1010 = new _M0TP28krisl99920moon__caption__guard9QcOptions(600, 4000, 40, 25, 24, 2);
var _M0MP28krisl99920moon__caption__guard9QcOptions14course__presetN6recordS1011 = new _M0TP28krisl99920moon__caption__guard9QcOptions(1200, 9000, 120, 16, 48, 2);
var _M0MP28krisl99920moon__caption__guard9QcOptions12film__presetN6recordS1012 = new _M0TP28krisl99920moon__caption__guard9QcOptions(1000, 7000, 80, 17, 42, 2);
var _M0MP28krisl99920moon__caption__guard8AssStyle7defaultN6recordS1176 = new _M0TP28krisl99920moon__caption__guard8AssStyle("Default", "Arial", 4800, "&H00FFFFFF", "&H000000FF", "&H00000000", "&H00000000", false, false, false, false, 10000, 10000, 0, 0, 1, 200, 0, 2, 10, 10, 40, 1);
var _M0FP28krisl99920moon__caption__guard18ass__section__nameN6recordS1365 = new _M0TPC16string10StringView(";", 0, 1);
var _M0FP28krisl99920moon__caption__guard18is__webvtt__headerN6recordS2272 = new _M0TPC16string10StringView("WEBVTT ", 0, 7);
var _M0FP28krisl99920moon__caption__guard18is__webvtt__headerN6recordS2273 = new _M0TPC16string10StringView("WEBVTT\t", 0, 7);
var _M0FP28krisl99920moon__caption__guard14detect__formatN6recordS2724 = new _M0TPC16string10StringView("dialogue:", 0, 9);
var _M0FP28krisl99920moon__caption__guard20is__vtt__note__startN6recordS1842 = new _M0TPC16string10StringView("NOTE ", 0, 5);
var _M0FP28krisl99920moon__caption__guard20is__vtt__note__startN6recordS1843 = new _M0TPC16string10StringView("NOTE\t", 0, 5);
var _M0FP28krisl99920moon__caption__guard11parse__uintN5limitS1079 = 2147483647n;
var _M0MPC16string10StringView4findN6constrS682 = 0;
var _M0FP28krisl99920moon__caption__guard16parse__timestampN6recordS1401 = new _M0TPC16string10StringView(":", 0, 1);
var _M0FP28krisl99920moon__caption__guard16looks__like__assN6recordS2275 = new _M0TPC16string10StringView("dialogue:", 0, 9);
var _M0FP28krisl99920moon__caption__guard10parse__assN6recordS2291 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP28krisl99920moon__caption__guard16parse__subtitlesN6recordS2341 = new _M0TPC16string10StringView("WEBVTT", 0, 6);
var _M0FP28krisl99920moon__caption__guard16parse__subtitlesN6recordS2342 = new _M0TPC16string10StringView(":", 0, 1);
var _M0FP28krisl99920moon__caption__guard22decode__html__entitiesN6recordS1089 = new _M0TPC16string10StringView("#x", 0, 2);
var _M0FP28krisl99920moon__caption__guard22decode__html__entitiesN6recordS1090 = new _M0TPC16string10StringView("#X", 0, 2);
var _M0FP28krisl99920moon__caption__guard22decode__html__entitiesN6recordS1091 = new _M0TPC16string10StringView("#", 0, 1);
var _M0FP48krisl99920moon__caption__guard3web6bridge9has__flagN6recordS2892 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP48krisl99920moon__caption__guard3web6bridge18options__from__csvN6recordS2908 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP28krisl99920moon__caption__guard35extend__for__reading__speed_2einnerN7ceilingS2522 = 2147483647n;
var _M0FP28krisl99920moon__caption__guard5shiftN7ceilingS2387 = 2147483647n;
var _M0FP28krisl99920moon__caption__guard5shiftN5floorS2388 = 18446744071562067968n;
var _M0FP28krisl99920moon__caption__guard18parse__vtt__regionN6recordS1807 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP28krisl99920moon__caption__guard20extract__vtt__voicesN6recordS1752 = new _M0TPC16string10StringView(".", 0, 1);
var _M0FP28krisl99920moon__caption__guard25parse__vtt__cue__settingsN6recordS1558 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP28krisl99920moon__caption__guard20parse__vtt__documentN6recordS1869 = new _M0TPC16string10StringView("WEBVTT ", 0, 7);
var _M0FP28krisl99920moon__caption__guard20parse__vtt__documentN6recordS1870 = new _M0TPC16string10StringView("WEBVTT\t", 0, 7);
var _M0FP28krisl99920moon__caption__guard20parse__vtt__documentN6recordS1871 = new _M0TPC16string10StringView(":", 0, 1);
var _M0FP28krisl99920moon__caption__guard17ass__first__fieldN5tupleS1191 = { _0: -1, _1: "" };
var _M0FP28krisl99920moon__caption__guard20ass__is__hex__colourN6recordS1254 = new _M0TPC16string10StringView("&h", 0, 2);
var _M0FP28krisl99920moon__caption__guard20parse__ass__documentN6recordS1468 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP28krisl99920moon__caption__guard20parse__ass__documentN6recordS1469 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP28krisl99920moon__caption__guard31auto__fix__with__report_2einnerN7ceilingS2405 = 2147483647n;
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGbEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP28krisl99920moon__caption__guard10DiagnosticE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGbE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGbEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP28krisl99920moon__caption__guard10DiagnosticE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP28krisl99920moon__caption__guard10DiagnosticE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGbE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGbE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGlE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGlE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP28krisl99920moon__caption__guard10DiagnosticE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP28krisl99920moon__caption__guard10DiagnosticE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGbE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGbE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGlE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC15int645Int64PB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0MPB4Iter4nextGRPC16string10StringViewE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS528GRPC16string10StringViewE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS527GRPC16string10StringViewE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS536GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS535GcE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC15int645Int6418to__string_2einner(self, radix) {
  return _M0FPB21int64__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGRPC16string10StringViewE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS547GRPC16string10StringViewE;
  }
  return new _M0TPB4IterGRPC16string10StringViewE(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS553GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string10StringView4iter(self) {
  const start = self.start;
  const end = self.end;
  const index = new _M0TPB8MutLocalGiE(start);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < end) {
      const c1 = self.str.charCodeAt(index.val);
      if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < self.end) {
        const c2 = self.str.charCodeAt(index.val + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          index.val = index.val + 2 | 0;
          return _M0FPB32code__point__of__surrogate__pair(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS682;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string6String11has__prefix(self, str) {
  return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC15array5Array13Array_2einnerGRPC16string10StringViewE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGRPC16string10StringViewE([], 0) : new _M0TPB5ArrayGRPC16string10StringViewE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0MPC15array5Array13Array_2einnerGcE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGcE([], 0) : new _M0TPB5ArrayGcE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRP28krisl99920moon__caption__guard10DiagnosticE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGbE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRP28krisl99920moon__caption__guard10DiagnosticE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP28krisl99920moon__caption__guard10DiagnosticE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGbE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGbE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRP28krisl99920moon__caption__guard10DiagnosticE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP28krisl99920moon__caption__guard10DiagnosticE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP28krisl99920moon__caption__guard10DiagnosticE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array7reallocGbE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGbE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGbE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP28krisl99920moon__caption__guard10DiagnosticE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGbE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGbE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0MPC16string6String8contains(self, str) {
  return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPB4Iter3mapGcRPC16string10StringViewE(self, f) {
  return new _M0TPB4IterGRPC16string10StringViewE(() => {
    const _bind = _M0MPB4Iter4nextGcE(self);
    if (_bind === -1) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      return f(_x);
    }
  }, self.size_hint);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPC16string10StringView5split(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return _M0MPB4Iter3mapGcRPC16string10StringViewE(_M0MPC16string10StringView4iter(self), (c) => {
      const _bind = _M0IPC14char4CharPB4Show10to__string(c);
      return new _M0TPC16string10StringView(_bind, 0, _bind.length);
    });
  }
  const remaining = new _M0TPB8MutLocalGORPC16string10StringViewE(self);
  return _M0MPB4Iter4IterGRPC16string10StringViewE(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = _M0MPC16string10StringView4find(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = _M0MPC16string10StringView12unsafe__view(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return _M0MPC16string10StringView12unsafe__view(_view, 0, _end);
      }
    }
  }, undefined);
}
function _M0MPC16string6String5split(self, sep) {
  return _M0MPC16string10StringView5split(new _M0TPC16string10StringView(self, 0, self.length), sep);
}
function _M0MPB4Iter9to__arrayGRPC16string10StringViewE(self) {
  const _bind = self.size_hint;
  let result;
  if (_bind === undefined) {
    result = new _M0TPB5ArrayGRPC16string10StringViewE([], 0);
  } else {
    const _Some = _bind;
    const _n = _Some;
    result = _M0MPC15array5Array13Array_2einnerGRPC16string10StringViewE(_n);
  }
  while (true) {
    const _bind$2 = _M0MPB4Iter4nextGRPC16string10StringViewE(self);
    if (_bind$2 === undefined) {
      break;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(result, _x);
      continue;
    }
  }
  return result;
}
function _M0MPC16string6String9to__array(self) {
  const chars = _M0MPC15array5Array13Array_2einnerGcE(self.length);
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = self.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _M0MPC15array5Array4pushGcE(chars, _decoded_char);
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return chars;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0IPC15int645Int64PB4Show10to__string(self) {
  return _M0MPC15int645Int6418to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGsE(len) {
  return new _M0TPB5ArrayGsE(new Array(len), len);
}
function _M0MPC16option6Option10unwrap__orGRP28krisl99920moon__caption__guard9QcOptionsE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC14char4Char16is__ascii__digit(self) {
  return self >= 48 && self <= 57;
}
function _M0MPC15array5Array8containsGsE(self, value) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (v === value) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return false;
    }
  }
}
function _M0MP28krisl99920moon__caption__guard9QcOptions6preset(name) {
  _L: {
    _L$2: {
      switch (name) {
        case "default": {
          return _M0MP28krisl99920moon__caption__guard9QcOptions7defaultN6recordS1008;
        }
        case "zh": {
          break _L$2;
        }
        case "chinese": {
          break _L$2;
        }
        case "short": {
          break _L;
        }
        case "short-video": {
          break _L;
        }
        case "course": {
          return _M0MP28krisl99920moon__caption__guard9QcOptions14course__presetN6recordS1011;
        }
        case "film": {
          return _M0MP28krisl99920moon__caption__guard9QcOptions12film__presetN6recordS1012;
        }
        default: {
          return undefined;
        }
      }
    }
    return _M0MP28krisl99920moon__caption__guard9QcOptions15chinese__presetN6recordS1009;
  }
  return _M0MP28krisl99920moon__caption__guard9QcOptions20short__video__presetN6recordS1010;
}
function _M0FP28krisl99920moon__caption__guard12chars__slice(chars, lo, hi) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = lo;
  while (true) {
    if (i < hi && i < chars.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _M0IPB13StringBuilderPB6Logger11write__char(out, chars.buf[_bind]);
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard9is__space(c) {
  return c === 32 || (c === 9 || (c === 13 || (c === 10 || (c === 65279 || (c === 160 || c === 12)))));
}
function _M0FP28krisl99920moon__caption__guard10trim__text(s) {
  const chars = _M0MPC16string6String9to__array(s);
  let lo = 0;
  let hi = chars.len;
  while (true) {
    let _tmp;
    if (lo < hi) {
      const _bind = lo;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp = _M0FP28krisl99920moon__caption__guard9is__space(chars.buf[_bind]);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      lo = lo + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (hi > lo) {
      const _bind = hi - 1 | 0;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp = _M0FP28krisl99920moon__caption__guard9is__space(chars.buf[_bind]);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      hi = hi - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return lo >= hi ? "" : _M0FP28krisl99920moon__caption__guard12chars__slice(chars, lo, hi);
}
function _M0FP28krisl99920moon__caption__guard18parse__signed__int(s) {
  const text = _M0FP28krisl99920moon__caption__guard10trim__text(s);
  const chars = _M0MPC16string6String9to__array(text);
  if (chars.len === 0) {
    return undefined;
  }
  let i = 0;
  let sign = 1n;
  let _tmp;
  if (0 >= chars.len) {
    $panic();
  }
  if (chars.buf[0] === 45) {
    _tmp = true;
  } else {
    if (0 >= chars.len) {
      $panic();
    }
    _tmp = chars.buf[0] === 43;
  }
  if (_tmp) {
    if (0 >= chars.len) {
      $panic();
    }
    if (chars.buf[0] === 45) {
      sign = 18446744073709551615n;
    }
    i = 1;
  }
  if (i >= chars.len) {
    return undefined;
  }
  const limit = BigInt.asIntN(64, sign) < BigInt.asIntN(64, 0n) ? 2147483648n : 2147483647n;
  let value = 0n;
  while (true) {
    if (i < chars.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (!_M0MPC14char4Char16is__ascii__digit(chars.buf[_bind])) {
        return undefined;
      }
      const _tmp$2 = BigInt.asUintN(64, value * 10n);
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= chars.len) {
        $panic();
      }
      value = BigInt.asUintN(64, _tmp$2 + BigInt.asUintN(64, BigInt(chars.buf[_bind$2] - 48 | 0)));
      if (BigInt.asIntN(64, value) > BigInt.asIntN(64, limit)) {
        return undefined;
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return Number(BigInt.asIntN(32, BigInt.asUintN(64, sign * value))) | 0;
}
function _M0FP28krisl99920moon__caption__guard20parse__decimal__x100(s) {
  const text = _M0FP28krisl99920moon__caption__guard10trim__text(s);
  const chars = _M0MPC16string6String9to__array(text);
  if (chars.len === 0) {
    return undefined;
  }
  let i = 0;
  let sign = 1;
  let _tmp;
  if (0 >= chars.len) {
    $panic();
  }
  if (chars.buf[0] === 45) {
    _tmp = true;
  } else {
    if (0 >= chars.len) {
      $panic();
    }
    _tmp = chars.buf[0] === 43;
  }
  if (_tmp) {
    if (0 >= chars.len) {
      $panic();
    }
    if (chars.buf[0] === 45) {
      sign = -1;
    }
    i = 1;
  }
  let whole = 0n;
  let whole_digits = 0;
  while (true) {
    let _tmp$2;
    if (i < chars.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp$2 = _M0MPC14char4Char16is__ascii__digit(chars.buf[_bind]);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      const _tmp$3 = BigInt.asUintN(64, whole * 10n);
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      whole = BigInt.asUintN(64, _tmp$3 + BigInt.asUintN(64, BigInt(chars.buf[_bind] - 48 | 0)));
      if (BigInt.asIntN(64, whole) > BigInt.asIntN(64, 21474836n)) {
        return undefined;
      }
      whole_digits = whole_digits + 1 | 0;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let frac = 0;
  let frac_digits = 0;
  let _tmp$2;
  if (i < chars.len) {
    const _bind = i;
    if (_bind < 0 || _bind >= chars.len) {
      $panic();
    }
    _tmp$2 = chars.buf[_bind] === 46;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    i = i + 1 | 0;
    while (true) {
      let _tmp$3;
      if (i < chars.len) {
        const _bind = i;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        _tmp$3 = _M0MPC14char4Char16is__ascii__digit(chars.buf[_bind]);
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        if (frac_digits < 2) {
          const _tmp$4 = Math.imul(frac, 10) | 0;
          const _bind = i;
          if (_bind < 0 || _bind >= chars.len) {
            $panic();
          }
          frac = _tmp$4 + (chars.buf[_bind] - 48 | 0) | 0;
        }
        frac_digits = frac_digits + 1 | 0;
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  if (i !== chars.len || whole_digits === 0 && frac_digits === 0) {
    return undefined;
  }
  while (true) {
    if (frac_digits < 2) {
      frac = Math.imul(frac, 10) | 0;
      frac_digits = frac_digits + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const magnitude = BigInt.asUintN(64, BigInt.asUintN(64, whole * 100n) + BigInt.asUintN(64, BigInt(frac)));
  const limit = sign < 0 ? 2147483648n : 2147483647n;
  return BigInt.asIntN(64, magnitude) > BigInt.asIntN(64, limit) ? undefined : Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(sign)) * magnitude))) | 0;
}
function _M0FP28krisl99920moon__caption__guard3pad(value, width) {
  let text = _M0MPC13int3Int18to__string_2einner(value, 10);
  while (true) {
    if (text.length < width) {
      text = `0${text}`;
      continue;
    } else {
      break;
    }
  }
  return text;
}
function _M0FP28krisl99920moon__caption__guard12format__x100(value) {
  const sign = value < 0 ? "-" : "";
  const magnitude = BigInt.asUintN(64, BigInt(value));
  const abs = BigInt.asIntN(64, magnitude) < BigInt.asIntN(64, 0n) ? BigInt.asUintN(64, -magnitude) : magnitude;
  if (100n === 0n) {
    $panic();
  }
  const whole = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asIntN(64, abs) / BigInt.asIntN(64, 100n)))) | 0;
  if (100n === 0n) {
    $panic();
  }
  const frac = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asIntN(64, abs) % BigInt.asIntN(64, 100n)))) | 0;
  return frac === 0 ? `${sign}${_M0MPC13int3Int18to__string_2einner(whole, 10)}` : (frac % 10 | 0) === 0 ? `${sign}${_M0MPC13int3Int18to__string_2einner(whole, 10)}.${_M0MPC13int3Int18to__string_2einner(frac / 10 | 0, 10)}` : `${sign}${_M0MPC13int3Int18to__string_2einner(whole, 10)}.${_M0FP28krisl99920moon__caption__guard3pad(frac, 2)}`;
}
function _M0FP28krisl99920moon__caption__guard17split__whitespace(s) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const chars = _M0MPC16string6String9to__array(s);
  let start = -1;
  const _bind = chars.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      if (_M0FP28krisl99920moon__caption__guard9is__space(chars.buf[i])) {
        if (start >= 0) {
          _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, _M0FP28krisl99920moon__caption__guard12chars__slice(chars, start, i));
          start = -1;
        }
      } else {
        if (start < 0) {
          start = i;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (start >= 0) {
    _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, _M0FP28krisl99920moon__caption__guard12chars__slice(chars, start, chars.len));
  }
  return out;
}
function _M0FP28krisl99920moon__caption__guard13named__entity(name) {
  switch (name) {
    case "amp": {
      return 38;
    }
    case "lt": {
      return 60;
    }
    case "gt": {
      return 62;
    }
    case "quot": {
      return 34;
    }
    case "apos": {
      return 39;
    }
    case "nbsp": {
      return 160;
    }
    case "copy": {
      return 169;
    }
    case "reg": {
      return 174;
    }
    case "trade": {
      return 8482;
    }
    case "hellip": {
      return 8230;
    }
    case "mdash": {
      return 8212;
    }
    case "ndash": {
      return 8211;
    }
    case "lsquo": {
      return 8216;
    }
    case "rsquo": {
      return 8217;
    }
    case "ldquo": {
      return 8220;
    }
    case "rdquo": {
      return 8221;
    }
    case "laquo": {
      return 171;
    }
    case "raquo": {
      return 187;
    }
    case "middot": {
      return 183;
    }
    case "deg": {
      return 176;
    }
    case "plusmn": {
      return 177;
    }
    case "times": {
      return 215;
    }
    case "divide": {
      return 247;
    }
    case "eacute": {
      return 233;
    }
    case "egrave": {
      return 232;
    }
    case "agrave": {
      return 224;
    }
    case "ccedil": {
      return 231;
    }
    case "ouml": {
      return 246;
    }
    case "uuml": {
      return 252;
    }
    case "auml": {
      return 228;
    }
    case "szlig": {
      return 223;
    }
    case "ntilde": {
      return 241;
    }
    default: {
      return -1;
    }
  }
}
function _M0FP28krisl99920moon__caption__guard11parse__uint(s) {
  const text = _M0FP28krisl99920moon__caption__guard10trim__text(s);
  if (text.length === 0) {
    return undefined;
  }
  let value = 0n;
  const _bind = _M0MPC16string6String9to__array(text);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const c = _bind$3[_];
      if (!_M0MPC14char4Char16is__ascii__digit(c)) {
        return undefined;
      }
      value = BigInt.asUintN(64, BigInt.asUintN(64, value * 10n) + BigInt.asUintN(64, BigInt(c - 48 | 0)));
      if (BigInt.asIntN(64, value) > BigInt.asIntN(64, _M0FP28krisl99920moon__caption__guard11parse__uintN5limitS1079)) {
        return undefined;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return Number(BigInt.asIntN(32, value)) | 0;
}
function _M0FP28krisl99920moon__caption__guard22decode__html__entities(text) {
  const chars = _M0MPC16string6String9to__array(text);
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = 0;
  while (true) {
    if (i < chars.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] !== 38) {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        _M0IPB13StringBuilderPB6Logger11write__char(out, chars.buf[_bind$2]);
        i = i + 1 | 0;
        continue;
      }
      let semi = -1;
      let j = i + 1 | 0;
      while (true) {
        if (j < chars.len && j <= (i + 12 | 0)) {
          const _bind$2 = j;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          if (chars.buf[_bind$2] === 59) {
            semi = j;
            break;
          }
          let _tmp;
          const _bind$3 = j;
          if (_bind$3 < 0 || _bind$3 >= chars.len) {
            $panic();
          }
          if (_M0FP28krisl99920moon__caption__guard9is__space(chars.buf[_bind$3])) {
            _tmp = true;
          } else {
            const _bind$4 = j;
            if (_bind$4 < 0 || _bind$4 >= chars.len) {
              $panic();
            }
            _tmp = chars.buf[_bind$4] === 38;
          }
          if (_tmp) {
            break;
          }
          j = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (semi < 0 || semi === (i + 1 | 0)) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 38);
        i = i + 1 | 0;
        continue;
      }
      const body = _M0FP28krisl99920moon__caption__guard12chars__slice(chars, i + 1 | 0, semi);
      let code = -1;
      if (_M0MPC16string6String11has__prefix(body, _M0FP28krisl99920moon__caption__guard22decode__html__entitiesN6recordS1089) || _M0MPC16string6String11has__prefix(body, _M0FP28krisl99920moon__caption__guard22decode__html__entitiesN6recordS1090)) {
        const hex = _M0MPC16string6String9to__array(body);
        if (hex.len > 2) {
          code = 0;
          const _bind$2 = hex.len;
          let _tmp = 2;
          while (true) {
            const k = _tmp;
            if (k < _bind$2) {
              if (k < 0 || k >= hex.len) {
                $panic();
              }
              const c = hex.buf[k];
              const digit = _M0MPC14char4Char16is__ascii__digit(c) ? c - 48 | 0 : c >= 97 && c <= 102 ? (c - 97 | 0) + 10 | 0 : c >= 65 && c <= 70 ? (c - 65 | 0) + 10 | 0 : -1;
              if (digit < 0) {
                code = -1;
                break;
              }
              code = (Math.imul(code, 16) | 0) + digit | 0;
              if (code > 1114111) {
                code = -1;
                break;
              }
              _tmp = k + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
      } else {
        if (_M0MPC16string6String11has__prefix(body, _M0FP28krisl99920moon__caption__guard22decode__html__entitiesN6recordS1091)) {
          const _bind$2 = _M0FP28krisl99920moon__caption__guard11parse__uint(_M0FP28krisl99920moon__caption__guard12chars__slice(_M0MPC16string6String9to__array(body), 1, body.length));
          let _tmp;
          if (_bind$2 === undefined) {
            _tmp = -1;
          } else {
            const _Some = _bind$2;
            _tmp = _Some;
          }
          code = _tmp;
        } else {
          code = _M0FP28krisl99920moon__caption__guard13named__entity(body);
        }
      }
      if (code <= 0 || (code > 1114111 || code >= 55296 && code <= 57343)) {
        const _p = _M0FP28krisl99920moon__caption__guard12chars__slice(chars, i, semi + 1 | 0);
        out.val = `${out.val}${_p}`;
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(out, code);
      }
      i = semi + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard17is__ascii__letter(c) {
  return c >= 97 && c <= 122 || c >= 65 && c <= 90;
}
function _M0FP28krisl99920moon__caption__guard25split__top__level__commas(s) {
  const chars = _M0MPC16string6String9to__array(s);
  const out = new _M0TPB5ArrayGsE([], 0);
  let depth = 0;
  let start = 0;
  const _bind = chars.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      if (chars.buf[i] === 40) {
        depth = depth + 1 | 0;
      } else {
        if (i < 0 || i >= chars.len) {
          $panic();
        }
        if (chars.buf[i] === 41) {
          if (depth > 0) {
            depth = depth - 1 | 0;
          }
        } else {
          let _tmp$2;
          if (i < 0 || i >= chars.len) {
            $panic();
          }
          if (chars.buf[i] === 44) {
            _tmp$2 = depth === 0;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, _M0FP28krisl99920moon__caption__guard10trim__text(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, start, i)));
            start = i + 1 | 0;
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const tail = _M0FP28krisl99920moon__caption__guard10trim__text(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, start, chars.len));
  if (tail.length > 0 || out.len > 0) {
    _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, tail);
  }
  return out;
}
function _M0FP28krisl99920moon__caption__guard23ass__known__tag__prefix(token) {
  let known_buf = ["pos", "move", "org", "an", "a", "fad", "fade", "clip", "iclip", "t", "c", "1c", "2c", "3c", "4c", "alpha", "1a", "2a", "3a", "4a", "b", "i", "u", "s", "bord", "xbord", "ybord", "shad", "xshad", "yshad", "be", "blur", "fn", "fs", "fscx", "fscy", "fsp", "frx", "fry", "frz", "fr", "fax", "fay", "fe", "k", "K", "kf", "ko", "kt", "q", "r", "pbo", "p"];
  let known_len = 53;
  let best = "";
  const _bind = known_len;
  const _bind$2 = known_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const name = _bind$2[_];
      if (_M0MPC16string6String11has__prefix(token, new _M0TPC16string10StringView(name, 0, name.length)) && name.length > best.length) {
        best = name;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return best;
}
function _M0FP28krisl99920moon__caption__guard21parse__ass__overrides(text) {
  const chars = _M0MPC16string6String9to__array(text);
  const out = new _M0TPB5ArrayGRP28krisl99920moon__caption__guard11AssOverrideE([], 0);
  let i = 0;
  while (true) {
    if (i < chars.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] !== 123) {
        i = i + 1 | 0;
        continue;
      }
      let block_end = i + 1 | 0;
      while (true) {
        let _tmp;
        if (block_end < chars.len) {
          const _bind$2 = block_end;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp = chars.buf[_bind$2] !== 125;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          block_end = block_end + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let j = i + 1 | 0;
      while (true) {
        if (j < block_end) {
          const _bind$2 = j;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          if (chars.buf[_bind$2] !== 92) {
            j = j + 1 | 0;
            continue;
          }
          const tag_start = j;
          j = j + 1 | 0;
          const name_start = j;
          while (true) {
            let _tmp;
            if (j < block_end) {
              let _tmp$2;
              const _bind$3 = j;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              if (_M0MPC14char4Char16is__ascii__digit(chars.buf[_bind$3])) {
                _tmp$2 = true;
              } else {
                const _bind$4 = j;
                if (_bind$4 < 0 || _bind$4 >= chars.len) {
                  $panic();
                }
                _tmp$2 = _M0FP28krisl99920moon__caption__guard17is__ascii__letter(chars.buf[_bind$4]);
              }
              _tmp = _tmp$2;
            } else {
              _tmp = false;
            }
            if (_tmp) {
              j = j + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (j === name_start) {
            continue;
          }
          const token = _M0FP28krisl99920moon__caption__guard12chars__slice(chars, name_start, j);
          let name = token;
          let _tmp;
          if (j >= block_end) {
            _tmp = true;
          } else {
            const _bind$3 = j;
            if (_bind$3 < 0 || _bind$3 >= chars.len) {
              $panic();
            }
            _tmp = chars.buf[_bind$3] !== 40;
          }
          if (_tmp) {
            const known = _M0FP28krisl99920moon__caption__guard23ass__known__tag__prefix(token);
            if (known.length > 0 && known.length < token.length) {
              name = known;
              j = name_start + known.length | 0;
            }
          }
          let args = new _M0TPB5ArrayGsE([], 0);
          let _tmp$2;
          if (j < block_end) {
            const _bind$3 = j;
            if (_bind$3 < 0 || _bind$3 >= chars.len) {
              $panic();
            }
            _tmp$2 = chars.buf[_bind$3] === 40;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            const args_start = j + 1 | 0;
            let depth = 1;
            j = j + 1 | 0;
            while (true) {
              if (j < block_end && depth > 0) {
                const _bind$3 = j;
                if (_bind$3 < 0 || _bind$3 >= chars.len) {
                  $panic();
                }
                if (chars.buf[_bind$3] === 40) {
                  depth = depth + 1 | 0;
                } else {
                  const _bind$4 = j;
                  if (_bind$4 < 0 || _bind$4 >= chars.len) {
                    $panic();
                  }
                  if (chars.buf[_bind$4] === 41) {
                    depth = depth - 1 | 0;
                  }
                }
                j = j + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const args_end = depth === 0 ? j - 1 | 0 : j;
            args = _M0FP28krisl99920moon__caption__guard25split__top__level__commas(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, args_start, args_end));
          } else {
            const value_start = j;
            while (true) {
              let _tmp$3;
              if (j < block_end) {
                const _bind$3 = j;
                if (_bind$3 < 0 || _bind$3 >= chars.len) {
                  $panic();
                }
                _tmp$3 = chars.buf[_bind$3] !== 92;
              } else {
                _tmp$3 = false;
              }
              if (_tmp$3) {
                j = j + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const value = _M0FP28krisl99920moon__caption__guard10trim__text(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, value_start, j));
            if (value.length > 0) {
              args = new _M0TPB5ArrayGsE([value], 1);
            }
          }
          _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, new _M0TP28krisl99920moon__caption__guard11AssOverride(name, args, _M0FP28krisl99920moon__caption__guard12chars__slice(chars, tag_start, j)));
          continue;
        } else {
          break;
        }
      }
      i = block_end + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP28krisl99920moon__caption__guard12lower__ascii(s) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = _M0MPC16string6String9to__array(s);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const c = _bind$3[_];
      if (c >= 65 && c <= 90) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, c + 32 | 0);
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(out, c);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard26ssa__alignment__to__numpad(value) {
  switch (value) {
    case 1: {
      return 1;
    }
    case 2: {
      return 2;
    }
    case 3: {
      return 3;
    }
    case 9: {
      return 4;
    }
    case 10: {
      return 5;
    }
    case 11: {
      return 6;
    }
    case 5: {
      return 7;
    }
    case 6: {
      return 8;
    }
    case 7: {
      return 9;
    }
    default: {
      return value;
    }
  }
}
function _M0FP28krisl99920moon__caption__guard27normalize__ass__field__name(name) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = _M0MPC16string6String9to__array(_M0FP28krisl99920moon__caption__guard12lower__ascii(name));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const c = _bind$3[_];
      if (c !== 32 && (c !== 9 && (c !== 95 && c !== 45))) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, c);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard17ass__field__index(format, name) {
  const wanted = _M0FP28krisl99920moon__caption__guard27normalize__ass__field__name(name);
  const _bind = format.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i < 0 || i >= format.len) {
        $panic();
      }
      if (_M0FP28krisl99920moon__caption__guard27normalize__ass__field__name(format.buf[i]) === wanted) {
        return i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return -1;
}
function _M0FP28krisl99920moon__caption__guard17ass__first__field(fields, format, names) {
  const _bind = names.len;
  const _bind$2 = names.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const name = _bind$2[_];
      const at = _M0FP28krisl99920moon__caption__guard17ass__field__index(format, name);
      let _tmp$2;
      if (at >= 0) {
        let _tmp$3;
        if (at < fields.len) {
          if (at < 0 || at >= fields.len) {
            $panic();
          }
          _tmp$3 = fields.buf[at].length > 0;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        if (at < 0 || at >= fields.len) {
          $panic();
        }
        return { _0: at, _1: fields.buf[at] };
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP28krisl99920moon__caption__guard17ass__first__fieldN5tupleS1191;
}
function _M0FP28krisl99920moon__caption__guard19ass__numeric__issue(issues, line_no, label, value) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "line ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, line_no);
  const _p$2 = ": invalid numeric value for ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, label);
  const _p$3 = ": '";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, value);
  const _p$4 = "'";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(issues, _string_builder.val);
}
function _M0FP28krisl99920moon__caption__guard17ass__checked__int(fields, format, names, fallback, line_no, issues) {
  const _bind = _M0FP28krisl99920moon__caption__guard17ass__first__field(fields, format, names);
  const _at = _bind._0;
  const _value = _bind._1;
  if (_at < 0) {
    return fallback;
  }
  const _bind$2 = _M0FP28krisl99920moon__caption__guard18parse__signed__int(_value);
  if (_bind$2 === undefined) {
    if (_at < 0 || _at >= format.len) {
      $panic();
    }
    _M0FP28krisl99920moon__caption__guard19ass__numeric__issue(issues, line_no, format.buf[_at], _value);
    return fallback;
  } else {
    const _Some = _bind$2;
    return _Some;
  }
}
function _M0FP28krisl99920moon__caption__guard18ass__checked__x100(fields, format, names, fallback, line_no, issues) {
  const _bind = _M0FP28krisl99920moon__caption__guard17ass__first__field(fields, format, names);
  const _at = _bind._0;
  const _value = _bind._1;
  if (_at < 0) {
    return fallback;
  }
  const _bind$2 = _M0FP28krisl99920moon__caption__guard20parse__decimal__x100(_value);
  if (_bind$2 === undefined) {
    if (_at < 0 || _at >= format.len) {
      $panic();
    }
    _M0FP28krisl99920moon__caption__guard19ass__numeric__issue(issues, line_no, format.buf[_at], _value);
    return fallback;
  } else {
    const _Some = _bind$2;
    return _Some;
  }
}
function _M0FP28krisl99920moon__caption__guard18ass__checked__bool(fields, format, names, line_no, issues) {
  const _bind = _M0FP28krisl99920moon__caption__guard17ass__first__field(fields, format, names);
  const _at = _bind._0;
  const _value = _bind._1;
  if (_at < 0) {
    return false;
  }
  const lower = _M0FP28krisl99920moon__caption__guard12lower__ascii(_value);
  if (lower === "true" || lower === "yes") {
    return true;
  } else {
    if (lower === "false" || lower === "no") {
      return false;
    } else {
      const _bind$2 = _M0FP28krisl99920moon__caption__guard18parse__signed__int(_value);
      if (_bind$2 === undefined) {
        if (_at < 0 || _at >= format.len) {
          $panic();
        }
        _M0FP28krisl99920moon__caption__guard19ass__numeric__issue(issues, line_no, format.buf[_at], _value);
        return false;
      } else {
        const _Some = _bind$2;
        const _parsed = _Some;
        return _parsed !== 0;
      }
    }
  }
}
function _M0FP28krisl99920moon__caption__guard20ass__decimal__colour(value) {
  const digits = _M0MPC16string6String9to__array("0123456789ABCDEF");
  let rest = BigInt.asUintN(64, BigInt(value));
  if (BigInt.asIntN(64, rest) < BigInt.asIntN(64, 0n)) {
    rest = BigInt.asUintN(64, rest + 4294967296n);
  }
  const reversed = new _M0TPB5ArrayGiE([], 0);
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < 8) {
      const _tmp$2 = rest;
      if (16n === 0n) {
        $panic();
      }
      _M0MPC15array5Array4pushGiE(reversed, Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asIntN(64, _tmp$2) % BigInt.asIntN(64, 16n)))) | 0);
      const _tmp$3 = rest;
      if (16n === 0n) {
        $panic();
      }
      rest = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 16n));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "&H";
  out.val = `${out.val}${_p}`;
  let i = 7;
  while (true) {
    if (i >= 0) {
      const _bind = i;
      if (_bind < 0 || _bind >= reversed.len) {
        $panic();
      }
      const _bind$2 = reversed.buf[_bind];
      if (_bind$2 < 0 || _bind$2 >= digits.len) {
        $panic();
      }
      _M0IPB13StringBuilderPB6Logger11write__char(out, digits.buf[_bind$2]);
      i = i - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard20ass__is__hex__colour(value) {
  const lower = _M0FP28krisl99920moon__caption__guard12lower__ascii(value);
  if (!_M0MPC16string6String11has__prefix(lower, _M0FP28krisl99920moon__caption__guard20ass__is__hex__colourN6recordS1254)) {
    return false;
  }
  const chars = _M0MPC16string6String9to__array(lower);
  let hi = chars.len;
  let _tmp;
  if (hi > 2) {
    const _bind = hi - 1 | 0;
    if (_bind < 0 || _bind >= chars.len) {
      $panic();
    }
    _tmp = chars.buf[_bind] === 38;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    hi = hi - 1 | 0;
  }
  if ((hi - 2 | 0) < 1 || (hi - 2 | 0) > 8) {
    return false;
  }
  const _bind = hi;
  let _tmp$2 = 2;
  while (true) {
    const i = _tmp$2;
    if (i < _bind) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      const c = chars.buf[i];
      if (!_M0MPC14char4Char16is__ascii__digit(c) && !(c >= 97 && c <= 102)) {
        return false;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP28krisl99920moon__caption__guard20ass__checked__colour(fields, format, names, fallback, line_no, issues) {
  const _bind = _M0FP28krisl99920moon__caption__guard17ass__first__field(fields, format, names);
  const _at = _bind._0;
  const _value = _bind._1;
  if (_at < 0) {
    return fallback;
  }
  if (_M0FP28krisl99920moon__caption__guard20ass__is__hex__colour(_value)) {
    return _value;
  } else {
    const _bind$2 = _M0FP28krisl99920moon__caption__guard18parse__signed__int(_value);
    if (_bind$2 === undefined) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "line ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, line_no);
      const _p$2 = ": invalid colour value for ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      if (_at < 0 || _at >= format.len) {
        $panic();
      }
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, format.buf[_at]);
      const _p$3 = ": '";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _value);
      const _p$4 = "'";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(issues, _string_builder.val);
      return _value;
    } else {
      const _Some = _bind$2;
      const _parsed = _Some;
      return _M0FP28krisl99920moon__caption__guard20ass__decimal__colour(_parsed);
    }
  }
}
function _M0FP28krisl99920moon__caption__guard14ass__margin__v(fields, format, prefer_top, fallback, line_no, issues) {
  const names = prefer_top ? new _M0TPB5ArrayGsE(["marginv", "marginvertical", "margint", "marginb"], 4) : new _M0TPB5ArrayGsE(["marginv", "marginvertical", "marginb", "margint"], 4);
  const _bind = names.len;
  const _bind$2 = names.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const name = _bind$2[_];
      const at = _M0FP28krisl99920moon__caption__guard17ass__field__index(format, name);
      let _tmp$2;
      if (at >= 0) {
        let _tmp$3;
        if (at < fields.len) {
          if (at < 0 || at >= fields.len) {
            $panic();
          }
          _tmp$3 = fields.buf[at].length > 0;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        if (at < 0 || at >= fields.len) {
          $panic();
        }
        const _bind$3 = _M0FP28krisl99920moon__caption__guard18parse__signed__int(fields.buf[at]);
        if (_bind$3 === undefined) {
          if (at < 0 || at >= format.len) {
            $panic();
          }
          const _tmp$3 = format.buf[at];
          if (at < 0 || at >= fields.len) {
            $panic();
          }
          _M0FP28krisl99920moon__caption__guard19ass__numeric__issue(issues, line_no, _tmp$3, fields.buf[at]);
        } else {
          const _Some = _bind$3;
          const _parsed = _Some;
          return _parsed;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return fallback;
}
function _M0FP28krisl99920moon__caption__guard17ass__layer__value(fields, format, line_no, issues) {
  const _bind = _M0FP28krisl99920moon__caption__guard17ass__first__field(fields, format, new _M0TPB5ArrayGsE(["layer", "marked"], 2));
  const _at = _bind._0;
  const _value = _bind._1;
  if (_at < 0) {
    return 0;
  }
  const chars = _M0MPC16string6String9to__array(_value);
  let digits = _value;
  const _bind$2 = chars.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      if (chars.buf[i] === 61) {
        digits = _M0FP28krisl99920moon__caption__guard10trim__text(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, i + 1 | 0, chars.len));
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$3 = _M0FP28krisl99920moon__caption__guard18parse__signed__int(digits);
  if (_bind$3 === undefined) {
    if (_at < 0 || _at >= format.len) {
      $panic();
    }
    _M0FP28krisl99920moon__caption__guard19ass__numeric__issue(issues, line_no, format.buf[_at], _value);
    return 0;
  } else {
    const _Some = _bind$3;
    return _Some;
  }
}
function _M0FP28krisl99920moon__caption__guard27ass__default__style__format() {
  return new _M0TPB5ArrayGsE(["Name", "Fontname", "Fontsize", "PrimaryColour", "SecondaryColour", "OutlineColour", "BackColour", "Bold", "Italic", "Underline", "StrikeOut", "ScaleX", "ScaleY", "Spacing", "Angle", "BorderStyle", "Outline", "Shadow", "Alignment", "MarginL", "MarginR", "MarginV", "Encoding"], 23);
}
function _M0FP28krisl99920moon__caption__guard27ssa__default__style__format() {
  return new _M0TPB5ArrayGsE(["Name", "Fontname", "Fontsize", "PrimaryColour", "SecondaryColour", "TertiaryColour", "BackColour", "Bold", "Italic", "BorderStyle", "Outline", "Shadow", "Alignment", "MarginL", "MarginR", "MarginV", "AlphaLevel", "Encoding"], 18);
}
function _M0FP28krisl99920moon__caption__guard27ass__default__event__format() {
  return new _M0TPB5ArrayGsE(["Layer", "Start", "End", "Style", "Name", "MarginL", "MarginR", "MarginV", "Effect", "Text"], 10);
}
function _M0FP28krisl99920moon__caption__guard23ass__trim__blank__edges(lines) {
  let lo = 0;
  while (true) {
    let _tmp;
    if (lo < lines.len) {
      const _bind = lo;
      if (_bind < 0 || _bind >= lines.len) {
        $panic();
      }
      _tmp = _M0FP28krisl99920moon__caption__guard10trim__text(lines.buf[_bind]).length === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      lo = lo + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let hi = lines.len;
  while (true) {
    let _tmp;
    if (hi > lo) {
      const _bind = hi - 1 | 0;
      if (_bind < 0 || _bind >= lines.len) {
        $panic();
      }
      _tmp = _M0FP28krisl99920moon__caption__guard10trim__text(lines.buf[_bind]).length === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      hi = hi - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = new _M0TPB5ArrayGsE([], 0);
  const _bind = lo;
  const _bind$2 = hi;
  let _tmp = _bind;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      if (i < 0 || i >= lines.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, lines.buf[i]);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP28krisl99920moon__caption__guard22parse__ass__style__row(fields, format, is_ssa, line_no, issues) {
  const d = _M0MP28krisl99920moon__caption__guard8AssStyle7defaultN6recordS1176;
  const _p = new _M0TPB5ArrayGsE(["fontname", "font"], 2);
  const font_name_value = _M0FP28krisl99920moon__caption__guard17ass__first__field(fields, format, _p)._1;
  const font_size_x100 = _M0FP28krisl99920moon__caption__guard18ass__checked__x100(fields, format, new _M0TPB5ArrayGsE(["fontsize", "size"], 2), d.font_size_x100, line_no, issues);
  const primary_colour = _M0FP28krisl99920moon__caption__guard20ass__checked__colour(fields, format, new _M0TPB5ArrayGsE(["primarycolour", "primarycolor"], 2), d.primary_colour, line_no, issues);
  const secondary_colour = _M0FP28krisl99920moon__caption__guard20ass__checked__colour(fields, format, new _M0TPB5ArrayGsE(["secondarycolour", "secondarycolor"], 2), d.secondary_colour, line_no, issues);
  const outline_colour = _M0FP28krisl99920moon__caption__guard20ass__checked__colour(fields, format, new _M0TPB5ArrayGsE(["outlinecolour", "outlinecolor", "tertiarycolour", "tertiarycolor"], 4), d.outline_colour, line_no, issues);
  const back_colour = _M0FP28krisl99920moon__caption__guard20ass__checked__colour(fields, format, new _M0TPB5ArrayGsE(["backcolour", "backcolor", "backgroundcolour", "backgroundcolor"], 4), d.back_colour, line_no, issues);
  const bold = _M0FP28krisl99920moon__caption__guard18ass__checked__bool(fields, format, new _M0TPB5ArrayGsE(["bold"], 1), line_no, issues);
  const italic = _M0FP28krisl99920moon__caption__guard18ass__checked__bool(fields, format, new _M0TPB5ArrayGsE(["italic"], 1), line_no, issues);
  const underline = _M0FP28krisl99920moon__caption__guard18ass__checked__bool(fields, format, new _M0TPB5ArrayGsE(["underline"], 1), line_no, issues);
  const strike_out = _M0FP28krisl99920moon__caption__guard18ass__checked__bool(fields, format, new _M0TPB5ArrayGsE(["strikeout", "strikethrough"], 2), line_no, issues);
  const scale_x_x100 = _M0FP28krisl99920moon__caption__guard18ass__checked__x100(fields, format, new _M0TPB5ArrayGsE(["scalex"], 1), d.scale_x_x100, line_no, issues);
  const scale_y_x100 = _M0FP28krisl99920moon__caption__guard18ass__checked__x100(fields, format, new _M0TPB5ArrayGsE(["scaley"], 1), d.scale_y_x100, line_no, issues);
  const spacing_x100 = _M0FP28krisl99920moon__caption__guard18ass__checked__x100(fields, format, new _M0TPB5ArrayGsE(["spacing"], 1), d.spacing_x100, line_no, issues);
  const angle_x100 = _M0FP28krisl99920moon__caption__guard18ass__checked__x100(fields, format, new _M0TPB5ArrayGsE(["angle"], 1), d.angle_x100, line_no, issues);
  const border_style = _M0FP28krisl99920moon__caption__guard17ass__checked__int(fields, format, new _M0TPB5ArrayGsE(["borderstyle"], 1), d.border_style, line_no, issues);
  const outline_x100 = _M0FP28krisl99920moon__caption__guard18ass__checked__x100(fields, format, new _M0TPB5ArrayGsE(["outline", "outlinewidth"], 2), d.outline_x100, line_no, issues);
  const shadow_x100 = _M0FP28krisl99920moon__caption__guard18ass__checked__x100(fields, format, new _M0TPB5ArrayGsE(["shadow", "shadowdepth"], 2), d.shadow_x100, line_no, issues);
  const alignment_raw = _M0FP28krisl99920moon__caption__guard17ass__checked__int(fields, format, new _M0TPB5ArrayGsE(["alignment"], 1), d.alignment, line_no, issues);
  const alignment = is_ssa ? _M0FP28krisl99920moon__caption__guard26ssa__alignment__to__numpad(alignment_raw) : alignment_raw;
  const margin_l = _M0FP28krisl99920moon__caption__guard17ass__checked__int(fields, format, new _M0TPB5ArrayGsE(["marginl", "marginleft"], 2), d.margin_l, line_no, issues);
  const margin_r = _M0FP28krisl99920moon__caption__guard17ass__checked__int(fields, format, new _M0TPB5ArrayGsE(["marginr", "marginright"], 2), d.margin_r, line_no, issues);
  const margin_v = _M0FP28krisl99920moon__caption__guard14ass__margin__v(fields, format, alignment >= 7 && alignment <= 9, d.margin_v, line_no, issues);
  const encoding = _M0FP28krisl99920moon__caption__guard17ass__checked__int(fields, format, new _M0TPB5ArrayGsE(["encoding", "charset"], 2), d.encoding, line_no, issues);
  const _p$2 = new _M0TPB5ArrayGsE(["name"], 1);
  return new _M0TP28krisl99920moon__caption__guard8AssStyle(_M0FP28krisl99920moon__caption__guard17ass__first__field(fields, format, _p$2)._1, font_name_value.length > 0 ? font_name_value : d.font_name, font_size_x100, primary_colour, secondary_colour, outline_colour, back_colour, bold, italic, underline, strike_out, scale_x_x100, scale_y_x100, spacing_x100, angle_x100, border_style, outline_x100, shadow_x100, alignment, margin_l, margin_r, margin_v, encoding);
}
function _M0FP28krisl99920moon__caption__guard22ass__field__index__any(format, names) {
  const _bind = names.len;
  const _bind$2 = names.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const name = _bind$2[_];
      const at = _M0FP28krisl99920moon__caption__guard17ass__field__index(format, name);
      if (at >= 0) {
        return at;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return -1;
}
function _M0FP28krisl99920moon__caption__guard28ass__is__recognised__section(normalized) {
  switch (normalized) {
    case "scriptinfo": {
      return true;
    }
    case "v4styles": {
      return true;
    }
    case "v4+styles": {
      return true;
    }
    case "v4++styles": {
      return true;
    }
    case "events": {
      return true;
    }
    case "fonts": {
      return true;
    }
    case "graphics": {
      return true;
    }
    case "aegisubprojectgarbage": {
      return true;
    }
    case "aegisubextradata": {
      return true;
    }
    default: {
      return false;
    }
  }
}
function _M0FP28krisl99920moon__caption__guard29normalize__ass__section__name(name) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = _M0MPC16string6String9to__array(_M0FP28krisl99920moon__caption__guard12lower__ascii(name));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const c = _bind$3[_];
      if (c !== 32 && c !== 9) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, c);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard18ass__section__name(line) {
  const text = _M0FP28krisl99920moon__caption__guard10trim__text(line);
  const chars = _M0MPC16string6String9to__array(text);
  let _tmp;
  if (chars.len < 3) {
    _tmp = true;
  } else {
    if (0 >= chars.len) {
      $panic();
    }
    _tmp = chars.buf[0] !== 91;
  }
  if (_tmp) {
    return undefined;
  }
  let close = -1;
  const _bind = chars.len;
  let _tmp$2 = 1;
  while (true) {
    const i = _tmp$2;
    if (i < _bind) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      if (chars.buf[i] === 91) {
        return undefined;
      }
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      if (chars.buf[i] === 93) {
        close = i;
        break;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (close <= 1) {
    return undefined;
  }
  const name = _M0FP28krisl99920moon__caption__guard10trim__text(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, 1, close));
  if (name.length === 0) {
    return undefined;
  }
  const rest = _M0FP28krisl99920moon__caption__guard10trim__text(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, close + 1 | 0, chars.len));
  return rest.length === 0 || (_M0MPC16string6String11has__prefix(rest, _M0FP28krisl99920moon__caption__guard18ass__section__nameN6recordS1365) || _M0FP28krisl99920moon__caption__guard28ass__is__recognised__section(_M0FP28krisl99920moon__caption__guard29normalize__ass__section__name(name))) ? name : undefined;
}
function _M0FP28krisl99920moon__caption__guard11join__lines(lines) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = lines.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 10);
      }
      if (i < 0 || i >= lines.len) {
        $panic();
      }
      const _p = lines.buf[i];
      out.val = `${out.val}${_p}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard12split__lines(s) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const chars = _M0MPC16string6String9to__array(s);
  let current = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = 0;
  while (true) {
    if (i < chars.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const c = chars.buf[_bind];
      if (c === 10 || c === 13) {
        const _p = current;
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, _M0FP28krisl99920moon__caption__guard10trim__text(_p.val));
        current = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        let _tmp;
        if (c === 13) {
          let _tmp$2;
          if ((i + 1 | 0) < chars.len) {
            const _bind$2 = i + 1 | 0;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            _tmp$2 = chars.buf[_bind$2] === 10;
          } else {
            _tmp$2 = false;
          }
          _tmp = _tmp$2;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          i = i + 1 | 0;
        }
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(current, c);
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p = current;
  _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, _M0FP28krisl99920moon__caption__guard10trim__text(_p.val));
  return out;
}
function _M0FP28krisl99920moon__caption__guard16clean__ass__text(text) {
  const chars = _M0MPC16string6String9to__array(text);
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = 0;
  while (true) {
    if (i < chars.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const c = chars.buf[_bind];
      if (c === 123) {
        while (true) {
          let _tmp;
          if (i < chars.len) {
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            _tmp = chars.buf[_bind$2] !== 125;
          } else {
            _tmp = false;
          }
          if (_tmp) {
            i = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        i = i + 1 | 0;
      } else {
        let _tmp;
        if (c === 92) {
          let _tmp$2;
          if ((i + 1 | 0) < chars.len) {
            let _tmp$3;
            const _bind$2 = i + 1 | 0;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$2] === 78) {
              _tmp$3 = true;
            } else {
              const _bind$3 = i + 1 | 0;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              _tmp$3 = chars.buf[_bind$3] === 110;
            }
            _tmp$2 = _tmp$3;
          } else {
            _tmp$2 = false;
          }
          _tmp = _tmp$2;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          _M0IPB13StringBuilderPB6Logger11write__char(out, 10);
          i = i + 2 | 0;
        } else {
          let _tmp$2;
          if (c === 92) {
            let _tmp$3;
            if ((i + 1 | 0) < chars.len) {
              const _bind$2 = i + 1 | 0;
              if (_bind$2 < 0 || _bind$2 >= chars.len) {
                $panic();
              }
              _tmp$3 = chars.buf[_bind$2] === 104;
            } else {
              _tmp$3 = false;
            }
            _tmp$2 = _tmp$3;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            _M0IPB13StringBuilderPB6Logger11write__char(out, 32);
            i = i + 2 | 0;
          } else {
            _M0IPB13StringBuilderPB6Logger11write__char(out, c);
            i = i + 1 | 0;
          }
        }
      }
      continue;
    } else {
      break;
    }
  }
  return _M0FP28krisl99920moon__caption__guard11join__lines(_M0FP28krisl99920moon__caption__guard12split__lines(out.val));
}
function _M0FP28krisl99920moon__caption__guard16parse__timestamp(s) {
  const text = _M0FP28krisl99920moon__caption__guard10trim__text(s);
  const chars = _M0MPC16string6String9to__array(text);
  let sep = -1;
  const _bind = chars.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2;
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      if (chars.buf[i] === 44) {
        _tmp$2 = true;
      } else {
        if (i < 0 || i >= chars.len) {
          $panic();
        }
        _tmp$2 = chars.buf[i] === 46;
      }
      if (_tmp$2) {
        sep = i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (sep < 0) {
    return undefined;
  }
  const frac_text = _M0FP28krisl99920moon__caption__guard12chars__slice(chars, sep + 1 | 0, chars.len);
  const frac_chars = _M0MPC16string6String9to__array(_M0FP28krisl99920moon__caption__guard10trim__text(frac_text));
  if (frac_chars.len === 0) {
    return undefined;
  }
  let millis = 0;
  const _bind$2 = frac_chars.len;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$2) {
      if (i < 0 || i >= frac_chars.len) {
        $panic();
      }
      if (!_M0MPC14char4Char16is__ascii__digit(frac_chars.buf[i])) {
        return undefined;
      }
      if (i < 3) {
        const _tmp$3 = Math.imul(millis, 10) | 0;
        if (i < 0 || i >= frac_chars.len) {
          $panic();
        }
        millis = _tmp$3 + (frac_chars.buf[i] - 48 | 0) | 0;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let taken = frac_chars.len;
  while (true) {
    if (taken < 3) {
      millis = Math.imul(millis, 10) | 0;
      taken = taken + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const clock = _M0FP28krisl99920moon__caption__guard12chars__slice(chars, 0, sep);
  const _p = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string6String5split(clock, _M0FP28krisl99920moon__caption__guard16parse__timestampN6recordS1401));
  const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGsE(_p.len);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let _tmp$3 = 0;
  while (true) {
    const _p$5 = _tmp$3;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      const _p$7 = _M0MPC16string10StringView9to__owned(_p$6);
      _p$2.buf[_p$5] = _p$7;
      _tmp$3 = _p$5 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const parts = _p$2;
  let total_seconds;
  if (parts.len === 3) {
    if (0 >= parts.len) {
      $panic();
    }
    const _bind$3 = _M0FP28krisl99920moon__caption__guard11parse__uint(parts.buf[0]);
    let h;
    if (_bind$3 === undefined) {
      return undefined;
    } else {
      const _Some = _bind$3;
      h = _Some;
    }
    if (1 >= parts.len) {
      $panic();
    }
    const _bind$4 = _M0FP28krisl99920moon__caption__guard11parse__uint(parts.buf[1]);
    let m;
    if (_bind$4 === undefined) {
      return undefined;
    } else {
      const _Some = _bind$4;
      m = _Some;
    }
    if (2 >= parts.len) {
      $panic();
    }
    const _bind$5 = _M0FP28krisl99920moon__caption__guard11parse__uint(parts.buf[2]);
    let sec;
    if (_bind$5 === undefined) {
      return undefined;
    } else {
      const _Some = _bind$5;
      sec = _Some;
    }
    if (m >= 60 || sec >= 60) {
      return undefined;
    }
    total_seconds = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(h)) * 60n) + BigInt.asUintN(64, BigInt(m))) * 60n) + BigInt.asUintN(64, BigInt(sec)));
  } else {
    if (parts.len === 2) {
      if (0 >= parts.len) {
        $panic();
      }
      const _bind$3 = _M0FP28krisl99920moon__caption__guard11parse__uint(parts.buf[0]);
      let m;
      if (_bind$3 === undefined) {
        return undefined;
      } else {
        const _Some = _bind$3;
        m = _Some;
      }
      if (1 >= parts.len) {
        $panic();
      }
      const _bind$4 = _M0FP28krisl99920moon__caption__guard11parse__uint(parts.buf[1]);
      let sec;
      if (_bind$4 === undefined) {
        return undefined;
      } else {
        const _Some = _bind$4;
        sec = _Some;
      }
      if (sec >= 60) {
        return undefined;
      }
      total_seconds = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(m)) * 60n) + BigInt.asUintN(64, BigInt(sec)));
    } else {
      return undefined;
    }
  }
  const total_ms = BigInt.asUintN(64, BigInt.asUintN(64, total_seconds * 1000n) + BigInt.asUintN(64, BigInt(millis)));
  return BigInt.asIntN(64, total_ms) > BigInt.asIntN(64, 2147483647n) ? undefined : Number(BigInt.asIntN(32, total_ms)) | 0;
}
function _M0FP28krisl99920moon__caption__guard21parse__ass__timestamp(s) {
  return _M0FP28krisl99920moon__caption__guard16parse__timestamp(s);
}
function _M0FP28krisl99920moon__caption__guard18split__ass__fields(body, format, text_at) {
  const n = format.len;
  const chars = _M0MPC16string6String9to__array(body);
  const commas = new _M0TPB5ArrayGiE([], 0);
  const _bind = chars.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      if (chars.buf[i] === 44) {
        _M0MPC15array5Array4pushGiE(commas, i);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (commas.len < (n - 1 | 0)) {
    return undefined;
  }
  const right = (n - 1 | 0) - text_at | 0;
  const fields = new _M0TPB5ArrayGsE([], 0);
  let _tmp$2 = 0;
  while (true) {
    const field = _tmp$2;
    if (field < n) {
      let start;
      if (field === 0) {
        start = 0;
      } else {
        if (field <= text_at) {
          const _bind$2 = field - 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= commas.len) {
            $panic();
          }
          start = commas.buf[_bind$2] + 1 | 0;
        } else {
          const _bind$2 = (commas.len - right | 0) + ((field - text_at | 0) - 1 | 0) | 0;
          if (_bind$2 < 0 || _bind$2 >= commas.len) {
            $panic();
          }
          start = commas.buf[_bind$2] + 1 | 0;
        }
      }
      let end;
      if (field < text_at) {
        if (field < 0 || field >= commas.len) {
          $panic();
        }
        end = commas.buf[field];
      } else {
        if (field === text_at) {
          if (right === 0) {
            end = chars.len;
          } else {
            const _bind$2 = commas.len - right | 0;
            if (_bind$2 < 0 || _bind$2 >= commas.len) {
              $panic();
            }
            end = commas.buf[_bind$2];
          }
        } else {
          if (field === (n - 1 | 0)) {
            end = chars.len;
          } else {
            const _bind$2 = (commas.len - right | 0) + (field - text_at | 0) | 0;
            if (_bind$2 < 0 || _bind$2 >= commas.len) {
              $panic();
            }
            end = commas.buf[_bind$2];
          }
        }
      }
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(fields, _M0FP28krisl99920moon__caption__guard10trim__text(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, start, end)));
      _tmp$2 = field + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return fields;
}
function _M0FP28krisl99920moon__caption__guard17split__raw__lines(s) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const chars = _M0MPC16string6String9to__array(s);
  let current = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = 0;
  let _tmp;
  if (chars.len > 0) {
    if (0 >= chars.len) {
      $panic();
    }
    _tmp = chars.buf[0] === 65279;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    i = 1;
  }
  while (true) {
    if (i < chars.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const c = chars.buf[_bind];
      if (c === 10 || c === 13) {
        const _p = current;
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, _p.val);
        current = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        let _tmp$2;
        if (c === 13) {
          let _tmp$3;
          if ((i + 1 | 0) < chars.len) {
            const _bind$2 = i + 1 | 0;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            _tmp$3 = chars.buf[_bind$2] === 10;
          } else {
            _tmp$3 = false;
          }
          _tmp$2 = _tmp$3;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          i = i + 1 | 0;
        }
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(current, c);
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p = current;
  _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, _p.val);
  return out;
}
function _M0FP28krisl99920moon__caption__guard16starts__with__ci(line, prefix) {
  const _tmp = _M0FP28krisl99920moon__caption__guard12lower__ascii(line);
  const _bind = _M0FP28krisl99920moon__caption__guard12lower__ascii(prefix);
  return _M0MPC16string6String11has__prefix(_tmp, new _M0TPC16string10StringView(_bind, 0, _bind.length));
}
function _M0FP28krisl99920moon__caption__guard20parse__ass__document(source) {
  const raw_lines = _M0FP28krisl99920moon__caption__guard17split__raw__lines(source);
  let title = "";
  let play_res_x = 0;
  let play_res_y = 0;
  const script_info = new _M0TPB5ArrayGsE([], 0);
  const styles = new _M0TPB5ArrayGRP28krisl99920moon__caption__guard8AssStyleE([], 0);
  const other_styles = new _M0TPB5ArrayGsE([], 0);
  const events = new _M0TPB5ArrayGRP28krisl99920moon__caption__guard8AssEventE([], 0);
  const other_events = new _M0TPB5ArrayGsE([], 0);
  const extra_sections = new _M0TPB5ArrayGRP28krisl99920moon__caption__guard13AssRawSectionE([], 0);
  const issues = new _M0TPB5ArrayGsE([], 0);
  let style_format = _M0FP28krisl99920moon__caption__guard27ass__default__style__format();
  let style_format_broken = false;
  let styles_is_ssa = false;
  let event_format = _M0FP28krisl99920moon__caption__guard27ass__default__event__format();
  let section = "preamble";
  let seen_events = false;
  let extra_name = "";
  let extra_lines = new _M0TPB5ArrayGsE([], 0);
  let extra_after_events = false;
  const _bind = raw_lines.len;
  let _tmp = 0;
  while (true) {
    const line_no = _tmp;
    if (line_no < _bind) {
      _L: {
        if (line_no < 0 || line_no >= raw_lines.len) {
          $panic();
        }
        const raw_line = raw_lines.buf[line_no];
        const line = _M0FP28krisl99920moon__caption__guard10trim__text(raw_line);
        const _bind$2 = _M0FP28krisl99920moon__caption__guard18ass__section__name(line);
        let header_name;
        if (_bind$2 === undefined) {
          header_name = "";
        } else {
          const _Some = _bind$2;
          header_name = _Some;
        }
        const extra_normalized = _M0FP28krisl99920moon__caption__guard29normalize__ass__section__name(extra_name);
        const in_binary_section = section === "extra" && (extra_normalized === "fonts" || extra_normalized === "graphics");
        const is_header = header_name.length > 0 && (!in_binary_section || _M0FP28krisl99920moon__caption__guard28ass__is__recognised__section(_M0FP28krisl99920moon__caption__guard29normalize__ass__section__name(header_name)));
        if (is_header) {
          if (section === "extra" || section === "preamble") {
            const body = _M0FP28krisl99920moon__caption__guard23ass__trim__blank__edges(extra_lines);
            if (section === "extra" || body.len > 0) {
              _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(extra_sections, new _M0TP28krisl99920moon__caption__guard13AssRawSection(extra_name, body, extra_after_events));
            }
          }
          const normalized = _M0FP28krisl99920moon__caption__guard29normalize__ass__section__name(header_name);
          if (normalized === "scriptinfo") {
            section = "script";
          } else {
            if (normalized === "v4styles") {
              section = "styles";
              styles_is_ssa = true;
              style_format = _M0FP28krisl99920moon__caption__guard27ssa__default__style__format();
              style_format_broken = false;
            } else {
              if (normalized === "v4+styles" || normalized === "v4++styles") {
                section = "styles";
                styles_is_ssa = false;
                style_format = _M0FP28krisl99920moon__caption__guard27ass__default__style__format();
                style_format_broken = false;
              } else {
                if (normalized === "events") {
                  section = "events";
                  seen_events = true;
                  event_format = _M0FP28krisl99920moon__caption__guard27ass__default__event__format();
                } else {
                  section = "extra";
                  extra_name = header_name;
                  extra_lines = new _M0TPB5ArrayGsE([], 0);
                  extra_after_events = seen_events;
                }
              }
            }
          }
          break _L;
        }
        if (section === "preamble" || section === "extra") {
          _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(extra_lines, raw_line);
          break _L;
        }
        if (line.length === 0) {
          break _L;
        }
        if (section === "script") {
          const chars = _M0MPC16string6String9to__array(line);
          let colon = -1;
          const _bind$3 = chars.len;
          let _tmp$2 = 0;
          while (true) {
            const i = _tmp$2;
            if (i < _bind$3) {
              if (i < 0 || i >= chars.len) {
                $panic();
              }
              if (chars.buf[i] === 58) {
                colon = i;
                break;
              }
              _tmp$2 = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (colon > 0) {
            const key = _M0FP28krisl99920moon__caption__guard27normalize__ass__field__name(_M0FP28krisl99920moon__caption__guard10trim__text(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, 0, colon)));
            const value = _M0FP28krisl99920moon__caption__guard10trim__text(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, colon + 1 | 0, chars.len));
            if (key === "title") {
              title = value;
            } else {
              if (key === "playresx" || key === "playresy") {
                const _bind$4 = _M0FP28krisl99920moon__caption__guard18parse__signed__int(value);
                if (_bind$4 === undefined) {
                  if (value.length > 0) {
                    _M0FP28krisl99920moon__caption__guard19ass__numeric__issue(issues, line_no + 1 | 0, key === "playresx" ? "PlayResX" : "PlayResY", value);
                  }
                } else {
                  const _Some = _bind$4;
                  const _parsed = _Some;
                  if (key === "playresx") {
                    play_res_x = _parsed;
                  } else {
                    play_res_y = _parsed;
                  }
                }
              } else {
                const _p = "scripttype";
                if (!(key === _p)) {
                  _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(script_info, line);
                }
              }
            }
          } else {
            _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(script_info, line);
          }
        } else {
          if (section === "styles") {
            if (_M0FP28krisl99920moon__caption__guard16starts__with__ci(line, "Format:")) {
              const _bind$3 = line.length;
              const _bind$4 = _M0MPC16string6String28unsafe__clamp__start__offset(line, 0, _bind$3, 7);
              const _p = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string6String5split(_M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(line, _bind$4, _bind$3)), _M0FP28krisl99920moon__caption__guard20parse__ass__documentN6recordS1468));
              const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGsE(_p.len);
              const _p$3 = _p.len;
              const _p$4 = _p.buf;
              let _tmp$2 = 0;
              while (true) {
                const _p$5 = _tmp$2;
                if (_p$5 < _p$3) {
                  const _p$6 = _p$4[_p$5];
                  const _p$7 = _M0FP28krisl99920moon__caption__guard10trim__text(_M0MPC16string10StringView9to__owned(_p$6));
                  _p$2.buf[_p$5] = _p$7;
                  _tmp$2 = _p$5 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              const parsed_format = _p$2;
              if (_M0FP28krisl99920moon__caption__guard17ass__field__index(parsed_format, "name") < 0) {
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p$5 = "line ";
                _string_builder.val = `${_string_builder.val}${_p$5}`;
                _M0MPB13StringBuilder13write__objectGiE(_string_builder, line_no + 1 | 0);
                const _p$6 = ": styles Format must include Name";
                _string_builder.val = `${_string_builder.val}${_p$6}`;
                _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(issues, _string_builder.val);
                style_format_broken = true;
              } else {
                style_format = parsed_format;
                style_format_broken = false;
              }
            } else {
              if (_M0FP28krisl99920moon__caption__guard16starts__with__ci(line, "Style:")) {
                if (style_format_broken) {
                  _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(other_styles, line);
                } else {
                  const body = _M0FP28krisl99920moon__caption__guard12chars__slice(_M0MPC16string6String9to__array(line), 6, _M0MPC16string6String9to__array(line).len);
                  const _bind$3 = _M0FP28krisl99920moon__caption__guard18split__ass__fields(body, style_format, style_format.len - 1 | 0);
                  if (_bind$3 === undefined) {
                    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                    const _p = "line ";
                    _string_builder.val = `${_string_builder.val}${_p}`;
                    _M0MPB13StringBuilder13write__objectGiE(_string_builder, line_no + 1 | 0);
                    const _p$2 = ": Style has too few fields for the Format";
                    _string_builder.val = `${_string_builder.val}${_p$2}`;
                    _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(issues, _string_builder.val);
                    _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(other_styles, line);
                  } else {
                    const _Some = _bind$3;
                    const _fields = _Some;
                    _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(styles, _M0FP28krisl99920moon__caption__guard22parse__ass__style__row(_fields, style_format, styles_is_ssa, line_no + 1 | 0, issues));
                  }
                }
              } else {
                _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(other_styles, line);
              }
            }
          } else {
            if (section === "events") {
              if (_M0FP28krisl99920moon__caption__guard16starts__with__ci(line, "Format:")) {
                const _bind$3 = line.length;
                const _bind$4 = _M0MPC16string6String28unsafe__clamp__start__offset(line, 0, _bind$3, 7);
                const _p = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string6String5split(_M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(line, _bind$4, _bind$3)), _M0FP28krisl99920moon__caption__guard20parse__ass__documentN6recordS1469));
                const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGsE(_p.len);
                const _p$3 = _p.len;
                const _p$4 = _p.buf;
                let _tmp$2 = 0;
                while (true) {
                  const _p$5 = _tmp$2;
                  if (_p$5 < _p$3) {
                    const _p$6 = _p$4[_p$5];
                    const _p$7 = _M0FP28krisl99920moon__caption__guard10trim__text(_M0MPC16string10StringView9to__owned(_p$6));
                    _p$2.buf[_p$5] = _p$7;
                    _tmp$2 = _p$5 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                event_format = _p$2;
                if (_M0FP28krisl99920moon__caption__guard22ass__field__index__any(event_format, new _M0TPB5ArrayGsE(["start", "starttime"], 2)) < 0 || (_M0FP28krisl99920moon__caption__guard22ass__field__index__any(event_format, new _M0TPB5ArrayGsE(["end", "endtime"], 2)) < 0 || _M0FP28krisl99920moon__caption__guard17ass__field__index(event_format, "text") < 0)) {
                  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  const _p$5 = "line ";
                  _string_builder.val = `${_string_builder.val}${_p$5}`;
                  _M0MPB13StringBuilder13write__objectGiE(_string_builder, line_no + 1 | 0);
                  const _p$6 = ": events Format must include Start, End and Text";
                  _string_builder.val = `${_string_builder.val}${_p$6}`;
                  _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(issues, _string_builder.val);
                }
              } else {
                if (_M0FP28krisl99920moon__caption__guard16starts__with__ci(line, "Dialogue:") || _M0FP28krisl99920moon__caption__guard16starts__with__ci(line, "Comment:")) {
                  const is_comment = _M0FP28krisl99920moon__caption__guard16starts__with__ci(line, "Comment:");
                  const prefix_len = is_comment ? 8 : 9;
                  const body = _M0FP28krisl99920moon__caption__guard12chars__slice(_M0MPC16string6String9to__array(line), prefix_len, _M0MPC16string6String9to__array(line).len);
                  const text_at = _M0FP28krisl99920moon__caption__guard17ass__field__index(event_format, "text");
                  if (text_at < 0) {
                    break _L;
                  }
                  const _bind$3 = _M0FP28krisl99920moon__caption__guard18split__ass__fields(body, event_format, text_at);
                  if (_bind$3 === undefined) {
                    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                    const _p = "line ";
                    _string_builder.val = `${_string_builder.val}${_p}`;
                    _M0MPB13StringBuilder13write__objectGiE(_string_builder, line_no + 1 | 0);
                    const _p$2 = ": event has too few fields for the Format";
                    _string_builder.val = `${_string_builder.val}${_p$2}`;
                    _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(issues, _string_builder.val);
                    _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(other_events, line);
                  } else {
                    const _Some = _bind$3;
                    const _fields = _Some;
                    const _p = event_format;
                    const _p$2 = new _M0TPB5ArrayGsE(["start", "starttime"], 2);
                    const start = _M0FP28krisl99920moon__caption__guard21parse__ass__timestamp(_M0FP28krisl99920moon__caption__guard17ass__first__field(_fields, _p, _p$2)._1);
                    const _p$3 = event_format;
                    const _p$4 = new _M0TPB5ArrayGsE(["end", "endtime"], 2);
                    const end = _M0FP28krisl99920moon__caption__guard21parse__ass__timestamp(_M0FP28krisl99920moon__caption__guard17ass__first__field(_fields, _p$3, _p$4)._1);
                    _L$2: {
                      _L$3: {
                        if (start === undefined) {
                          break _L$3;
                        } else {
                          const _Some$2 = start;
                          const _start_ms = _Some$2;
                          if (end === undefined) {
                            break _L$3;
                          } else {
                            const _Some$3 = end;
                            const _end_ms = _Some$3;
                            const layer = _M0FP28krisl99920moon__caption__guard17ass__layer__value(_fields, event_format, line_no + 1 | 0, issues);
                            const margin_l = _M0FP28krisl99920moon__caption__guard17ass__checked__int(_fields, event_format, new _M0TPB5ArrayGsE(["marginl", "marginleft"], 2), 0, line_no + 1 | 0, issues);
                            const margin_r = _M0FP28krisl99920moon__caption__guard17ass__checked__int(_fields, event_format, new _M0TPB5ArrayGsE(["marginr", "marginright"], 2), 0, line_no + 1 | 0, issues);
                            const margin_v = _M0FP28krisl99920moon__caption__guard14ass__margin__v(_fields, event_format, false, 0, line_no + 1 | 0, issues);
                            if (text_at < 0 || text_at >= _fields.len) {
                              $panic();
                            }
                            const raw_text = _fields.buf[text_at];
                            const _tmp$2 = events.len + 1 | 0;
                            const _p$5 = event_format;
                            const _p$6 = new _M0TPB5ArrayGsE(["style", "stylename"], 2);
                            const _tmp$3 = _M0FP28krisl99920moon__caption__guard17ass__first__field(_fields, _p$5, _p$6)._1;
                            const _p$7 = event_format;
                            const _p$8 = new _M0TPB5ArrayGsE(["name", "actor", "speaker"], 3);
                            const _tmp$4 = _M0FP28krisl99920moon__caption__guard17ass__first__field(_fields, _p$7, _p$8)._1;
                            const _p$9 = event_format;
                            const _p$10 = new _M0TPB5ArrayGsE(["effect"], 1);
                            _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(events, new _M0TP28krisl99920moon__caption__guard8AssEvent(_tmp$2, layer, _start_ms, _end_ms, _tmp$3, _tmp$4, margin_l, margin_r, margin_v, _M0FP28krisl99920moon__caption__guard17ass__first__field(_fields, _p$9, _p$10)._1, raw_text, _M0FP28krisl99920moon__caption__guard16clean__ass__text(raw_text), _M0FP28krisl99920moon__caption__guard21parse__ass__overrides(raw_text), is_comment));
                          }
                        }
                        break _L$2;
                      }
                      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                      const _p$5 = "line ";
                      _string_builder.val = `${_string_builder.val}${_p$5}`;
                      _M0MPB13StringBuilder13write__objectGiE(_string_builder, line_no + 1 | 0);
                      const _p$6 = ": event has invalid Start/End time";
                      _string_builder.val = `${_string_builder.val}${_p$6}`;
                      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(issues, _string_builder.val);
                      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(other_events, line);
                    }
                  }
                } else {
                  _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(other_events, line);
                }
              }
            }
          }
        }
        break _L;
      }
      _tmp = line_no + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (section === "extra" || section === "preamble") {
    const body = _M0FP28krisl99920moon__caption__guard23ass__trim__blank__edges(extra_lines);
    if (section === "extra" || body.len > 0) {
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(extra_sections, new _M0TP28krisl99920moon__caption__guard13AssRawSection(extra_name, body, extra_after_events));
    }
  }
  return new _M0TP28krisl99920moon__caption__guard11AssDocument(title, play_res_x, play_res_y, script_info, styles, other_styles, events, other_events, extra_sections, issues);
}
function _M0FP28krisl99920moon__caption__guard18format__ass__style(style) {
  const _tmp = style.name;
  const _tmp$2 = style.font_name;
  const _tmp$3 = _M0FP28krisl99920moon__caption__guard12format__x100(style.font_size_x100);
  const _tmp$4 = style.primary_colour;
  const _tmp$5 = style.secondary_colour;
  const _tmp$6 = style.outline_colour;
  const _tmp$7 = style.back_colour;
  const _p = style.bold;
  const _tmp$8 = _p ? "-1" : "0";
  const _p$2 = style.italic;
  const _tmp$9 = _p$2 ? "-1" : "0";
  const _p$3 = style.underline;
  const _tmp$10 = _p$3 ? "-1" : "0";
  const _p$4 = style.strike_out;
  return `Style: ${_tmp},${_tmp$2},${_tmp$3},${_tmp$4},${_tmp$5},${_tmp$6},${_tmp$7},${_tmp$8},${_tmp$9},${_tmp$10},${_p$4 ? "-1" : "0"},${_M0FP28krisl99920moon__caption__guard12format__x100(style.scale_x_x100)},${_M0FP28krisl99920moon__caption__guard12format__x100(style.scale_y_x100)},${_M0FP28krisl99920moon__caption__guard12format__x100(style.spacing_x100)},${_M0FP28krisl99920moon__caption__guard12format__x100(style.angle_x100)},${_M0MPC13int3Int18to__string_2einner(style.border_style, 10)},${_M0FP28krisl99920moon__caption__guard12format__x100(style.outline_x100)},${_M0FP28krisl99920moon__caption__guard12format__x100(style.shadow_x100)},${_M0MPC13int3Int18to__string_2einner(style.alignment, 10)},${_M0MPC13int3Int18to__string_2einner(style.margin_l, 10)},${_M0MPC13int3Int18to__string_2einner(style.margin_r, 10)},${_M0MPC13int3Int18to__string_2einner(style.margin_v, 10)},${_M0MPC13int3Int18to__string_2einner(style.encoding, 10)}`;
}
function _M0MP28krisl99920moon__caption__guard14VttCueSettings7default() {
  return new _M0TP28krisl99920moon__caption__guard14VttCueSettings("", undefined, undefined, "", undefined, "", undefined, "", "");
}
function _M0FP28krisl99920moon__caption__guard20parse__percent__x100(s) {
  const text = _M0FP28krisl99920moon__caption__guard10trim__text(s);
  const chars = _M0MPC16string6String9to__array(text);
  let _tmp;
  if (chars.len === 0) {
    _tmp = true;
  } else {
    const _bind = chars.len - 1 | 0;
    if (_bind < 0 || _bind >= chars.len) {
      $panic();
    }
    _tmp = chars.buf[_bind] !== 37;
  }
  if (_tmp) {
    return undefined;
  }
  return _M0FP28krisl99920moon__caption__guard20parse__decimal__x100(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, 0, chars.len - 1 | 0));
}
function _M0FP28krisl99920moon__caption__guard25parse__vtt__cue__settings(s) {
  let vertical = "";
  let line_percent = undefined;
  let line_number = undefined;
  let line_align = "";
  let position_percent = undefined;
  let position_align = "";
  let size_percent = undefined;
  let align = "";
  let region = "";
  const _bind = _M0FP28krisl99920moon__caption__guard17split__whitespace(s);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const token = _bind$3[_];
      _L: {
        const chars = _M0MPC16string6String9to__array(token);
        let colon = -1;
        const _bind$4 = chars.len;
        let _tmp$2 = 0;
        while (true) {
          const i = _tmp$2;
          if (i < _bind$4) {
            if (i < 0 || i >= chars.len) {
              $panic();
            }
            if (chars.buf[i] === 58) {
              colon = i;
              break;
            }
            _tmp$2 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (colon <= 0) {
          break _L;
        }
        const key = _M0FP28krisl99920moon__caption__guard12lower__ascii(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, 0, colon));
        const value = _M0FP28krisl99920moon__caption__guard12chars__slice(chars, colon + 1 | 0, chars.len);
        const _p = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string6String5split(value, _M0FP28krisl99920moon__caption__guard25parse__vtt__cue__settingsN6recordS1558));
        const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGsE(_p.len);
        const _p$3 = _p.len;
        const _p$4 = _p.buf;
        let _tmp$3 = 0;
        while (true) {
          const _p$5 = _tmp$3;
          if (_p$5 < _p$3) {
            const _p$6 = _p$4[_p$5];
            const _p$7 = _M0MPC16string10StringView9to__owned(_p$6);
            _p$2.buf[_p$5] = _p$7;
            _tmp$3 = _p$5 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const parts = _p$2;
        let main;
        if (parts.len > 0) {
          if (0 >= parts.len) {
            $panic();
          }
          main = parts.buf[0];
        } else {
          main = "";
        }
        let suffix;
        if (parts.len > 1) {
          if (1 >= parts.len) {
            $panic();
          }
          suffix = _M0FP28krisl99920moon__caption__guard12lower__ascii(parts.buf[1]);
        } else {
          suffix = "";
        }
        if (key === "align") {
          const v = _M0FP28krisl99920moon__caption__guard12lower__ascii(value);
          if (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["start", "center", "end", "left", "right"], 5), v)) {
            align = v;
          }
        } else {
          if (key === "vertical") {
            const v = _M0FP28krisl99920moon__caption__guard12lower__ascii(value);
            if (v === "rl" || v === "lr") {
              vertical = v;
            }
          } else {
            if (key === "line") {
              const _bind$5 = _M0FP28krisl99920moon__caption__guard20parse__percent__x100(main);
              if (_bind$5 === undefined) {
                const _bind$6 = _M0FP28krisl99920moon__caption__guard18parse__signed__int(main);
                if (_bind$6 === undefined) {
                } else {
                  const _Some = _bind$6;
                  const _n = _Some;
                  line_number = _n;
                  line_percent = undefined;
                }
              } else {
                const _Some = _bind$5;
                const _p$5 = _Some;
                line_percent = _p$5;
                line_number = undefined;
              }
              if (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["start", "center", "end"], 3), suffix)) {
                line_align = suffix;
              }
            } else {
              if (key === "position") {
                const _bind$5 = _M0FP28krisl99920moon__caption__guard20parse__percent__x100(main);
                if (_bind$5 === undefined) {
                } else {
                  const _Some = _bind$5;
                  const _p$5 = _Some;
                  position_percent = _p$5;
                }
                if (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["line-left", "center", "line-right"], 3), suffix)) {
                  position_align = suffix;
                }
              } else {
                if (key === "size") {
                  const _bind$5 = _M0FP28krisl99920moon__caption__guard20parse__percent__x100(value);
                  if (_bind$5 === undefined) {
                  } else {
                    const _Some = _bind$5;
                    const _p$5 = _Some;
                    size_percent = _p$5;
                  }
                } else {
                  if (key === "region") {
                    region = value;
                  }
                }
              }
            }
          }
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP28krisl99920moon__caption__guard14VttCueSettings(vertical, line_percent, line_number, line_align, position_percent, position_align, size_percent, align, region);
}
function _M0FP28krisl99920moon__caption__guard26format__vtt__cue__settings(settings) {
  const parts = new _M0TPB5ArrayGsE([], 0);
  if (settings.vertical.length > 0) {
    _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(parts, `vertical:${settings.vertical}`);
  }
  const line_suffix = settings.line_align.length > 0 ? `,${settings.line_align}` : "";
  const _bind = settings.line_percent_x100;
  if (_bind === undefined) {
    const _bind$2 = settings.line_number;
    if (_bind$2 === undefined) {
    } else {
      const _Some = _bind$2;
      const _n = _Some;
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(parts, `line:${_M0MPC13int3Int18to__string_2einner(_n, 10)}${line_suffix}`);
    }
  } else {
    const _Some = _bind;
    const _p = _Some;
    _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(parts, `line:${_M0FP28krisl99920moon__caption__guard12format__x100(_p)}%${line_suffix}`);
  }
  const _bind$2 = settings.position_percent_x100;
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _p = _Some;
    const suffix = settings.position_align.length > 0 ? `,${settings.position_align}` : "";
    _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(parts, `position:${_M0FP28krisl99920moon__caption__guard12format__x100(_p)}%${suffix}`);
  }
  const _bind$3 = settings.size_percent_x100;
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _p = _Some;
    _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(parts, `size:${_M0FP28krisl99920moon__caption__guard12format__x100(_p)}%`);
  }
  if (settings.align.length > 0) {
    _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(parts, `align:${settings.align}`);
  }
  if (settings.region.length > 0) {
    _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(parts, `region:${settings.region}`);
  }
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind$4 = parts.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$4) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 32);
      }
      if (i < 0 || i >= parts.len) {
        $panic();
      }
      const _p = parts.buf[i];
      out.val = `${out.val}${_p}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard15is__tag__letter(c) {
  return c >= 97 && c <= 122 || c >= 65 && c <= 90;
}
function _M0FP28krisl99920moon__caption__guard20scan__timestamp__tag(chars, i) {
  const n = chars.len;
  let j = i + 1 | 0;
  let groups = 0;
  while (true) {
    const start = j;
    while (true) {
      let _tmp;
      if (j < n) {
        const _bind = j;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        _tmp = _M0MPC14char4Char16is__ascii__digit(chars.buf[_bind]);
      } else {
        _tmp = false;
      }
      if (_tmp) {
        j = j + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const width = j - start | 0;
    if (width === 0 || groups > 0 && width !== 2) {
      return -1;
    }
    groups = groups + 1 | 0;
    let _tmp;
    if (j < n) {
      let _tmp$2;
      const _bind = j;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] === 58) {
        _tmp$2 = groups < 3;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      j = j + 1 | 0;
      continue;
    }
    break;
  }
  let _tmp;
  if (groups < 2) {
    _tmp = true;
  } else {
    let _tmp$2;
    if (j >= n) {
      _tmp$2 = true;
    } else {
      const _bind = j;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp$2 = chars.buf[_bind] !== 46;
    }
    _tmp = _tmp$2;
  }
  if (_tmp) {
    return -1;
  }
  j = j + 1 | 0;
  const frac_start = j;
  while (true) {
    let _tmp$2;
    if (j < n) {
      const _bind = j;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp$2 = _M0MPC14char4Char16is__ascii__digit(chars.buf[_bind]);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      j = j + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2;
  if ((j - frac_start | 0) !== 3) {
    _tmp$2 = true;
  } else {
    let _tmp$3;
    if (j >= n) {
      _tmp$3 = true;
    } else {
      const _bind = j;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp$3 = chars.buf[_bind] !== 62;
    }
    _tmp$2 = _tmp$3;
  }
  if (_tmp$2) {
    return -1;
  }
  return j + 1 | 0;
}
function _M0FP28krisl99920moon__caption__guard9scan__tag(chars, i) {
  const n = chars.len;
  if ((i + 1 | 0) >= n) {
    return -1;
  }
  const _bind = i + 1 | 0;
  if (_bind < 0 || _bind >= chars.len) {
    $panic();
  }
  if (_M0MPC14char4Char16is__ascii__digit(chars.buf[_bind])) {
    return _M0FP28krisl99920moon__caption__guard20scan__timestamp__tag(chars, i);
  }
  let j = i + 1 | 0;
  let closing = false;
  const _bind$2 = j;
  if (_bind$2 < 0 || _bind$2 >= chars.len) {
    $panic();
  }
  if (chars.buf[_bind$2] === 47) {
    closing = true;
    j = j + 1 | 0;
  }
  let _tmp;
  if (j >= n) {
    _tmp = true;
  } else {
    const _bind$3 = j;
    if (_bind$3 < 0 || _bind$3 >= chars.len) {
      $panic();
    }
    _tmp = !_M0FP28krisl99920moon__caption__guard15is__tag__letter(chars.buf[_bind$3]);
  }
  if (_tmp) {
    return -1;
  }
  const name_start = j;
  while (true) {
    let _tmp$2;
    if (j < n) {
      let _tmp$3;
      const _bind$3 = j;
      if (_bind$3 < 0 || _bind$3 >= chars.len) {
        $panic();
      }
      if (_M0FP28krisl99920moon__caption__guard15is__tag__letter(chars.buf[_bind$3])) {
        _tmp$3 = true;
      } else {
        let _tmp$4;
        const _bind$4 = j;
        if (_bind$4 < 0 || _bind$4 >= chars.len) {
          $panic();
        }
        if (_M0MPC14char4Char16is__ascii__digit(chars.buf[_bind$4])) {
          _tmp$4 = true;
        } else {
          const _bind$5 = j;
          if (_bind$5 < 0 || _bind$5 >= chars.len) {
            $panic();
          }
          _tmp$4 = chars.buf[_bind$5] === 45;
        }
        _tmp$3 = _tmp$4;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      j = j + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const name_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind$3 = j;
  let _tmp$2 = name_start;
  while (true) {
    const k = _tmp$2;
    if (k < _bind$3) {
      if (k < 0 || k >= chars.len) {
        $panic();
      }
      const c = chars.buf[k];
      _M0IPB13StringBuilderPB6Logger11write__char(name_builder, c >= 65 && c <= 90 ? c + 32 | 0 : c);
      _tmp$2 = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const name = name_builder.val;
  if (j >= n) {
    return -1;
  }
  if (closing) {
    let _tmp$3;
    const _bind$4 = j;
    if (_bind$4 < 0 || _bind$4 >= chars.len) {
      $panic();
    }
    if (chars.buf[_bind$4] === 62) {
      _tmp$3 = j + 1 | 0;
    } else {
      _tmp$3 = -1;
    }
    return _tmp$3;
  }
  const _bind$4 = j;
  if (_bind$4 < 0 || _bind$4 >= chars.len) {
    $panic();
  }
  if (chars.buf[_bind$4] === 62) {
    return j + 1 | 0;
  }
  const _bind$5 = j;
  if (_bind$5 < 0 || _bind$5 >= chars.len) {
    $panic();
  }
  if (chars.buf[_bind$5] === 47) {
    let _tmp$3;
    let _tmp$4;
    if ((j + 1 | 0) < n) {
      const _bind$6 = j + 1 | 0;
      if (_bind$6 < 0 || _bind$6 >= chars.len) {
        $panic();
      }
      _tmp$4 = chars.buf[_bind$6] === 62;
    } else {
      _tmp$4 = false;
    }
    if (_tmp$4) {
      _tmp$3 = j + 2 | 0;
    } else {
      _tmp$3 = -1;
    }
    return _tmp$3;
  }
  while (true) {
    let _tmp$3;
    if (j < n) {
      const _bind$6 = j;
      if (_bind$6 < 0 || _bind$6 >= chars.len) {
        $panic();
      }
      _tmp$3 = chars.buf[_bind$6] === 46;
    } else {
      _tmp$3 = false;
    }
    if (_tmp$3) {
      j = j + 1 | 0;
      const class_start = j;
      while (true) {
        let _tmp$4;
        if (j < n) {
          let _tmp$5;
          const _bind$6 = j;
          if (_bind$6 < 0 || _bind$6 >= chars.len) {
            $panic();
          }
          if (_M0FP28krisl99920moon__caption__guard15is__tag__letter(chars.buf[_bind$6])) {
            _tmp$5 = true;
          } else {
            let _tmp$6;
            const _bind$7 = j;
            if (_bind$7 < 0 || _bind$7 >= chars.len) {
              $panic();
            }
            if (_M0MPC14char4Char16is__ascii__digit(chars.buf[_bind$7])) {
              _tmp$6 = true;
            } else {
              let _tmp$7;
              const _bind$8 = j;
              if (_bind$8 < 0 || _bind$8 >= chars.len) {
                $panic();
              }
              if (chars.buf[_bind$8] === 45) {
                _tmp$7 = true;
              } else {
                let _tmp$8;
                const _bind$9 = j;
                if (_bind$9 < 0 || _bind$9 >= chars.len) {
                  $panic();
                }
                if (chars.buf[_bind$9] === 95) {
                  _tmp$8 = true;
                } else {
                  const _bind$10 = j;
                  if (_bind$10 < 0 || _bind$10 >= chars.len) {
                    $panic();
                  }
                  _tmp$8 = chars.buf[_bind$10] > 127;
                }
                _tmp$7 = _tmp$8;
              }
              _tmp$6 = _tmp$7;
            }
            _tmp$5 = _tmp$6;
          }
          _tmp$4 = _tmp$5;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          j = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (j === class_start) {
        return -1;
      }
      continue;
    } else {
      break;
    }
  }
  if (j >= n) {
    return -1;
  }
  const _bind$6 = j;
  if (_bind$6 < 0 || _bind$6 >= chars.len) {
    $panic();
  }
  if (chars.buf[_bind$6] === 62) {
    return j + 1 | 0;
  }
  const _bind$7 = j;
  if (_bind$7 < 0 || _bind$7 >= chars.len) {
    $panic();
  }
  if (chars.buf[_bind$7] === 47) {
    let _tmp$3;
    let _tmp$4;
    if ((j + 1 | 0) < n) {
      const _bind$8 = j + 1 | 0;
      if (_bind$8 < 0 || _bind$8 >= chars.len) {
        $panic();
      }
      _tmp$4 = chars.buf[_bind$8] === 62;
    } else {
      _tmp$4 = false;
    }
    if (_tmp$4) {
      _tmp$3 = j + 2 | 0;
    } else {
      _tmp$3 = -1;
    }
    return _tmp$3;
  }
  let _tmp$3;
  const _bind$8 = j;
  if (_bind$8 < 0 || _bind$8 >= chars.len) {
    $panic();
  }
  if (chars.buf[_bind$8] !== 32) {
    const _bind$9 = j;
    if (_bind$9 < 0 || _bind$9 >= chars.len) {
      $panic();
    }
    _tmp$3 = chars.buf[_bind$9] !== 9;
  } else {
    _tmp$3 = false;
  }
  if (_tmp$3) {
    return -1;
  }
  while (true) {
    let _tmp$4;
    if (j < n) {
      let _tmp$5;
      const _bind$9 = j;
      if (_bind$9 < 0 || _bind$9 >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind$9] === 32) {
        _tmp$5 = true;
      } else {
        const _bind$10 = j;
        if (_bind$10 < 0 || _bind$10 >= chars.len) {
          $panic();
        }
        _tmp$5 = chars.buf[_bind$10] === 9;
      }
      _tmp$4 = _tmp$5;
    } else {
      _tmp$4 = false;
    }
    if (_tmp$4) {
      j = j + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (j >= n) {
    return -1;
  }
  if (name === "v") {
    const start = j;
    while (true) {
      let _tmp$4;
      if (j < n) {
        let _tmp$5;
        const _bind$9 = j;
        if (_bind$9 < 0 || _bind$9 >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind$9] !== 62) {
          let _tmp$6;
          const _bind$10 = j;
          if (_bind$10 < 0 || _bind$10 >= chars.len) {
            $panic();
          }
          if (chars.buf[_bind$10] !== 60) {
            const _bind$11 = j;
            if (_bind$11 < 0 || _bind$11 >= chars.len) {
              $panic();
            }
            _tmp$6 = chars.buf[_bind$11] !== 10;
          } else {
            _tmp$6 = false;
          }
          _tmp$5 = _tmp$6;
        } else {
          _tmp$5 = false;
        }
        _tmp$4 = _tmp$5;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        j = j + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _tmp$4;
    if (j >= n) {
      _tmp$4 = true;
    } else {
      let _tmp$5;
      const _bind$9 = j;
      if (_bind$9 < 0 || _bind$9 >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind$9] !== 62) {
        _tmp$5 = true;
      } else {
        _tmp$5 = j === start;
      }
      _tmp$4 = _tmp$5;
    }
    if (_tmp$4) {
      return -1;
    }
    return j + 1 | 0;
  }
  if (name === "lang") {
    const start = j;
    while (true) {
      let _tmp$4;
      if (j < n) {
        let _tmp$5;
        const _bind$9 = j;
        if (_bind$9 < 0 || _bind$9 >= chars.len) {
          $panic();
        }
        if (_M0FP28krisl99920moon__caption__guard15is__tag__letter(chars.buf[_bind$9])) {
          _tmp$5 = true;
        } else {
          let _tmp$6;
          const _bind$10 = j;
          if (_bind$10 < 0 || _bind$10 >= chars.len) {
            $panic();
          }
          if (_M0MPC14char4Char16is__ascii__digit(chars.buf[_bind$10])) {
            _tmp$6 = true;
          } else {
            const _bind$11 = j;
            if (_bind$11 < 0 || _bind$11 >= chars.len) {
              $panic();
            }
            _tmp$6 = chars.buf[_bind$11] === 45;
          }
          _tmp$5 = _tmp$6;
        }
        _tmp$4 = _tmp$5;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        j = j + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (j === start) {
      return -1;
    }
    while (true) {
      let _tmp$4;
      if (j < n) {
        let _tmp$5;
        const _bind$9 = j;
        if (_bind$9 < 0 || _bind$9 >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind$9] === 32) {
          _tmp$5 = true;
        } else {
          const _bind$10 = j;
          if (_bind$10 < 0 || _bind$10 >= chars.len) {
            $panic();
          }
          _tmp$5 = chars.buf[_bind$10] === 9;
        }
        _tmp$4 = _tmp$5;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        j = j + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _tmp$4;
    let _tmp$5;
    if (j < n) {
      const _bind$9 = j;
      if (_bind$9 < 0 || _bind$9 >= chars.len) {
        $panic();
      }
      _tmp$5 = chars.buf[_bind$9] === 62;
    } else {
      _tmp$5 = false;
    }
    if (_tmp$5) {
      _tmp$4 = j + 1 | 0;
    } else {
      _tmp$4 = -1;
    }
    return _tmp$4;
  }
  let attributes = 0;
  while (true) {
    let _tmp$4;
    if (j < n) {
      const _bind$9 = j;
      if (_bind$9 < 0 || _bind$9 >= chars.len) {
        $panic();
      }
      _tmp$4 = chars.buf[_bind$9] === 62;
    } else {
      _tmp$4 = false;
    }
    if (_tmp$4) {
      return attributes > 0 ? j + 1 | 0 : -1;
    }
    let _tmp$5;
    if (j >= n) {
      _tmp$5 = true;
    } else {
      const _bind$9 = j;
      if (_bind$9 < 0 || _bind$9 >= chars.len) {
        $panic();
      }
      _tmp$5 = !_M0FP28krisl99920moon__caption__guard15is__tag__letter(chars.buf[_bind$9]);
    }
    if (_tmp$5) {
      return -1;
    }
    while (true) {
      let _tmp$6;
      if (j < n) {
        let _tmp$7;
        const _bind$9 = j;
        if (_bind$9 < 0 || _bind$9 >= chars.len) {
          $panic();
        }
        if (_M0FP28krisl99920moon__caption__guard15is__tag__letter(chars.buf[_bind$9])) {
          _tmp$7 = true;
        } else {
          let _tmp$8;
          const _bind$10 = j;
          if (_bind$10 < 0 || _bind$10 >= chars.len) {
            $panic();
          }
          if (_M0MPC14char4Char16is__ascii__digit(chars.buf[_bind$10])) {
            _tmp$8 = true;
          } else {
            let _tmp$9;
            const _bind$11 = j;
            if (_bind$11 < 0 || _bind$11 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$11] === 45) {
              _tmp$9 = true;
            } else {
              let _tmp$10;
              const _bind$12 = j;
              if (_bind$12 < 0 || _bind$12 >= chars.len) {
                $panic();
              }
              if (chars.buf[_bind$12] === 95) {
                _tmp$10 = true;
              } else {
                const _bind$13 = j;
                if (_bind$13 < 0 || _bind$13 >= chars.len) {
                  $panic();
                }
                _tmp$10 = chars.buf[_bind$13] === 58;
              }
              _tmp$9 = _tmp$10;
            }
            _tmp$8 = _tmp$9;
          }
          _tmp$7 = _tmp$8;
        }
        _tmp$6 = _tmp$7;
      } else {
        _tmp$6 = false;
      }
      if (_tmp$6) {
        j = j + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    while (true) {
      let _tmp$6;
      if (j < n) {
        let _tmp$7;
        const _bind$9 = j;
        if (_bind$9 < 0 || _bind$9 >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind$9] === 32) {
          _tmp$7 = true;
        } else {
          const _bind$10 = j;
          if (_bind$10 < 0 || _bind$10 >= chars.len) {
            $panic();
          }
          _tmp$7 = chars.buf[_bind$10] === 9;
        }
        _tmp$6 = _tmp$7;
      } else {
        _tmp$6 = false;
      }
      if (_tmp$6) {
        j = j + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _tmp$6;
    if (j >= n) {
      _tmp$6 = true;
    } else {
      const _bind$9 = j;
      if (_bind$9 < 0 || _bind$9 >= chars.len) {
        $panic();
      }
      _tmp$6 = chars.buf[_bind$9] !== 61;
    }
    if (_tmp$6) {
      return -1;
    }
    j = j + 1 | 0;
    while (true) {
      let _tmp$7;
      if (j < n) {
        let _tmp$8;
        const _bind$9 = j;
        if (_bind$9 < 0 || _bind$9 >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind$9] === 32) {
          _tmp$8 = true;
        } else {
          const _bind$10 = j;
          if (_bind$10 < 0 || _bind$10 >= chars.len) {
            $panic();
          }
          _tmp$8 = chars.buf[_bind$10] === 9;
        }
        _tmp$7 = _tmp$8;
      } else {
        _tmp$7 = false;
      }
      if (_tmp$7) {
        j = j + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (j >= n) {
      return -1;
    }
    let _tmp$7;
    const _bind$9 = j;
    if (_bind$9 < 0 || _bind$9 >= chars.len) {
      $panic();
    }
    if (chars.buf[_bind$9] === 34) {
      _tmp$7 = true;
    } else {
      const _bind$10 = j;
      if (_bind$10 < 0 || _bind$10 >= chars.len) {
        $panic();
      }
      _tmp$7 = chars.buf[_bind$10] === 39;
    }
    if (_tmp$7) {
      const _bind$10 = j;
      if (_bind$10 < 0 || _bind$10 >= chars.len) {
        $panic();
      }
      const quote = chars.buf[_bind$10];
      j = j + 1 | 0;
      while (true) {
        let _tmp$8;
        if (j < n) {
          let _tmp$9;
          const _bind$11 = j;
          if (_bind$11 < 0 || _bind$11 >= chars.len) {
            $panic();
          }
          if (chars.buf[_bind$11] !== quote) {
            let _tmp$10;
            const _bind$12 = j;
            if (_bind$12 < 0 || _bind$12 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$12] !== 60) {
              const _bind$13 = j;
              if (_bind$13 < 0 || _bind$13 >= chars.len) {
                $panic();
              }
              _tmp$10 = chars.buf[_bind$13] !== 10;
            } else {
              _tmp$10 = false;
            }
            _tmp$9 = _tmp$10;
          } else {
            _tmp$9 = false;
          }
          _tmp$8 = _tmp$9;
        } else {
          _tmp$8 = false;
        }
        if (_tmp$8) {
          j = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$8;
      if (j >= n) {
        _tmp$8 = true;
      } else {
        const _bind$11 = j;
        if (_bind$11 < 0 || _bind$11 >= chars.len) {
          $panic();
        }
        _tmp$8 = chars.buf[_bind$11] !== quote;
      }
      if (_tmp$8) {
        return -1;
      }
      j = j + 1 | 0;
    } else {
      const value_start = j;
      while (true) {
        let _tmp$8;
        if (j < n) {
          let _tmp$9;
          const _bind$10 = j;
          if (_bind$10 < 0 || _bind$10 >= chars.len) {
            $panic();
          }
          if (chars.buf[_bind$10] !== 32) {
            let _tmp$10;
            const _bind$11 = j;
            if (_bind$11 < 0 || _bind$11 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$11] !== 9) {
              let _tmp$11;
              const _bind$12 = j;
              if (_bind$12 < 0 || _bind$12 >= chars.len) {
                $panic();
              }
              if (chars.buf[_bind$12] !== 62) {
                let _tmp$12;
                const _bind$13 = j;
                if (_bind$13 < 0 || _bind$13 >= chars.len) {
                  $panic();
                }
                if (chars.buf[_bind$13] !== 60) {
                  let _tmp$13;
                  const _bind$14 = j;
                  if (_bind$14 < 0 || _bind$14 >= chars.len) {
                    $panic();
                  }
                  if (chars.buf[_bind$14] !== 10) {
                    let _tmp$14;
                    const _bind$15 = j;
                    if (_bind$15 < 0 || _bind$15 >= chars.len) {
                      $panic();
                    }
                    if (chars.buf[_bind$15] !== 34) {
                      const _bind$16 = j;
                      if (_bind$16 < 0 || _bind$16 >= chars.len) {
                        $panic();
                      }
                      _tmp$14 = chars.buf[_bind$16] !== 39;
                    } else {
                      _tmp$14 = false;
                    }
                    _tmp$13 = _tmp$14;
                  } else {
                    _tmp$13 = false;
                  }
                  _tmp$12 = _tmp$13;
                } else {
                  _tmp$12 = false;
                }
                _tmp$11 = _tmp$12;
              } else {
                _tmp$11 = false;
              }
              _tmp$10 = _tmp$11;
            } else {
              _tmp$10 = false;
            }
            _tmp$9 = _tmp$10;
          } else {
            _tmp$9 = false;
          }
          _tmp$8 = _tmp$9;
        } else {
          _tmp$8 = false;
        }
        if (_tmp$8) {
          j = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (j === value_start) {
        return -1;
      }
    }
    attributes = attributes + 1 | 0;
    let _tmp$8;
    if (j < n) {
      let _tmp$9;
      const _bind$10 = j;
      if (_bind$10 < 0 || _bind$10 >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind$10] !== 62) {
        let _tmp$10;
        const _bind$11 = j;
        if (_bind$11 < 0 || _bind$11 >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind$11] !== 32) {
          let _tmp$11;
          const _bind$12 = j;
          if (_bind$12 < 0 || _bind$12 >= chars.len) {
            $panic();
          }
          if (chars.buf[_bind$12] !== 9) {
            const _bind$13 = j;
            if (_bind$13 < 0 || _bind$13 >= chars.len) {
              $panic();
            }
            _tmp$11 = chars.buf[_bind$13] !== 47;
          } else {
            _tmp$11 = false;
          }
          _tmp$10 = _tmp$11;
        } else {
          _tmp$10 = false;
        }
        _tmp$9 = _tmp$10;
      } else {
        _tmp$9 = false;
      }
      _tmp$8 = _tmp$9;
    } else {
      _tmp$8 = false;
    }
    if (_tmp$8) {
      return -1;
    }
    while (true) {
      let _tmp$9;
      if (j < n) {
        let _tmp$10;
        const _bind$10 = j;
        if (_bind$10 < 0 || _bind$10 >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind$10] === 32) {
          _tmp$10 = true;
        } else {
          const _bind$11 = j;
          if (_bind$11 < 0 || _bind$11 >= chars.len) {
            $panic();
          }
          _tmp$10 = chars.buf[_bind$11] === 9;
        }
        _tmp$9 = _tmp$10;
      } else {
        _tmp$9 = false;
      }
      if (_tmp$9) {
        j = j + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _tmp$9;
    if ((j + 1 | 0) < n) {
      let _tmp$10;
      const _bind$10 = j;
      if (_bind$10 < 0 || _bind$10 >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind$10] === 47) {
        const _bind$11 = j + 1 | 0;
        if (_bind$11 < 0 || _bind$11 >= chars.len) {
          $panic();
        }
        _tmp$10 = chars.buf[_bind$11] === 62;
      } else {
        _tmp$10 = false;
      }
      _tmp$9 = _tmp$10;
    } else {
      _tmp$9 = false;
    }
    if (_tmp$9) {
      return attributes > 0 ? j + 2 | 0 : -1;
    }
    continue;
  }
}
function _M0FP28krisl99920moon__caption__guard13visible__text(text) {
  const chars = _M0MPC16string6String9to__array(text);
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = 0;
  let ass_never_closes = false;
  while (true) {
    if (i < chars.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const c = chars.buf[_bind];
      if (c === 60) {
        const end = _M0FP28krisl99920moon__caption__guard9scan__tag(chars, i);
        if (end > i) {
          i = end;
          continue;
        }
        _M0IPB13StringBuilderPB6Logger11write__char(out, c);
        i = i + 1 | 0;
      } else {
        let _tmp;
        if (c === 123) {
          let _tmp$2;
          if ((i + 1 | 0) < chars.len) {
            let _tmp$3;
            const _bind$2 = i + 1 | 0;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$2] === 92) {
              _tmp$3 = !ass_never_closes;
            } else {
              _tmp$3 = false;
            }
            _tmp$2 = _tmp$3;
          } else {
            _tmp$2 = false;
          }
          _tmp = _tmp$2;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          let j = i + 2 | 0;
          while (true) {
            let _tmp$2;
            if (j < chars.len) {
              let _tmp$3;
              const _bind$2 = j;
              if (_bind$2 < 0 || _bind$2 >= chars.len) {
                $panic();
              }
              if (chars.buf[_bind$2] !== 125) {
                let _tmp$4;
                const _bind$3 = j;
                if (_bind$3 < 0 || _bind$3 >= chars.len) {
                  $panic();
                }
                if (chars.buf[_bind$3] !== 10) {
                  const _bind$4 = j;
                  if (_bind$4 < 0 || _bind$4 >= chars.len) {
                    $panic();
                  }
                  _tmp$4 = chars.buf[_bind$4] !== 123;
                } else {
                  _tmp$4 = false;
                }
                _tmp$3 = _tmp$4;
              } else {
                _tmp$3 = false;
              }
              _tmp$2 = _tmp$3;
            } else {
              _tmp$2 = false;
            }
            if (_tmp$2) {
              j = j + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          let _tmp$2;
          if (j < chars.len) {
            const _bind$2 = j;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            _tmp$2 = chars.buf[_bind$2] === 125;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            i = j + 1 | 0;
            continue;
          }
          if (j >= chars.len) {
            ass_never_closes = true;
          }
          _M0IPB13StringBuilderPB6Logger11write__char(out, c);
          i = i + 1 | 0;
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(out, c);
          i = i + 1 | 0;
        }
      }
      continue;
    } else {
      break;
    }
  }
  return _M0FP28krisl99920moon__caption__guard22decode__html__entities(out.val);
}
function _M0FP28krisl99920moon__caption__guard20extract__vtt__voices(text) {
  const chars = _M0MPC16string6String9to__array(text);
  const out = new _M0TPB5ArrayGRP28krisl99920moon__caption__guard12VttVoiceSpanE([], 0);
  let i = 0;
  while (true) {
    if ((i + 2 | 0) < chars.len) {
      let is_voice_open;
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] === 60) {
        let _tmp;
        const _bind$2 = i + 1 | 0;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind$2] === 118) {
          let _tmp$2;
          const _bind$3 = i + 2 | 0;
          if (_bind$3 < 0 || _bind$3 >= chars.len) {
            $panic();
          }
          if (chars.buf[_bind$3] === 32) {
            _tmp$2 = true;
          } else {
            let _tmp$3;
            const _bind$4 = i + 2 | 0;
            if (_bind$4 < 0 || _bind$4 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$4] === 9) {
              _tmp$3 = true;
            } else {
              let _tmp$4;
              const _bind$5 = i + 2 | 0;
              if (_bind$5 < 0 || _bind$5 >= chars.len) {
                $panic();
              }
              if (chars.buf[_bind$5] === 46) {
                _tmp$4 = true;
              } else {
                const _bind$6 = i + 2 | 0;
                if (_bind$6 < 0 || _bind$6 >= chars.len) {
                  $panic();
                }
                _tmp$4 = chars.buf[_bind$6] === 62;
              }
              _tmp$3 = _tmp$4;
            }
            _tmp$2 = _tmp$3;
          }
          _tmp = _tmp$2;
        } else {
          _tmp = false;
        }
        is_voice_open = _tmp;
      } else {
        is_voice_open = false;
      }
      if (!is_voice_open) {
        i = i + 1 | 0;
        continue;
      }
      let tag_end = i + 2 | 0;
      while (true) {
        let _tmp;
        if (tag_end < chars.len) {
          const _bind$2 = tag_end;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp = chars.buf[_bind$2] !== 62;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          tag_end = tag_end + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (tag_end >= chars.len) {
        break;
      }
      const tag = _M0FP28krisl99920moon__caption__guard10trim__text(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, i + 1 | 0, tag_end));
      const tag_chars = _M0MPC16string6String9to__array(tag);
      let split_at = tag_chars.len;
      const _bind$2 = tag_chars.len;
      let _tmp = 0;
      while (true) {
        const k = _tmp;
        if (k < _bind$2) {
          if (k < 0 || k >= tag_chars.len) {
            $panic();
          }
          if (_M0FP28krisl99920moon__caption__guard9is__space(tag_chars.buf[k])) {
            split_at = k;
            break;
          }
          _tmp = k + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const head = _M0FP28krisl99920moon__caption__guard12chars__slice(tag_chars, 0, split_at);
      const voice = _M0FP28krisl99920moon__caption__guard10trim__text(_M0FP28krisl99920moon__caption__guard12chars__slice(tag_chars, split_at, tag_chars.len));
      const classes = new _M0TPB5ArrayGsE([], 0);
      const _p = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string6String5split(head, _M0FP28krisl99920moon__caption__guard20extract__vtt__voicesN6recordS1752));
      const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGsE(_p.len);
      const _p$3 = _p.len;
      const _p$4 = _p.buf;
      let _tmp$2 = 0;
      while (true) {
        const _p$5 = _tmp$2;
        if (_p$5 < _p$3) {
          const _p$6 = _p$4[_p$5];
          const _p$7 = _M0MPC16string10StringView9to__owned(_p$6);
          _p$2.buf[_p$5] = _p$7;
          _tmp$2 = _p$5 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$3 = _p$2;
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$4) {
          const part = _bind$5[_];
          let _tmp$4;
          if (part.length > 0) {
            const _p$5 = "v";
            _tmp$4 = !(part === _p$5);
          } else {
            _tmp$4 = false;
          }
          if (_tmp$4) {
            _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(classes, part);
          }
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const body_start = tag_end + 1 | 0;
      let body_end = chars.len;
      let next = chars.len;
      let j = body_start;
      while (true) {
        if ((j + 3 | 0) < chars.len) {
          let _tmp$4;
          const _bind$6 = j;
          if (_bind$6 < 0 || _bind$6 >= chars.len) {
            $panic();
          }
          if (chars.buf[_bind$6] === 60) {
            let _tmp$5;
            const _bind$7 = j + 1 | 0;
            if (_bind$7 < 0 || _bind$7 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$7] === 47) {
              let _tmp$6;
              const _bind$8 = j + 2 | 0;
              if (_bind$8 < 0 || _bind$8 >= chars.len) {
                $panic();
              }
              if (chars.buf[_bind$8] === 118) {
                const _bind$9 = j + 3 | 0;
                if (_bind$9 < 0 || _bind$9 >= chars.len) {
                  $panic();
                }
                _tmp$6 = chars.buf[_bind$9] === 62;
              } else {
                _tmp$6 = false;
              }
              _tmp$5 = _tmp$6;
            } else {
              _tmp$5 = false;
            }
            _tmp$4 = _tmp$5;
          } else {
            _tmp$4 = false;
          }
          if (_tmp$4) {
            body_end = j;
            next = j + 4 | 0;
            break;
          }
          j = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const spoken = _M0FP28krisl99920moon__caption__guard22decode__html__entities(_M0FP28krisl99920moon__caption__guard13visible__text(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, body_start, body_end)));
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, new _M0TP28krisl99920moon__caption__guard12VttVoiceSpan(voice, classes, _M0FP28krisl99920moon__caption__guard10trim__text(spoken)));
      i = next;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP28krisl99920moon__caption__guard24extract__vtt__timestamps(text) {
  const chars = _M0MPC16string6String9to__array(text);
  const out = new _M0TPB5ArrayGiE([], 0);
  let i = 0;
  while (true) {
    if (i < chars.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] !== 60) {
        i = i + 1 | 0;
        continue;
      }
      let j = i + 1 | 0;
      while (true) {
        let _tmp;
        if (j < chars.len) {
          let _tmp$2;
          const _bind$2 = j;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          if (chars.buf[_bind$2] !== 62) {
            const _bind$3 = j;
            if (_bind$3 < 0 || _bind$3 >= chars.len) {
              $panic();
            }
            _tmp$2 = chars.buf[_bind$3] !== 60;
          } else {
            _tmp$2 = false;
          }
          _tmp = _tmp$2;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          j = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp;
      if (j < chars.len) {
        let _tmp$2;
        const _bind$2 = j;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind$2] === 62) {
          _tmp$2 = j > (i + 1 | 0);
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        const _bind$2 = _M0FP28krisl99920moon__caption__guard16parse__timestamp(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, i + 1 | 0, j));
        if (_bind$2 === undefined) {
        } else {
          const _Some = _bind$2;
          const _ms = _Some;
          _M0MPC15array5Array4pushGiE(out, _ms);
        }
        i = j + 1 | 0;
      } else {
        i = i + 1 | 0;
      }
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP28krisl99920moon__caption__guard18parse__vtt__region(body) {
  let id = "";
  let width = undefined;
  let lines = undefined;
  let region_anchor = undefined;
  let viewport_anchor = undefined;
  let scroll = "";
  const _bind = _M0FP28krisl99920moon__caption__guard12split__lines(body);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const line = _bind$3[_];
      const _bind$4 = _M0FP28krisl99920moon__caption__guard17split__whitespace(line);
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$5) {
          const token = _bind$6[_$2];
          _L: {
            const chars = _M0MPC16string6String9to__array(token);
            let colon = -1;
            const _bind$7 = chars.len;
            let _tmp$3 = 0;
            while (true) {
              const i = _tmp$3;
              if (i < _bind$7) {
                if (i < 0 || i >= chars.len) {
                  $panic();
                }
                if (chars.buf[i] === 58) {
                  colon = i;
                  break;
                }
                _tmp$3 = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            if (colon <= 0) {
              break _L;
            }
            const key = _M0FP28krisl99920moon__caption__guard12lower__ascii(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, 0, colon));
            const value = _M0FP28krisl99920moon__caption__guard12chars__slice(chars, colon + 1 | 0, chars.len);
            if (key === "id") {
              id = value;
            } else {
              if (key === "width") {
                width = _M0FP28krisl99920moon__caption__guard20parse__percent__x100(value);
              } else {
                if (key === "lines") {
                  lines = _M0FP28krisl99920moon__caption__guard18parse__signed__int(value);
                } else {
                  if (key === "scroll") {
                    if (_M0FP28krisl99920moon__caption__guard12lower__ascii(value) === "up") {
                      scroll = "up";
                    }
                  } else {
                    if (key === "regionanchor" || key === "viewportanchor") {
                      const _p = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string6String5split(value, _M0FP28krisl99920moon__caption__guard18parse__vtt__regionN6recordS1807));
                      const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGsE(_p.len);
                      const _p$3 = _p.len;
                      const _p$4 = _p.buf;
                      let _tmp$4 = 0;
                      while (true) {
                        const _p$5 = _tmp$4;
                        if (_p$5 < _p$3) {
                          const _p$6 = _p$4[_p$5];
                          const _p$7 = _M0MPC16string10StringView9to__owned(_p$6);
                          _p$2.buf[_p$5] = _p$7;
                          _tmp$4 = _p$5 + 1 | 0;
                          continue;
                        } else {
                          break;
                        }
                      }
                      const parts = _p$2;
                      if (parts.len === 2) {
                        if (0 >= parts.len) {
                          $panic();
                        }
                        const _bind$8 = _M0FP28krisl99920moon__caption__guard20parse__percent__x100(parts.buf[0]);
                        if (1 >= parts.len) {
                          $panic();
                        }
                        const _bind$9 = _M0FP28krisl99920moon__caption__guard20parse__percent__x100(parts.buf[1]);
                        if (_bind$8 === undefined) {
                        } else {
                          const _Some = _bind$8;
                          const _x = _Some;
                          if (_bind$9 === undefined) {
                          } else {
                            const _Some$2 = _bind$9;
                            const _y = _Some$2;
                            if (key === "regionanchor") {
                              region_anchor = { _0: _x, _1: _y };
                            } else {
                              viewport_anchor = { _0: _x, _1: _y };
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
            break _L;
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP28krisl99920moon__caption__guard9VttRegion(id, width, lines, region_anchor, viewport_anchor, scroll, body);
}
function _M0FP28krisl99920moon__caption__guard20is__vtt__note__start(line) {
  return line === "NOTE" ? true : _M0MPC16string6String11has__prefix(line, _M0FP28krisl99920moon__caption__guard20is__vtt__note__startN6recordS1842) || _M0MPC16string6String11has__prefix(line, _M0FP28krisl99920moon__caption__guard20is__vtt__note__startN6recordS1843);
}
function _M0FP28krisl99920moon__caption__guard11find__arrow(line) {
  const chars = _M0MPC16string6String9to__array(line);
  let i = 0;
  while (true) {
    if ((i + 2 | 0) < chars.len) {
      let _tmp;
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] === 45) {
        let _tmp$2;
        const _bind$2 = i + 1 | 0;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind$2] === 45) {
          const _bind$3 = i + 2 | 0;
          if (_bind$3 < 0 || _bind$3 >= chars.len) {
            $panic();
          }
          _tmp$2 = chars.buf[_bind$3] === 62;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return i;
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return -1;
}
function _M0FP28krisl99920moon__caption__guard19parse__timing__line(line) {
  const arrow = _M0FP28krisl99920moon__caption__guard11find__arrow(line);
  if (arrow < 0) {
    return undefined;
  }
  const line_chars = _M0MPC16string6String9to__array(line);
  const start_text = _M0FP28krisl99920moon__caption__guard12chars__slice(line_chars, 0, arrow);
  const rest = _M0FP28krisl99920moon__caption__guard10trim__text(_M0FP28krisl99920moon__caption__guard12chars__slice(line_chars, arrow + 3 | 0, line_chars.len));
  let end_text = rest;
  const rest_chars = _M0MPC16string6String9to__array(rest);
  const _bind = rest_chars.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i < 0 || i >= rest_chars.len) {
        $panic();
      }
      if (_M0FP28krisl99920moon__caption__guard9is__space(rest_chars.buf[i])) {
        end_text = _M0FP28krisl99920moon__caption__guard12chars__slice(rest_chars, 0, i);
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _L: {
    const _bind$2 = _M0FP28krisl99920moon__caption__guard16parse__timestamp(start_text);
    const _bind$3 = _M0FP28krisl99920moon__caption__guard16parse__timestamp(end_text);
    if (_bind$2 === undefined) {
      break _L;
    } else {
      const _Some = _bind$2;
      const _start_ms = _Some;
      if (_bind$3 === undefined) {
        break _L;
      } else {
        const _Some$2 = _bind$3;
        const _end_ms = _Some$2;
        return { _0: _start_ms, _1: _end_ms };
      }
    }
  }
  return undefined;
}
function _M0FP28krisl99920moon__caption__guard20parse__vtt__document(source) {
  const lines = _M0FP28krisl99920moon__caption__guard12split__lines(source);
  let header = "";
  const metadata = new _M0TPB5ArrayGsE([], 0);
  const styles = new _M0TPB5ArrayGsE([], 0);
  const regions = new _M0TPB5ArrayGRP28krisl99920moon__caption__guard9VttRegionE([], 0);
  const notes = new _M0TPB5ArrayGsE([], 0);
  const cues = new _M0TPB5ArrayGRP28krisl99920moon__caption__guard6VttCueE([], 0);
  const issues = new _M0TPB5ArrayGsE([], 0);
  let i = 0;
  while (true) {
    let _tmp;
    if (i < lines.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= lines.len) {
        $panic();
      }
      _tmp = lines.buf[_bind].length === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp;
  if (i < lines.len) {
    let _tmp$2;
    const _bind = i;
    if (_bind < 0 || _bind >= lines.len) {
      $panic();
    }
    if (lines.buf[_bind] === "WEBVTT") {
      _tmp$2 = true;
    } else {
      let _tmp$3;
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= lines.len) {
        $panic();
      }
      if (_M0MPC16string6String11has__prefix(lines.buf[_bind$2], _M0FP28krisl99920moon__caption__guard20parse__vtt__documentN6recordS1869)) {
        _tmp$3 = true;
      } else {
        const _bind$3 = i;
        if (_bind$3 < 0 || _bind$3 >= lines.len) {
          $panic();
        }
        _tmp$3 = _M0MPC16string6String11has__prefix(lines.buf[_bind$3], _M0FP28krisl99920moon__caption__guard20parse__vtt__documentN6recordS1870);
      }
      _tmp$2 = _tmp$3;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    const _bind = i;
    if (_bind < 0 || _bind >= lines.len) {
      $panic();
    }
    const _tmp$2 = _M0MPC16string6String9to__array(lines.buf[_bind]);
    const _bind$2 = i;
    if (_bind$2 < 0 || _bind$2 >= lines.len) {
      $panic();
    }
    header = _M0FP28krisl99920moon__caption__guard10trim__text(_M0FP28krisl99920moon__caption__guard12chars__slice(_tmp$2, 6, _M0MPC16string6String9to__array(lines.buf[_bind$2]).len));
    i = i + 1 | 0;
    while (true) {
      let _tmp$3;
      if (i < lines.len) {
        let _tmp$4;
        const _bind$3 = i;
        if (_bind$3 < 0 || _bind$3 >= lines.len) {
          $panic();
        }
        if (lines.buf[_bind$3].length > 0) {
          let _tmp$5;
          const _bind$4 = i;
          if (_bind$4 < 0 || _bind$4 >= lines.len) {
            $panic();
          }
          if (_M0MPC16string6String8contains(lines.buf[_bind$4], _M0FP28krisl99920moon__caption__guard20parse__vtt__documentN6recordS1871)) {
            const _bind$5 = i;
            if (_bind$5 < 0 || _bind$5 >= lines.len) {
              $panic();
            }
            _tmp$5 = _M0FP28krisl99920moon__caption__guard11find__arrow(lines.buf[_bind$5]) < 0;
          } else {
            _tmp$5 = false;
          }
          _tmp$4 = _tmp$5;
        } else {
          _tmp$4 = false;
        }
        _tmp$3 = _tmp$4;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        const _bind$3 = i;
        if (_bind$3 < 0 || _bind$3 >= lines.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(metadata, lines.buf[_bind$3]);
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  } else {
    _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(issues, "missing WEBVTT header");
  }
  let block_no = 0;
  while (true) {
    if (i < lines.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= lines.len) {
        $panic();
      }
      if (lines.buf[_bind].length === 0) {
        i = i + 1 | 0;
        continue;
      }
      let _tmp$2;
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= lines.len) {
        $panic();
      }
      if (_M0FP28krisl99920moon__caption__guard20is__vtt__note__start(lines.buf[_bind$2])) {
        _tmp$2 = true;
      } else {
        let _tmp$3;
        const _bind$3 = i;
        if (_bind$3 < 0 || _bind$3 >= lines.len) {
          $panic();
        }
        if (lines.buf[_bind$3] === "STYLE") {
          _tmp$3 = true;
        } else {
          const _bind$4 = i;
          if (_bind$4 < 0 || _bind$4 >= lines.len) {
            $panic();
          }
          _tmp$3 = lines.buf[_bind$4] === "REGION";
        }
        _tmp$2 = _tmp$3;
      }
      if (_tmp$2) {
        const _bind$3 = i;
        if (_bind$3 < 0 || _bind$3 >= lines.len) {
          $panic();
        }
        const kind = lines.buf[_bind$3];
        const body_lines = new _M0TPB5ArrayGsE([], 0);
        if (_M0FP28krisl99920moon__caption__guard20is__vtt__note__start(kind) && kind.length > 4) {
          _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(body_lines, _M0FP28krisl99920moon__caption__guard10trim__text(_M0FP28krisl99920moon__caption__guard12chars__slice(_M0MPC16string6String9to__array(kind), 4, _M0MPC16string6String9to__array(kind).len)));
        }
        i = i + 1 | 0;
        while (true) {
          let _tmp$3;
          if (i < lines.len) {
            const _bind$4 = i;
            if (_bind$4 < 0 || _bind$4 >= lines.len) {
              $panic();
            }
            _tmp$3 = lines.buf[_bind$4].length > 0;
          } else {
            _tmp$3 = false;
          }
          if (_tmp$3) {
            const _bind$4 = i;
            if (_bind$4 < 0 || _bind$4 >= lines.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(body_lines, lines.buf[_bind$4]);
            i = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const body = _M0FP28krisl99920moon__caption__guard11join__lines(body_lines);
        if (kind === "STYLE") {
          _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(styles, body);
        } else {
          if (kind === "REGION") {
            _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(regions, _M0FP28krisl99920moon__caption__guard18parse__vtt__region(body));
          } else {
            _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(notes, body);
          }
        }
        continue;
      }
      block_no = block_no + 1 | 0;
      let timing_at = i;
      let identifier = "";
      const _bind$3 = i;
      if (_bind$3 < 0 || _bind$3 >= lines.len) {
        $panic();
      }
      if (_M0FP28krisl99920moon__caption__guard11find__arrow(lines.buf[_bind$3]) < 0) {
        const _bind$4 = i;
        if (_bind$4 < 0 || _bind$4 >= lines.len) {
          $panic();
        }
        identifier = lines.buf[_bind$4];
        timing_at = i + 1 | 0;
      }
      let _tmp$3;
      if (timing_at >= lines.len) {
        _tmp$3 = true;
      } else {
        const _bind$4 = timing_at;
        if (_bind$4 < 0 || _bind$4 >= lines.len) {
          $panic();
        }
        _tmp$3 = _M0FP28krisl99920moon__caption__guard11find__arrow(lines.buf[_bind$4]) < 0;
      }
      if (_tmp$3) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "block ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, block_no);
        const _p$2 = ": missing timing line";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(issues, _string_builder.val);
        while (true) {
          let _tmp$4;
          if (i < lines.len) {
            const _bind$4 = i;
            if (_bind$4 < 0 || _bind$4 >= lines.len) {
              $panic();
            }
            _tmp$4 = lines.buf[_bind$4].length > 0;
          } else {
            _tmp$4 = false;
          }
          if (_tmp$4) {
            i = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        continue;
      }
      const _bind$4 = timing_at;
      if (_bind$4 < 0 || _bind$4 >= lines.len) {
        $panic();
      }
      const timing_line = lines.buf[_bind$4];
      const timing = _M0FP28krisl99920moon__caption__guard19parse__timing__line(timing_line);
      let settings = _M0MP28krisl99920moon__caption__guard14VttCueSettings7default();
      const arrow = _M0FP28krisl99920moon__caption__guard11find__arrow(timing_line);
      const rest = _M0FP28krisl99920moon__caption__guard10trim__text(_M0FP28krisl99920moon__caption__guard12chars__slice(_M0MPC16string6String9to__array(timing_line), arrow + 3 | 0, _M0MPC16string6String9to__array(timing_line).len));
      const rest_tokens = _M0FP28krisl99920moon__caption__guard17split__whitespace(rest);
      if (rest_tokens.len > 1) {
        const tail = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _bind$5 = rest_tokens.len;
        let _tmp$4 = 1;
        while (true) {
          const k = _tmp$4;
          if (k < _bind$5) {
            if (k > 1) {
              _M0IPB13StringBuilderPB6Logger11write__char(tail, 32);
            }
            if (k < 0 || k >= rest_tokens.len) {
              $panic();
            }
            const _p = rest_tokens.buf[k];
            tail.val = `${tail.val}${_p}`;
            _tmp$4 = k + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        settings = _M0FP28krisl99920moon__caption__guard25parse__vtt__cue__settings(tail.val);
      }
      i = timing_at + 1 | 0;
      const text_lines = new _M0TPB5ArrayGsE([], 0);
      while (true) {
        let _tmp$4;
        if (i < lines.len) {
          const _bind$5 = i;
          if (_bind$5 < 0 || _bind$5 >= lines.len) {
            $panic();
          }
          _tmp$4 = lines.buf[_bind$5].length > 0;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          const _bind$5 = i;
          if (_bind$5 < 0 || _bind$5 >= lines.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(text_lines, lines.buf[_bind$5]);
          i = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (timing === undefined) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "block ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, block_no);
        const _p$2 = ": invalid timestamp";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(issues, _string_builder.val);
      } else {
        const _Some = timing;
        const _x = _Some;
        const _start_ms = _x._0;
        const _end_ms = _x._1;
        const text = _M0FP28krisl99920moon__caption__guard11join__lines(text_lines);
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(cues, new _M0TP28krisl99920moon__caption__guard6VttCue(cues.len + 1 | 0, identifier, _start_ms, _end_ms, settings, text, _M0FP28krisl99920moon__caption__guard20extract__vtt__voices(text), _M0FP28krisl99920moon__caption__guard24extract__vtt__timestamps(text)));
      }
      continue;
    } else {
      break;
    }
  }
  return new _M0TP28krisl99920moon__caption__guard11VttDocument(header, metadata, styles, regions, notes, cues, issues);
}
function _M0FP28krisl99920moon__caption__guard23parse__srt__coordinates(s) {
  let x1 = undefined;
  let x2 = undefined;
  let y1 = undefined;
  let y2 = undefined;
  const _bind = _M0FP28krisl99920moon__caption__guard17split__whitespace(s);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const token = _bind$3[_];
      _L: {
        const chars = _M0MPC16string6String9to__array(token);
        let _tmp$2;
        if (chars.len < 4) {
          _tmp$2 = true;
        } else {
          if (2 >= chars.len) {
            $panic();
          }
          _tmp$2 = chars.buf[2] !== 58;
        }
        if (_tmp$2) {
          break _L;
        }
        const key = _M0FP28krisl99920moon__caption__guard12lower__ascii(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, 0, 2));
        const value = _M0FP28krisl99920moon__caption__guard18parse__signed__int(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, 3, chars.len));
        if (value === undefined) {
        } else {
          const _Some = value;
          const _v = _Some;
          if (key === "x1") {
            x1 = _v;
          } else {
            if (key === "x2") {
              x2 = _v;
            } else {
              if (key === "y1") {
                y1 = _v;
              } else {
                if (key === "y2") {
                  y2 = _v;
                }
              }
            }
          }
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _L: {
    const _bind$4 = x1;
    const _bind$5 = x2;
    const _bind$6 = y1;
    const _bind$7 = y2;
    if (_bind$4 === undefined) {
      break _L;
    } else {
      const _Some = _bind$4;
      const _a = _Some;
      if (_bind$5 === undefined) {
        break _L;
      } else {
        const _Some$2 = _bind$5;
        const _b = _Some$2;
        if (_bind$6 === undefined) {
          break _L;
        } else {
          const _Some$3 = _bind$6;
          const _c = _Some$3;
          if (_bind$7 === undefined) {
            break _L;
          } else {
            const _Some$4 = _bind$7;
            const _d = _Some$4;
            return new _M0TP28krisl99920moon__caption__guard14SrtCoordinates(_a, _b, _c, _d);
          }
        }
      }
    }
  }
  return undefined;
}
function _M0FP28krisl99920moon__caption__guard24format__srt__coordinates(coords) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "X1:";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, coords.x1);
  const _p$2 = " X2:";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, coords.x2);
  const _p$3 = " Y1:";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, coords.y1);
  const _p$4 = " Y2:";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, coords.y2);
  return _string_builder.val;
}
function _M0FP28krisl99920moon__caption__guard20parse__srt__detailed(source) {
  const lines = _M0FP28krisl99920moon__caption__guard12split__lines(source);
  const cues = new _M0TPB5ArrayGRP28krisl99920moon__caption__guard6SrtCueE([], 0);
  const issues = new _M0TPB5ArrayGsE([], 0);
  let i = 0;
  let block_no = 0;
  while (true) {
    if (i < lines.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= lines.len) {
        $panic();
      }
      if (lines.buf[_bind].length === 0) {
        i = i + 1 | 0;
        continue;
      }
      block_no = block_no + 1 | 0;
      let timing_at = i;
      let source_index = 0;
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= lines.len) {
        $panic();
      }
      if (_M0FP28krisl99920moon__caption__guard11find__arrow(lines.buf[_bind$2]) < 0) {
        const _bind$3 = i;
        if (_bind$3 < 0 || _bind$3 >= lines.len) {
          $panic();
        }
        const _bind$4 = _M0FP28krisl99920moon__caption__guard11parse__uint(lines.buf[_bind$3]);
        let _tmp;
        if (_bind$4 === undefined) {
          _tmp = 0;
        } else {
          const _Some = _bind$4;
          _tmp = _Some;
        }
        source_index = _tmp;
        timing_at = i + 1 | 0;
      }
      let _tmp;
      if (timing_at >= lines.len) {
        _tmp = true;
      } else {
        const _bind$3 = timing_at;
        if (_bind$3 < 0 || _bind$3 >= lines.len) {
          $panic();
        }
        _tmp = _M0FP28krisl99920moon__caption__guard11find__arrow(lines.buf[_bind$3]) < 0;
      }
      if (_tmp) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "block ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, block_no);
        const _p$2 = ": missing timing line";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(issues, _string_builder.val);
        while (true) {
          let _tmp$2;
          if (i < lines.len) {
            const _bind$3 = i;
            if (_bind$3 < 0 || _bind$3 >= lines.len) {
              $panic();
            }
            _tmp$2 = lines.buf[_bind$3].length > 0;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            i = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        continue;
      }
      const _bind$3 = timing_at;
      if (_bind$3 < 0 || _bind$3 >= lines.len) {
        $panic();
      }
      const timing_line = lines.buf[_bind$3];
      const timing = _M0FP28krisl99920moon__caption__guard19parse__timing__line(timing_line);
      i = timing_at + 1 | 0;
      const text_lines = new _M0TPB5ArrayGsE([], 0);
      while (true) {
        let _tmp$2;
        if (i < lines.len) {
          const _bind$4 = i;
          if (_bind$4 < 0 || _bind$4 >= lines.len) {
            $panic();
          }
          _tmp$2 = lines.buf[_bind$4].length > 0;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          const _bind$4 = i;
          if (_bind$4 < 0 || _bind$4 >= lines.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(text_lines, lines.buf[_bind$4]);
          i = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (timing === undefined) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "block ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, block_no);
        const _p$2 = ": invalid timestamp";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(issues, _string_builder.val);
      } else {
        const _Some = timing;
        const _x = _Some;
        const _start_ms = _x._0;
        const _end_ms = _x._1;
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(cues, new _M0TP28krisl99920moon__caption__guard6SrtCue(cues.len + 1 | 0, source_index, _start_ms, _end_ms, _M0FP28krisl99920moon__caption__guard23parse__srt__coordinates(timing_line), _M0FP28krisl99920moon__caption__guard11join__lines(text_lines)));
      }
      continue;
    } else {
      break;
    }
  }
  return new _M0TP28krisl99920moon__caption__guard10SrtOutcome(cues, issues);
}
function _M0FP28krisl99920moon__caption__guard18render__safe__text(text) {
  const kept = new _M0TPB5ArrayGsE([], 0);
  const _bind = _M0FP28krisl99920moon__caption__guard12split__lines(text);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const line = _bind$3[_];
      _L: {
        if (line.length === 0) {
          break _L;
        }
        _L$2: {
          _L$3: {
            if (_M0FP28krisl99920moon__caption__guard11find__arrow(line) >= 0) {
              const _bind$4 = _M0FP28krisl99920moon__caption__guard19parse__timing__line(line);
              if (_bind$4 === undefined) {
                break _L$3;
              } else {
                _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(kept, ` ${line}`);
              }
            } else {
              break _L$3;
            }
            break _L$2;
          }
          _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(kept, line);
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP28krisl99920moon__caption__guard11join__lines(kept);
}
function _M0FP28krisl99920moon__caption__guard25format__timestamp_2einner(ms, vtt) {
  const clamped = ms < 0 ? 0 : ms;
  const millis = clamped % 1000 | 0;
  const total_seconds = clamped / 1000 | 0;
  const seconds = total_seconds % 60 | 0;
  const minutes = (total_seconds / 60 | 0) % 60 | 0;
  const hours = total_seconds / 3600 | 0;
  const separator = vtt ? "." : ",";
  return `${_M0FP28krisl99920moon__caption__guard3pad(hours, 2)}:${_M0FP28krisl99920moon__caption__guard3pad(minutes, 2)}:${_M0FP28krisl99920moon__caption__guard3pad(seconds, 2)}${separator}${_M0FP28krisl99920moon__caption__guard3pad(millis, 3)}`;
}
function _M0FP28krisl99920moon__caption__guard7to__srt(cues) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = cues.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i < 0 || i >= cues.len) {
        $panic();
      }
      const cue = cues.buf[i];
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, i + 1 | 0);
      const _p = "\n";
      _string_builder.val = `${_string_builder.val}${_p}`;
      const _p$2 = _string_builder.val;
      out.val = `${out.val}${_p$2}`;
      const _p$3 = `${_M0FP28krisl99920moon__caption__guard25format__timestamp_2einner(cue.start_ms, false)} --> ${_M0FP28krisl99920moon__caption__guard25format__timestamp_2einner(cue.end_ms, false)}\n`;
      out.val = `${out.val}${_p$3}`;
      const _p$4 = `${_M0FP28krisl99920moon__caption__guard18render__safe__text(cue.text)}\n\n`;
      out.val = `${out.val}${_p$4}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard7to__vtt(cues) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "WEBVTT\n\n";
  out.val = `${out.val}${_p}`;
  const _bind = cues.len;
  const _bind$2 = cues.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cue = _bind$2[_];
      const _p$2 = `${_M0FP28krisl99920moon__caption__guard25format__timestamp_2einner(cue.start_ms, true)} --> ${_M0FP28krisl99920moon__caption__guard25format__timestamp_2einner(cue.end_ms, true)}\n`;
      out.val = `${out.val}${_p$2}`;
      const _p$3 = `${_M0FP28krisl99920moon__caption__guard18render__safe__text(cue.text)}\n\n`;
      out.val = `${out.val}${_p$3}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard22format__ass__timestamp(ms) {
  const clamped = ms < 0 ? 0 : ms;
  const _tmp = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(clamped)) + 5n);
  if (10n === 0n) {
    $panic();
  }
  const centis_total = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asIntN(64, _tmp) / BigInt.asIntN(64, 10n)))) | 0;
  const centis = centis_total % 100 | 0;
  const total_seconds = centis_total / 100 | 0;
  const seconds = total_seconds % 60 | 0;
  const minutes = (total_seconds / 60 | 0) % 60 | 0;
  const hours = total_seconds / 3600 | 0;
  return `${_M0MPC13int3Int18to__string_2einner(hours, 10)}:${_M0FP28krisl99920moon__caption__guard3pad(minutes, 2)}:${_M0FP28krisl99920moon__caption__guard3pad(seconds, 2)}.${_M0FP28krisl99920moon__caption__guard3pad(centis, 2)}`;
}
function _M0FP28krisl99920moon__caption__guard17escape__ass__text(text) {
  const visible = _M0FP28krisl99920moon__caption__guard13visible__text(text);
  const chars = _M0MPC16string6String9to__array(visible);
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = chars.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      const c = chars.buf[i];
      if (c === 10) {
        const _p = "\\N";
        out.val = `${out.val}${_p}`;
      } else {
        let _tmp$2;
        if (c === 92) {
          let _tmp$3;
          if ((i + 1 | 0) < chars.len) {
            let _tmp$4;
            const _bind$2 = i + 1 | 0;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$2] === 78) {
              _tmp$4 = true;
            } else {
              let _tmp$5;
              const _bind$3 = i + 1 | 0;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              if (chars.buf[_bind$3] === 110) {
                _tmp$5 = true;
              } else {
                const _bind$4 = i + 1 | 0;
                if (_bind$4 < 0 || _bind$4 >= chars.len) {
                  $panic();
                }
                _tmp$5 = chars.buf[_bind$4] === 104;
              }
              _tmp$4 = _tmp$5;
            }
            _tmp$3 = _tmp$4;
          } else {
            _tmp$3 = false;
          }
          _tmp$2 = _tmp$3;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          _M0IPB13StringBuilderPB6Logger11write__char(out, c);
          _M0IPB13StringBuilderPB6Logger11write__char(out, 8203);
        } else {
          if (c !== 13) {
            _M0IPB13StringBuilderPB6Logger11write__char(out, c);
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard15to__ass_2einner(cues, title) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "[Script Info]\n";
  out.val = `${out.val}${_p}`;
  let safe_title = "";
  const _bind = _M0FP28krisl99920moon__caption__guard12split__lines(title);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const part = _bind$3[_];
      if (part.length > 0) {
        safe_title = safe_title.length === 0 ? part : `${safe_title} ${part}`;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$2 = `Title: ${safe_title}\n`;
  out.val = `${out.val}${_p$2}`;
  const _p$3 = "ScriptType: v4.00+\n";
  out.val = `${out.val}${_p$3}`;
  const _p$4 = "PlayResX: 1920\n";
  out.val = `${out.val}${_p$4}`;
  const _p$5 = "PlayResY: 1080\n\n";
  out.val = `${out.val}${_p$5}`;
  const _p$6 = "[V4+ Styles]\n";
  out.val = `${out.val}${_p$6}`;
  const _p$7 = "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n";
  out.val = `${out.val}${_p$7}`;
  const _p$8 = "Style: Default,Arial,48,&H00FFFFFF,&H000000FF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,2,0,2,10,10,40,1\n\n";
  out.val = `${out.val}${_p$8}`;
  const _p$9 = "[Events]\n";
  out.val = `${out.val}${_p$9}`;
  const _p$10 = "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n";
  out.val = `${out.val}${_p$10}`;
  const _bind$4 = cues.len;
  const _bind$5 = cues.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const cue = _bind$5[_];
      const _p$11 = `Dialogue: 0,${_M0FP28krisl99920moon__caption__guard22format__ass__timestamp(cue.start_ms)},${_M0FP28krisl99920moon__caption__guard22format__ass__timestamp(cue.end_ms)},Default,,0,0,0,,${_M0FP28krisl99920moon__caption__guard17escape__ass__text(cue.text)}\n`;
      out.val = `${out.val}${_p$11}`;
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard12json__escape(s) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = _M0MPC16string6String9to__array(s);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const c = _bind$3[_];
      if (c === 34) {
        const _p = "\\\"";
        out.val = `${out.val}${_p}`;
      } else {
        if (c === 92) {
          const _p = "\\\\";
          out.val = `${out.val}${_p}`;
        } else {
          if (c === 10) {
            const _p = "\\n";
            out.val = `${out.val}${_p}`;
          } else {
            if (c === 13) {
              const _p = "\\r";
              out.val = `${out.val}${_p}`;
            } else {
              if (c === 9) {
                const _p = "\\t";
                out.val = `${out.val}${_p}`;
              } else {
                if (c < 32) {
                  const hex = _M0MPC16string6String9to__array("0123456789abcdef");
                  const _p = "\\u00";
                  out.val = `${out.val}${_p}`;
                  const _bind$4 = c / 16 | 0;
                  if (_bind$4 < 0 || _bind$4 >= hex.len) {
                    $panic();
                  }
                  _M0IPB13StringBuilderPB6Logger11write__char(out, hex.buf[_bind$4]);
                  const _bind$5 = c % 16 | 0;
                  if (_bind$5 < 0 || _bind$5 >= hex.len) {
                    $panic();
                  }
                  _M0IPB13StringBuilderPB6Logger11write__char(out, hex.buf[_bind$5]);
                } else {
                  _M0IPB13StringBuilderPB6Logger11write__char(out, c);
                }
              }
            }
          }
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard17diagnostics__json(outcome, diagnostics) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"cues\":";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, outcome.cues.len);
  const _p$2 = ",\"issues\":[";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  const _p$3 = _string_builder.val;
  out.val = `${out.val}${_p$3}`;
  const _bind = outcome.issues.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i > 0) {
        const _p$4 = ",";
        out.val = `${out.val}${_p$4}`;
      }
      const _bind$2 = outcome.issues;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const _p$4 = `\"${_M0FP28krisl99920moon__caption__guard12json__escape(_bind$2.buf[i])}\"`;
      out.val = `${out.val}${_p$4}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$4 = "],\"diagnostics\":[";
  out.val = `${out.val}${_p$4}`;
  const _bind$2 = diagnostics.len;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$2) {
      if (i < 0 || i >= diagnostics.len) {
        $panic();
      }
      const d = diagnostics.buf[i];
      if (i > 0) {
        const _p$5 = ",";
        out.val = `${out.val}${_p$5}`;
      }
      const _bind$3 = d.severity;
      let severity;
      if (_bind$3 === 0) {
        severity = "error";
      } else {
        severity = "warning";
      }
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$5 = "{\"cue\":";
      _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, d.cue_index);
      const _p$6 = ",\"severity\":\"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
      const _p$7 = `${_string_builder$2.val}${severity}\",\"code\":\"${_M0FP28krisl99920moon__caption__guard12json__escape(d.code)}\",\"message\":\"${_M0FP28krisl99920moon__caption__guard12json__escape(d.message)}\"}`;
      out.val = `${out.val}${_p$7}`;
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$5 = "]}";
  out.val = `${out.val}${_p$5}`;
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard16markdown__report(outcome, diagnostics) {
  let errors = 0;
  let warnings = 0;
  const _bind = diagnostics.len;
  const _bind$2 = diagnostics.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      const _bind$3 = d.severity;
      if (_bind$3 === 0) {
        errors = errors + 1 | 0;
      } else {
        warnings = warnings + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "# Subtitle QC report\n\n";
  out.val = `${out.val}${_p}`;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$2 = "- cues parsed: ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, outcome.cues.len);
  const _p$3 = "\n";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  const _p$4 = _string_builder.val;
  out.val = `${out.val}${_p$4}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$5 = "- parse issues: ";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, outcome.issues.len);
  const _p$6 = "\n";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  const _p$7 = _string_builder$2.val;
  out.val = `${out.val}${_p$7}`;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$8 = "- errors: ";
  _string_builder$3.val = `${_string_builder$3.val}${_p$8}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, errors);
  const _p$9 = "\n";
  _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
  const _p$10 = _string_builder$3.val;
  out.val = `${out.val}${_p$10}`;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$11 = "- warnings: ";
  _string_builder$4.val = `${_string_builder$4.val}${_p$11}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, warnings);
  const _p$12 = "\n\n";
  _string_builder$4.val = `${_string_builder$4.val}${_p$12}`;
  const _p$13 = _string_builder$4.val;
  out.val = `${out.val}${_p$13}`;
  if (outcome.issues.len > 0) {
    const _p$14 = "## Parse issues\n\n";
    out.val = `${out.val}${_p$14}`;
    const _bind$3 = outcome.issues;
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const issue = _bind$5[_];
        const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$15 = "- ";
        _string_builder$5.val = `${_string_builder$5.val}${_p$15}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, issue);
        const _p$16 = "\n";
        _string_builder$5.val = `${_string_builder$5.val}${_p$16}`;
        const _p$17 = _string_builder$5.val;
        out.val = `${out.val}${_p$17}`;
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$15 = "\n";
    out.val = `${out.val}${_p$15}`;
  }
  if (diagnostics.len > 0) {
    const _p$14 = "## Diagnostics\n\n";
    out.val = `${out.val}${_p$14}`;
    const _p$15 = "| cue | severity | code | message |\n";
    out.val = `${out.val}${_p$15}`;
    const _p$16 = "| ---: | --- | --- | --- |\n";
    out.val = `${out.val}${_p$16}`;
    const _bind$3 = diagnostics.len;
    const _bind$4 = diagnostics.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const d = _bind$4[_];
        const _bind$5 = d.severity;
        let severity;
        if (_bind$5 === 0) {
          severity = "error";
        } else {
          severity = "warning";
        }
        const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$17 = "| ";
        _string_builder$5.val = `${_string_builder$5.val}${_p$17}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, d.cue_index);
        const _p$18 = " | ";
        _string_builder$5.val = `${_string_builder$5.val}${_p$18}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, severity);
        const _p$19 = " | ";
        _string_builder$5.val = `${_string_builder$5.val}${_p$19}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, d.code);
        const _p$20 = " | ";
        _string_builder$5.val = `${_string_builder$5.val}${_p$20}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, d.message);
        const _p$21 = " |\n";
        _string_builder$5.val = `${_string_builder$5.val}${_p$21}`;
        const _p$22 = _string_builder$5.val;
        out.val = `${out.val}${_p$22}`;
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  } else {
    if (outcome.issues.len === 0) {
      const _p$14 = "All cues passed the configured checks.\n";
      out.val = `${out.val}${_p$14}`;
    }
  }
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard26diagnostics__sarif_2einner(outcome, diagnostics, uri) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"version\":\"2.1.0\",\"$schema\":\"https://json.schemastore.org/sarif-2.1.0.json\",\"runs\":[{\"tool\":{\"driver\":{\"name\":\"MoonCaptionGuard\",\"informationUri\":\"https://github.com/krisl999/moon-caption-guard\",\"rules\":[";
  out.val = `${out.val}${_p}`;
  const codes = new _M0TPB5ArrayGsE([], 0);
  if (outcome.issues.len > 0) {
    _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(codes, "parse_issue");
  }
  const _bind = diagnostics.len;
  const _bind$2 = diagnostics.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      let known = false;
      const _bind$3 = codes.len;
      const _bind$4 = codes.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$3) {
          const code = _bind$4[_$2];
          if (code === d.code) {
            known = true;
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (!known) {
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(codes, d.code);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$3 = codes.len;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$3) {
      if (i > 0) {
        const _p$2 = ",";
        out.val = `${out.val}${_p$2}`;
      }
      if (i < 0 || i >= codes.len) {
        $panic();
      }
      const _tmp$3 = _M0FP28krisl99920moon__caption__guard12json__escape(codes.buf[i]);
      if (i < 0 || i >= codes.len) {
        $panic();
      }
      const _p$2 = `{\"id\":\"${_tmp$3}\",\"name\":\"${_M0FP28krisl99920moon__caption__guard12json__escape(codes.buf[i])}\"}`;
      out.val = `${out.val}${_p$2}`;
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$2 = "]}},\"results\":[";
  out.val = `${out.val}${_p$2}`;
  let first = true;
  const _bind$4 = outcome.issues;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$5) {
      const issue = _bind$6[_];
      if (!first) {
        const _p$3 = ",";
        out.val = `${out.val}${_p$3}`;
      }
      first = false;
      const _p$3 = `{\"ruleId\":\"parse_issue\",\"level\":\"error\",\"message\":{\"text\":\"${_M0FP28krisl99920moon__caption__guard12json__escape(issue)}\"},\"locations\":[{\"physicalLocation\":{\"artifactLocation\":{\"uri\":\"${_M0FP28krisl99920moon__caption__guard12json__escape(uri)}\"}}}]}`;
      out.val = `${out.val}${_p$3}`;
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$7 = diagnostics.len;
  const _bind$8 = diagnostics.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$7) {
      const d = _bind$8[_];
      if (!first) {
        const _p$3 = ",";
        out.val = `${out.val}${_p$3}`;
      }
      first = false;
      const _bind$9 = d.severity;
      let level;
      if (_bind$9 === 0) {
        level = "error";
      } else {
        level = "warning";
      }
      const _p$3 = `{\"ruleId\":\"${_M0FP28krisl99920moon__caption__guard12json__escape(d.code)}\",\"level\":\"${level}\",\"message\":{\"text\":\"cue ${_M0MPC13int3Int18to__string_2einner(d.cue_index, 10)}: ${_M0FP28krisl99920moon__caption__guard12json__escape(d.message)}\"},\"locations\":[{\"physicalLocation\":{\"artifactLocation\":{\"uri\":\"${_M0FP28krisl99920moon__caption__guard12json__escape(uri)}\"}}}]}`;
      out.val = `${out.val}${_p$3}`;
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$3 = "]}]}";
  out.val = `${out.val}${_p$3}`;
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard13is__qc__space(c) {
  const cp = c;
  return _M0FP28krisl99920moon__caption__guard9is__space(c) || (cp === 5760 || (cp >= 8192 && cp <= 8202 || (cp === 8239 || (cp === 8287 || cp === 12288))));
}
function _M0FP28krisl99920moon__caption__guard20is__grapheme__extend(cp) {
  return cp >= 768 && cp <= 879 || (cp >= 1155 && cp <= 1161 || (cp >= 1425 && cp <= 1469 || (cp >= 1552 && cp <= 1562 || (cp >= 1611 && cp <= 1631 || (cp === 1648 || (cp >= 1750 && cp <= 1756 || (cp >= 3633 && cp <= 3642 || (cp >= 3655 && cp <= 3662 || (cp >= 6832 && cp <= 6911 || (cp >= 7616 && cp <= 7679 || (cp >= 8400 && cp <= 8432 || (cp >= 12441 && cp <= 12442 || (cp >= 65024 && cp <= 65039 || (cp >= 65056 && cp <= 65071 || (cp === 8205 || (cp >= 127995 && cp <= 127999 || cp >= 917760 && cp <= 917999))))))))))))))));
}
function _M0FP28krisl99920moon__caption__guard24grapheme__count__visible(visible) {
  const chars = _M0MPC16string6String9to__array(visible);
  let count = 0;
  let prev_zwj = false;
  let ri_pending = false;
  let prev_cp = -1;
  const _bind = chars.len;
  const _bind$2 = chars.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const c = _bind$2[_];
      _L: {
        if (_M0FP28krisl99920moon__caption__guard13is__qc__space(c)) {
          prev_zwj = false;
          ri_pending = false;
          prev_cp = -1;
          break _L;
        }
        const cp = c;
        const is_ri = cp >= 127462 && cp <= 127487;
        const jamo_join = prev_cp >= 4352 && (prev_cp <= 4447 && (cp >= 4448 && cp <= 4607)) || prev_cp >= 4448 && (prev_cp <= 4519 && (cp >= 4520 && cp <= 4607));
        if (prev_zwj) {
          prev_zwj = cp === 8205;
          ri_pending = false;
        } else {
          if (_M0FP28krisl99920moon__caption__guard20is__grapheme__extend(cp) && (count > 0 && prev_cp >= 0)) {
            prev_zwj = cp === 8205;
            ri_pending = false;
          } else {
            if (is_ri && ri_pending) {
              ri_pending = false;
            } else {
              if (jamo_join) {
                ri_pending = false;
              } else {
                count = count + 1 | 0;
                ri_pending = is_ri;
                prev_zwj = cp === 8205;
              }
            }
          }
        }
        prev_cp = cp;
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return count;
}
function _M0FP28krisl99920moon__caption__guard20visible__char__count(text) {
  return _M0FP28krisl99920moon__caption__guard24grapheme__count__visible(_M0FP28krisl99920moon__caption__guard13visible__text(text));
}
function _M0FP28krisl99920moon__caption__guard10diagnostic(cue_index, severity, code, message) {
  return new _M0TP28krisl99920moon__caption__guard10Diagnostic(cue_index, severity, code, message);
}
function _M0FP28krisl99920moon__caption__guard18sort__cue__indices(cues, before) {
  const n = cues.len;
  const order = new _M0TPB5ArrayGiE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      _M0MPC15array5Array4pushGiE(order, i);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const buf = new _M0TPB5ArrayGiE([], 0);
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < n) {
      _M0MPC15array5Array4pushGiE(buf, 0);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let width = 1;
  while (true) {
    if (width < n) {
      let lo = 0;
      while (true) {
        if (lo < n) {
          const mid = (lo + width | 0) < n ? lo + width | 0 : n;
          const hi = (lo + (Math.imul(2, width) | 0) | 0) < n ? lo + (Math.imul(2, width) | 0) | 0 : n;
          let a = lo;
          let b = mid;
          let k = lo;
          while (true) {
            if (k < hi) {
              let take_a;
              if (a >= mid) {
                take_a = false;
              } else {
                if (b >= hi) {
                  take_a = true;
                } else {
                  const _bind = b;
                  if (_bind < 0 || _bind >= order.len) {
                    $panic();
                  }
                  const _tmp$3 = order.buf[_bind];
                  const _bind$2 = a;
                  if (_bind$2 < 0 || _bind$2 >= order.len) {
                    $panic();
                  }
                  take_a = !before(_tmp$3, order.buf[_bind$2]);
                }
              }
              if (take_a) {
                const _bind = k;
                const _bind$2 = a;
                if (_bind$2 < 0 || _bind$2 >= order.len) {
                  $panic();
                }
                const _bind$3 = order.buf[_bind$2];
                if (_bind < 0 || _bind >= buf.len) {
                  $panic();
                }
                buf.buf[_bind] = _bind$3;
                a = a + 1 | 0;
              } else {
                const _bind = k;
                const _bind$2 = b;
                if (_bind$2 < 0 || _bind$2 >= order.len) {
                  $panic();
                }
                const _bind$3 = order.buf[_bind$2];
                if (_bind < 0 || _bind >= buf.len) {
                  $panic();
                }
                buf.buf[_bind] = _bind$3;
                b = b + 1 | 0;
              }
              k = k + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          lo = lo + (Math.imul(2, width) | 0) | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$3 = 0;
      while (true) {
        const i = _tmp$3;
        if (i < n) {
          if (i < 0 || i >= buf.len) {
            $panic();
          }
          const _bind = buf.buf[i];
          if (i < 0 || i >= order.len) {
            $panic();
          }
          order.buf[i] = _bind;
          _tmp$3 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      width = Math.imul(width, 2) | 0;
      continue;
    } else {
      break;
    }
  }
  return order;
}
function _M0FP28krisl99920moon__caption__guard21cue__order__by__start(cues) {
  return _M0FP28krisl99920moon__caption__guard18sort__cue__indices(cues, (a, b) => {
    if (a < 0 || a >= cues.len) {
      $panic();
    }
    const _tmp = cues.buf[a].start_ms;
    if (b < 0 || b >= cues.len) {
      $panic();
    }
    if (_tmp < cues.buf[b].start_ms) {
      return true;
    } else {
      let _tmp$2;
      if (a < 0 || a >= cues.len) {
        $panic();
      }
      const _tmp$3 = cues.buf[a].start_ms;
      if (b < 0 || b >= cues.len) {
        $panic();
      }
      if (_tmp$3 === cues.buf[b].start_ms) {
        _tmp$2 = a < b;
      } else {
        _tmp$2 = false;
      }
      return _tmp$2;
    }
  });
}
function _M0FP28krisl99920moon__caption__guard19timing__diagnostics(cues, options) {
  const per_cue = new _M0TPB5ArrayGRPB5ArrayGRP28krisl99920moon__caption__guard10DiagnosticEE([], 0);
  const _bind = cues.len;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(per_cue, new _M0TPB5ArrayGRP28krisl99920moon__caption__guard10DiagnosticE([], 0));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const order = _M0FP28krisl99920moon__caption__guard21cue__order__by__start(cues);
  let max_end = 0;
  let max_pos = -1;
  const _bind$2 = order.len;
  const _bind$3 = order.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$2) {
      const pos = _bind$3[_];
      if (pos < 0 || pos >= cues.len) {
        $panic();
      }
      const cue = cues.buf[pos];
      if (max_pos >= 0) {
        if (cue.start_ms < max_end) {
          const overlap_end = cue.end_ms < max_end ? cue.end_ms : max_end;
          const amount = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(overlap_end)) - BigInt.asUintN(64, BigInt(cue.start_ms)));
          if (BigInt.asIntN(64, amount) > BigInt.asIntN(64, 0n)) {
            const _bind$4 = max_pos;
            if (_bind$4 < 0 || _bind$4 >= per_cue.len) {
              $panic();
            }
            const _tmp$3 = per_cue.buf[_bind$4];
            const _bind$5 = max_pos;
            if (_bind$5 < 0 || _bind$5 >= cues.len) {
              $panic();
            }
            const _tmp$4 = cues.buf[_bind$5].index;
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "overlaps cue ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, cue.index);
            const _p$2 = " by ";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            _M0MPB13StringBuilder13write__objectGlE(_string_builder, amount);
            const _p$3 = "ms";
            _string_builder.val = `${_string_builder.val}${_p$3}`;
            _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(_tmp$3, _M0FP28krisl99920moon__caption__guard10diagnostic(_tmp$4, 0, "overlap", _string_builder.val));
          }
        } else {
          if (BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(cue.start_ms)) - BigInt.asUintN(64, BigInt(max_end)))) < BigInt.asIntN(64, BigInt.asUintN(64, BigInt(options.min_gap_ms)))) {
            const gap = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(cue.start_ms)) - BigInt.asUintN(64, BigInt(max_end)));
            const _bind$4 = max_pos;
            if (_bind$4 < 0 || _bind$4 >= per_cue.len) {
              $panic();
            }
            const _tmp$3 = per_cue.buf[_bind$4];
            const _bind$5 = max_pos;
            if (_bind$5 < 0 || _bind$5 >= cues.len) {
              $panic();
            }
            const _tmp$4 = cues.buf[_bind$5].index;
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "gap to cue ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, cue.index);
            const _p$2 = " is ";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            _M0MPB13StringBuilder13write__objectGlE(_string_builder, gap);
            const _p$3 = "ms, below ";
            _string_builder.val = `${_string_builder.val}${_p$3}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, options.min_gap_ms);
            const _p$4 = "ms";
            _string_builder.val = `${_string_builder.val}${_p$4}`;
            _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(_tmp$3, _M0FP28krisl99920moon__caption__guard10diagnostic(_tmp$4, 1, "gap_too_small", _string_builder.val));
          }
        }
      }
      if (max_pos < 0 || cue.end_ms > max_end) {
        max_end = cue.end_ms;
        max_pos = pos;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return per_cue;
}
function _M0FP28krisl99920moon__caption__guard16validate_2einner(cues, options) {
  const out = new _M0TPB5ArrayGRP28krisl99920moon__caption__guard10DiagnosticE([], 0);
  const timing = _M0FP28krisl99920moon__caption__guard19timing__diagnostics(cues, options);
  let max_start = 0;
  let max_start_index = 0;
  let seen_any = false;
  const _bind = cues.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i < 0 || i >= cues.len) {
        $panic();
      }
      const cue = cues.buf[i];
      const duration = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(cue.end_ms)) - BigInt.asUintN(64, BigInt(cue.start_ms)));
      if (cue.start_ms < 0) {
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, _M0FP28krisl99920moon__caption__guard10diagnostic(cue.index, 0, "negative_start", "cue starts before 0ms"));
      }
      if (BigInt.asIntN(64, duration) <= BigInt.asIntN(64, 0n)) {
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, _M0FP28krisl99920moon__caption__guard10diagnostic(cue.index, 0, "non_positive_duration", "cue ends at or before it starts"));
      } else {
        if (BigInt.asIntN(64, duration) < BigInt.asIntN(64, BigInt.asUintN(64, BigInt(options.min_duration_ms)))) {
          const _tmp$2 = cue.index;
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "on screen for ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGlE(_string_builder, duration);
          const _p$2 = "ms, below ";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, options.min_duration_ms);
          const _p$3 = "ms";
          _string_builder.val = `${_string_builder.val}${_p$3}`;
          _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, _M0FP28krisl99920moon__caption__guard10diagnostic(_tmp$2, 1, "duration_too_short", _string_builder.val));
        }
        if (BigInt.asIntN(64, duration) > BigInt.asIntN(64, BigInt.asUintN(64, BigInt(options.max_duration_ms)))) {
          const _tmp$2 = cue.index;
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "on screen for ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGlE(_string_builder, duration);
          const _p$2 = "ms, above ";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, options.max_duration_ms);
          const _p$3 = "ms";
          _string_builder.val = `${_string_builder.val}${_p$3}`;
          _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, _M0FP28krisl99920moon__caption__guard10diagnostic(_tmp$2, 1, "duration_too_long", _string_builder.val));
        }
        const chars = _M0FP28krisl99920moon__caption__guard20visible__char__count(cue.text);
        if (BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(chars)) * 1000n)) > BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(options.max_chars_per_second)) * duration))) {
          const _tmp$2 = cue.index;
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, chars);
          const _p = " visible chars in ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGlE(_string_builder, duration);
          const _p$2 = "ms exceeds ";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, options.max_chars_per_second);
          const _p$3 = " chars/sec";
          _string_builder.val = `${_string_builder.val}${_p$3}`;
          _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, _M0FP28krisl99920moon__caption__guard10diagnostic(_tmp$2, 1, "reading_speed_too_fast", _string_builder.val));
        }
      }
      if (_M0FP28krisl99920moon__caption__guard20visible__char__count(cue.text) === 0) {
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, _M0FP28krisl99920moon__caption__guard10diagnostic(cue.index, 0, "empty_text", "cue has no text"));
      }
      const raw_lines = _M0FP28krisl99920moon__caption__guard12split__lines(cue.text);
      let display_lines = 0;
      const _bind$2 = raw_lines.len;
      const _bind$3 = raw_lines.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$2) {
          const line = _bind$3[_];
          if (_M0FP28krisl99920moon__caption__guard20visible__char__count(line) > 0) {
            display_lines = display_lines + 1 | 0;
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (display_lines > options.max_lines) {
        const _tmp$3 = cue.index;
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, display_lines);
        const _p = " lines, above ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, options.max_lines);
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, _M0FP28krisl99920moon__caption__guard10diagnostic(_tmp$3, 1, "too_many_lines", _string_builder.val));
      }
      const _bind$4 = raw_lines.len;
      let _tmp$3 = 0;
      while (true) {
        const li = _tmp$3;
        if (li < _bind$4) {
          if (li < 0 || li >= raw_lines.len) {
            $panic();
          }
          const line_chars = _M0FP28krisl99920moon__caption__guard20visible__char__count(raw_lines.buf[li]);
          if (line_chars > options.max_line_chars) {
            const _tmp$4 = cue.index;
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "line ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, li + 1 | 0);
            const _p$2 = " has ";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, line_chars);
            const _p$3 = " visible chars, above ";
            _string_builder.val = `${_string_builder.val}${_p$3}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, options.max_line_chars);
            _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, _M0FP28krisl99920moon__caption__guard10diagnostic(_tmp$4, 1, "line_too_long", _string_builder.val));
          }
          _tmp$3 = li + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (i < 0 || i >= timing.len) {
        $panic();
      }
      const _bind$5 = timing.buf[i];
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$6) {
          const d = _bind$7[_];
          _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, d);
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (seen_any && cue.start_ms < max_start) {
        const _tmp$5 = cue.index;
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "starts ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGlE(_string_builder, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(max_start)) - BigInt.asUintN(64, BigInt(cue.start_ms))));
        const _p$2 = "ms before cue ";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, max_start_index);
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, _M0FP28krisl99920moon__caption__guard10diagnostic(_tmp$5, 0, "out_of_order", _string_builder.val));
      }
      if (!seen_any || cue.start_ms > max_start) {
        max_start = cue.start_ms;
        max_start_index = cue.index;
      }
      seen_any = true;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP28krisl99920moon__caption__guard18is__webvtt__header(line) {
  return line === "WEBVTT" || (_M0MPC16string6String11has__prefix(line, _M0FP28krisl99920moon__caption__guard18is__webvtt__headerN6recordS2272) || _M0MPC16string6String11has__prefix(line, _M0FP28krisl99920moon__caption__guard18is__webvtt__headerN6recordS2273));
}
function _M0FP28krisl99920moon__caption__guard16looks__like__ass(lines) {
  let has_events = false;
  let has_script_info = false;
  let has_dialogue = false;
  let vetoed = false;
  const _bind = lines.len;
  const _bind$2 = lines.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const line = _bind$2[_];
      _L: {
        if (line.length === 0 || vetoed) {
          break _L;
        }
        if (_M0FP28krisl99920moon__caption__guard11find__arrow(line) >= 0 || _M0FP28krisl99920moon__caption__guard18is__webvtt__header(line)) {
          if (!has_events && (!has_script_info && !has_dialogue)) {
            vetoed = true;
          }
          break _L;
        }
        const _bind$3 = _M0FP28krisl99920moon__caption__guard18ass__section__name(line);
        let section;
        if (_bind$3 === undefined) {
          section = "";
        } else {
          const _Some = _bind$3;
          const _name = _Some;
          section = _M0FP28krisl99920moon__caption__guard29normalize__ass__section__name(_name);
        }
        if (section === "events") {
          has_events = true;
        } else {
          if (section === "scriptinfo") {
            has_script_info = true;
          } else {
            if (_M0MPC16string6String11has__prefix(_M0FP28krisl99920moon__caption__guard12lower__ascii(line), _M0FP28krisl99920moon__caption__guard16looks__like__assN6recordS2275)) {
              has_dialogue = true;
            }
          }
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return !vetoed && (has_events || has_script_info && has_dialogue);
}
function _M0FP28krisl99920moon__caption__guard10parse__ass(source) {
  const lines = _M0FP28krisl99920moon__caption__guard12split__lines(source);
  const cues = new _M0TPB5ArrayGRP28krisl99920moon__caption__guard3CueE([], 0);
  const issues = new _M0TPB5ArrayGsE([], 0);
  let has_events_section = false;
  const _bind = lines.len;
  const _bind$2 = lines.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const line = _bind$2[_];
      const _bind$3 = _M0FP28krisl99920moon__caption__guard18ass__section__name(line);
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _name = _Some;
        if (_M0FP28krisl99920moon__caption__guard29normalize__ass__section__name(_name) === "events") {
          has_events_section = true;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let format = new _M0TPB5ArrayGsE(["Layer", "Start", "End", "Style", "Name", "MarginL", "MarginR", "MarginV", "Effect", "Text"], 10);
  let format_broken = false;
  let in_events = !has_events_section;
  let in_binary_section = false;
  let saw_dialogue = false;
  const _bind$3 = lines.len;
  let _tmp$2 = 0;
  while (true) {
    const line_no = _tmp$2;
    if (line_no < _bind$3) {
      _L: {
        if (line_no < 0 || line_no >= lines.len) {
          $panic();
        }
        const line = lines.buf[line_no];
        const _bind$4 = _M0FP28krisl99920moon__caption__guard18ass__section__name(line);
        if (_bind$4 === undefined) {
        } else {
          const _Some = _bind$4;
          const _name = _Some;
          const normalized = _M0FP28krisl99920moon__caption__guard29normalize__ass__section__name(_name);
          if (!in_binary_section || _M0FP28krisl99920moon__caption__guard28ass__is__recognised__section(normalized)) {
            in_events = normalized === "events";
            in_binary_section = normalized === "fonts" || normalized === "graphics";
          }
          break _L;
        }
        if (!in_events || line.length === 0) {
          break _L;
        }
        if (_M0FP28krisl99920moon__caption__guard16starts__with__ci(line, "Format:")) {
          const _bind$5 = line.length;
          const _bind$6 = _M0MPC16string6String28unsafe__clamp__start__offset(line, 0, _bind$5, 7);
          const _p = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string6String5split(_M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(line, _bind$6, _bind$5)), _M0FP28krisl99920moon__caption__guard10parse__assN6recordS2291));
          const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGsE(_p.len);
          const _p$3 = _p.len;
          const _p$4 = _p.buf;
          let _tmp$3 = 0;
          while (true) {
            const _p$5 = _tmp$3;
            if (_p$5 < _p$3) {
              const _p$6 = _p$4[_p$5];
              const _p$7 = _M0FP28krisl99920moon__caption__guard10trim__text(_M0MPC16string10StringView9to__owned(_p$6));
              _p$2.buf[_p$5] = _p$7;
              _tmp$3 = _p$5 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          format = _p$2;
          format_broken = _M0FP28krisl99920moon__caption__guard22ass__field__index__any(format, new _M0TPB5ArrayGsE(["start", "starttime"], 2)) < 0 || (_M0FP28krisl99920moon__caption__guard22ass__field__index__any(format, new _M0TPB5ArrayGsE(["end", "endtime"], 2)) < 0 || _M0FP28krisl99920moon__caption__guard17ass__field__index(format, "text") < 0);
          if (format_broken) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$5 = "line ";
            _string_builder.val = `${_string_builder.val}${_p$5}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, line_no + 1 | 0);
            const _p$6 = ": events Format must include Start, End and Text";
            _string_builder.val = `${_string_builder.val}${_p$6}`;
            _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(issues, _string_builder.val);
          }
        } else {
          if (_M0FP28krisl99920moon__caption__guard16starts__with__ci(line, "Comment:")) {
            break _L;
          } else {
            if (_M0FP28krisl99920moon__caption__guard16starts__with__ci(line, "Dialogue:")) {
              saw_dialogue = true;
              if (format_broken) {
                break _L;
              }
              const _bind$5 = line.length;
              const _bind$6 = _M0MPC16string6String28unsafe__clamp__start__offset(line, 0, _bind$5, 9);
              const body = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(line, _bind$6, _bind$5));
              const text_at = _M0FP28krisl99920moon__caption__guard17ass__field__index(format, "text");
              const _bind$7 = _M0FP28krisl99920moon__caption__guard18split__ass__fields(body, format, text_at);
              if (_bind$7 === undefined) {
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p = "line ";
                _string_builder.val = `${_string_builder.val}${_p}`;
                _M0MPB13StringBuilder13write__objectGiE(_string_builder, line_no + 1 | 0);
                const _p$2 = ": Dialogue has too few fields for the Format";
                _string_builder.val = `${_string_builder.val}${_p$2}`;
                _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(issues, _string_builder.val);
              } else {
                const _Some = _bind$7;
                const _fields = _Some;
                const _bind$8 = _M0FP28krisl99920moon__caption__guard22ass__field__index__any(format, new _M0TPB5ArrayGsE(["start", "starttime"], 2));
                if (_bind$8 < 0 || _bind$8 >= _fields.len) {
                  $panic();
                }
                const start = _M0FP28krisl99920moon__caption__guard21parse__ass__timestamp(_fields.buf[_bind$8]);
                const _bind$9 = _M0FP28krisl99920moon__caption__guard22ass__field__index__any(format, new _M0TPB5ArrayGsE(["end", "endtime"], 2));
                if (_bind$9 < 0 || _bind$9 >= _fields.len) {
                  $panic();
                }
                const end = _M0FP28krisl99920moon__caption__guard21parse__ass__timestamp(_fields.buf[_bind$9]);
                _L$2: {
                  _L$3: {
                    if (start === undefined) {
                      break _L$3;
                    } else {
                      const _Some$2 = start;
                      const _start_ms = _Some$2;
                      if (end === undefined) {
                        break _L$3;
                      } else {
                        const _Some$3 = end;
                        const _end_ms = _Some$3;
                        const _tmp$3 = cues.len + 1 | 0;
                        if (text_at < 0 || text_at >= _fields.len) {
                          $panic();
                        }
                        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(cues, new _M0TP28krisl99920moon__caption__guard3Cue(_tmp$3, _start_ms, _end_ms, _M0FP28krisl99920moon__caption__guard16clean__ass__text(_fields.buf[text_at])));
                      }
                    }
                    break _L$2;
                  }
                  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  const _p = "line ";
                  _string_builder.val = `${_string_builder.val}${_p}`;
                  _M0MPB13StringBuilder13write__objectGiE(_string_builder, line_no + 1 | 0);
                  const _p$2 = ": Dialogue has invalid Start/End time";
                  _string_builder.val = `${_string_builder.val}${_p$2}`;
                  _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(issues, _string_builder.val);
                }
              }
            }
          }
        }
        break _L;
      }
      _tmp$2 = line_no + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!saw_dialogue && issues.len === 0) {
    _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(issues, "no Dialogue lines found in [Events] section");
  }
  return new _M0TP28krisl99920moon__caption__guard12ParseOutcome(cues, issues);
}
function _M0FP28krisl99920moon__caption__guard16parse__subtitles(source) {
  const lines = _M0FP28krisl99920moon__caption__guard12split__lines(source);
  if (_M0FP28krisl99920moon__caption__guard16looks__like__ass(lines)) {
    return _M0FP28krisl99920moon__caption__guard10parse__ass(source);
  }
  const cues = new _M0TPB5ArrayGRP28krisl99920moon__caption__guard3CueE([], 0);
  const issues = new _M0TPB5ArrayGsE([], 0);
  let i = 0;
  while (true) {
    let _tmp;
    if (i < lines.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= lines.len) {
        $panic();
      }
      _tmp = lines.buf[_bind].length === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp;
  if (i < lines.len) {
    const _bind = i;
    if (_bind < 0 || _bind >= lines.len) {
      $panic();
    }
    _tmp = _M0MPC16string6String11has__prefix(lines.buf[_bind], _M0FP28krisl99920moon__caption__guard16parse__subtitlesN6recordS2341);
  } else {
    _tmp = false;
  }
  if (_tmp) {
    i = i + 1 | 0;
    while (true) {
      let _tmp$2;
      if (i < lines.len) {
        let _tmp$3;
        const _bind = i;
        if (_bind < 0 || _bind >= lines.len) {
          $panic();
        }
        if (lines.buf[_bind].length > 0) {
          let _tmp$4;
          const _bind$2 = i;
          if (_bind$2 < 0 || _bind$2 >= lines.len) {
            $panic();
          }
          if (_M0MPC16string6String8contains(lines.buf[_bind$2], _M0FP28krisl99920moon__caption__guard16parse__subtitlesN6recordS2342)) {
            const _bind$3 = i;
            if (_bind$3 < 0 || _bind$3 >= lines.len) {
              $panic();
            }
            _tmp$4 = _M0FP28krisl99920moon__caption__guard11find__arrow(lines.buf[_bind$3]) < 0;
          } else {
            _tmp$4 = false;
          }
          _tmp$3 = _tmp$4;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  let block_no = 0;
  while (true) {
    if (i < lines.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= lines.len) {
        $panic();
      }
      if (lines.buf[_bind].length === 0) {
        i = i + 1 | 0;
        continue;
      }
      let _tmp$2;
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= lines.len) {
        $panic();
      }
      if (_M0FP28krisl99920moon__caption__guard20is__vtt__note__start(lines.buf[_bind$2])) {
        _tmp$2 = true;
      } else {
        let _tmp$3;
        const _bind$3 = i;
        if (_bind$3 < 0 || _bind$3 >= lines.len) {
          $panic();
        }
        if (lines.buf[_bind$3] === "STYLE") {
          _tmp$3 = true;
        } else {
          const _bind$4 = i;
          if (_bind$4 < 0 || _bind$4 >= lines.len) {
            $panic();
          }
          _tmp$3 = lines.buf[_bind$4] === "REGION";
        }
        _tmp$2 = _tmp$3;
      }
      if (_tmp$2) {
        while (true) {
          let _tmp$3;
          if (i < lines.len) {
            const _bind$3 = i;
            if (_bind$3 < 0 || _bind$3 >= lines.len) {
              $panic();
            }
            _tmp$3 = lines.buf[_bind$3].length > 0;
          } else {
            _tmp$3 = false;
          }
          if (_tmp$3) {
            i = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        continue;
      }
      block_no = block_no + 1 | 0;
      let timing_at = i;
      const _bind$3 = i;
      if (_bind$3 < 0 || _bind$3 >= lines.len) {
        $panic();
      }
      if (_M0FP28krisl99920moon__caption__guard11find__arrow(lines.buf[_bind$3]) < 0) {
        timing_at = i + 1 | 0;
      }
      let _tmp$3;
      if (timing_at >= lines.len) {
        _tmp$3 = true;
      } else {
        const _bind$4 = timing_at;
        if (_bind$4 < 0 || _bind$4 >= lines.len) {
          $panic();
        }
        _tmp$3 = _M0FP28krisl99920moon__caption__guard11find__arrow(lines.buf[_bind$4]) < 0;
      }
      if (_tmp$3) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "block ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, block_no);
        const _p$2 = ": missing timing line";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(issues, _string_builder.val);
        while (true) {
          let _tmp$4;
          if (i < lines.len) {
            const _bind$4 = i;
            if (_bind$4 < 0 || _bind$4 >= lines.len) {
              $panic();
            }
            _tmp$4 = lines.buf[_bind$4].length > 0;
          } else {
            _tmp$4 = false;
          }
          if (_tmp$4) {
            i = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        continue;
      }
      const _bind$4 = timing_at;
      if (_bind$4 < 0 || _bind$4 >= lines.len) {
        $panic();
      }
      const timing = _M0FP28krisl99920moon__caption__guard19parse__timing__line(lines.buf[_bind$4]);
      i = timing_at + 1 | 0;
      const text_lines = new _M0TPB5ArrayGsE([], 0);
      while (true) {
        let _tmp$4;
        if (i < lines.len) {
          const _bind$5 = i;
          if (_bind$5 < 0 || _bind$5 >= lines.len) {
            $panic();
          }
          _tmp$4 = lines.buf[_bind$5].length > 0;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          if (text_lines.len > 0) {
            const _bind$5 = i;
            if (_bind$5 < 0 || _bind$5 >= lines.len) {
              $panic();
            }
            if (_M0FP28krisl99920moon__caption__guard11find__arrow(lines.buf[_bind$5]) < 0) {
              if ((i + 1 | 0) < lines.len) {
                const _bind$6 = i + 1 | 0;
                if (_bind$6 < 0 || _bind$6 >= lines.len) {
                  $panic();
                }
                if (_M0FP28krisl99920moon__caption__guard11find__arrow(lines.buf[_bind$6]) >= 0) {
                  const _bind$7 = i + 1 | 0;
                  if (_bind$7 < 0 || _bind$7 >= lines.len) {
                    $panic();
                  }
                  const _bind$8 = _M0FP28krisl99920moon__caption__guard19parse__timing__line(lines.buf[_bind$7]);
                  if (_bind$8 === undefined) {
                  } else {
                    break;
                  }
                }
              }
            }
          }
          if (text_lines.len > 0) {
            const _bind$5 = i;
            if (_bind$5 < 0 || _bind$5 >= lines.len) {
              $panic();
            }
            if (_M0FP28krisl99920moon__caption__guard11find__arrow(lines.buf[_bind$5]) >= 0) {
              const _bind$6 = i;
              if (_bind$6 < 0 || _bind$6 >= lines.len) {
                $panic();
              }
              const _bind$7 = _M0FP28krisl99920moon__caption__guard19parse__timing__line(lines.buf[_bind$6]);
              if (_bind$7 === undefined) {
              } else {
                break;
              }
            }
          }
          const _bind$5 = i;
          if (_bind$5 < 0 || _bind$5 >= lines.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(text_lines, lines.buf[_bind$5]);
          i = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (timing === undefined) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "block ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, block_no);
        const _p$2 = ": invalid timestamp";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(issues, _string_builder.val);
      } else {
        const _Some = timing;
        const _x = _Some;
        const _start_ms = _x._0;
        const _end_ms = _x._1;
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(cues, new _M0TP28krisl99920moon__caption__guard3Cue(cues.len + 1 | 0, _start_ms, _end_ms, _M0FP28krisl99920moon__caption__guard11join__lines(text_lines)));
      }
      continue;
    } else {
      break;
    }
  }
  return new _M0TP28krisl99920moon__caption__guard12ParseOutcome(cues, issues);
}
function _M0FP28krisl99920moon__caption__guard5shift(cues, delta_ms) {
  const out = new _M0TPB5ArrayGRP28krisl99920moon__caption__guard3CueE([], 0);
  const _bind = cues.len;
  const _bind$2 = cues.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cue = _bind$2[_];
      const duration = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(cue.end_ms)) - BigInt.asUintN(64, BigInt(cue.start_ms)));
      const desired = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(cue.start_ms)) + BigInt.asUintN(64, BigInt(delta_ms)));
      let hi = BigInt.asUintN(64, _M0FP28krisl99920moon__caption__guard5shiftN7ceilingS2387 - duration);
      if (BigInt.asIntN(64, hi) > BigInt.asIntN(64, _M0FP28krisl99920moon__caption__guard5shiftN7ceilingS2387)) {
        hi = _M0FP28krisl99920moon__caption__guard5shiftN7ceilingS2387;
      }
      if (BigInt.asIntN(64, hi) < BigInt.asIntN(64, 0n)) {
        hi = 0n;
      }
      const start = BigInt.asIntN(64, desired) < BigInt.asIntN(64, 0n) ? 0n : BigInt.asIntN(64, desired) > BigInt.asIntN(64, hi) ? hi : desired;
      const end64 = BigInt.asUintN(64, start + duration);
      const end = BigInt.asIntN(64, end64) < BigInt.asIntN(64, _M0FP28krisl99920moon__caption__guard5shiftN5floorS2388) ? _M0FP28krisl99920moon__caption__guard5shiftN5floorS2388 : BigInt.asIntN(64, end64) > BigInt.asIntN(64, _M0FP28krisl99920moon__caption__guard5shiftN7ceilingS2387) ? _M0FP28krisl99920moon__caption__guard5shiftN7ceilingS2387 : end64;
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, new _M0TP28krisl99920moon__caption__guard3Cue(cue.index, Number(BigInt.asIntN(32, start)) | 0, Number(BigInt.asIntN(32, end)) | 0, cue.text));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP28krisl99920moon__caption__guard11cue__before(a, b) {
  return a.start_ms !== b.start_ms ? a.start_ms < b.start_ms : a.end_ms !== b.end_ms ? a.end_ms < b.end_ms : a.index < b.index;
}
function _M0FP28krisl99920moon__caption__guard31auto__fix__with__report_2einner(cues, options) {
  const min_gap = options.min_gap_ms < 0 ? 0 : options.min_gap_ms;
  const min_duration = options.min_duration_ms < 1 ? 1 : options.min_duration_ms;
  const changes = new _M0TPB5ArrayGsE([], 0);
  const sorted = new _M0TPB5ArrayGRP28krisl99920moon__caption__guard3CueE([], 0);
  const _bind = _M0FP28krisl99920moon__caption__guard18sort__cue__indices(cues, (a, b) => {
    if (a < 0 || a >= cues.len) {
      $panic();
    }
    const _tmp = cues.buf[a];
    if (b < 0 || b >= cues.len) {
      $panic();
    }
    return _M0FP28krisl99920moon__caption__guard11cue__before(_tmp, cues.buf[b]);
  });
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const pos = _bind$3[_];
      if (pos < 0 || pos >= cues.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(sorted, cues.buf[pos]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let reordered = false;
  const _bind$4 = sorted.len;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$4) {
      if (i < 0 || i >= sorted.len) {
        $panic();
      }
      const _tmp$3 = sorted.buf[i].index;
      if (i < 0 || i >= cues.len) {
        $panic();
      }
      if (_tmp$3 !== cues.buf[i].index) {
        reordered = true;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (reordered) {
    _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(changes, "sorted cues by start time");
  }
  const out = new _M0TPB5ArrayGRP28krisl99920moon__caption__guard3CueE([], 0);
  const _bind$5 = sorted.len;
  const _bind$6 = sorted.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$5) {
      const cue = _bind$6[_];
      let start = BigInt.asUintN(64, BigInt(cue.start_ms));
      let end = BigInt.asUintN(64, BigInt(cue.end_ms));
      if (BigInt.asIntN(64, start) < BigInt.asIntN(64, 0n)) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "cue ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, cue.index);
        const _p$2 = ": start clamped from ";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, cue.start_ms);
        const _p$3 = "ms to 0ms (duration preserved)";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(changes, _string_builder.val);
        end = BigInt.asUintN(64, end - start);
        start = 0n;
      }
      if (BigInt.asIntN(64, BigInt.asUintN(64, end - start)) < BigInt.asIntN(64, BigInt.asUintN(64, BigInt(min_duration)))) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "cue ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, cue.index);
        const _p$2 = ": duration extended from ";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGlE(_string_builder, BigInt.asUintN(64, end - start));
        const _p$3 = "ms to ";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, min_duration);
        const _p$4 = "ms";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(changes, _string_builder.val);
        end = BigInt.asUintN(64, start + BigInt.asUintN(64, BigInt(min_duration)));
      }
      if (out.len > 0) {
        const _bind$7 = out.len - 1 | 0;
        if (_bind$7 < 0 || _bind$7 >= out.len) {
          $panic();
        }
        const prev_end = BigInt.asUintN(64, BigInt(out.buf[_bind$7].end_ms));
        const earliest = BigInt.asUintN(64, prev_end + BigInt.asUintN(64, BigInt(min_gap)));
        if (BigInt.asIntN(64, start) < BigInt.asIntN(64, earliest)) {
          const shift_by = BigInt.asUintN(64, earliest - start);
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "cue ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, cue.index);
          const _p$2 = ": shifted later by ";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGlE(_string_builder, shift_by);
          const _p$3 = "ms to clear previous cue and keep ";
          _string_builder.val = `${_string_builder.val}${_p$3}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, min_gap);
          const _p$4 = "ms gap";
          _string_builder.val = `${_string_builder.val}${_p$4}`;
          _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(changes, _string_builder.val);
          start = BigInt.asUintN(64, start + shift_by);
          end = BigInt.asUintN(64, end + shift_by);
        }
      }
      if (BigInt.asIntN(64, end) > BigInt.asIntN(64, _M0FP28krisl99920moon__caption__guard31auto__fix__with__report_2einnerN7ceilingS2405)) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "cue ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, cue.index);
        const _p$2 = ": end saturated at ";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGlE(_string_builder, _M0FP28krisl99920moon__caption__guard31auto__fix__with__report_2einnerN7ceilingS2405);
        const _p$3 = "ms (repair wanted ";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGlE(_string_builder, end);
        const _p$4 = "ms, past the representable range); duration/gap may still violate the limits";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(changes, _string_builder.val);
        end = _M0FP28krisl99920moon__caption__guard31auto__fix__with__report_2einnerN7ceilingS2405;
      }
      if (BigInt.asIntN(64, start) >= BigInt.asIntN(64, end)) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "cue ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, cue.index);
        const _p$2 = ": start pulled back from ";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGlE(_string_builder, start);
        const _p$3 = "ms to ";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGlE(_string_builder, BigInt.asUintN(64, end - 1n));
        const _p$4 = "ms at the representable ceiling to keep a positive duration; it may still overlap the previous cue";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(changes, _string_builder.val);
        start = BigInt.asUintN(64, end - 1n);
      }
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, new _M0TP28krisl99920moon__caption__guard3Cue(out.len + 1 | 0, Number(BigInt.asIntN(32, start)) | 0, Number(BigInt.asIntN(32, end)) | 0, cue.text));
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP28krisl99920moon__caption__guard10FixOutcome(out, changes);
}
function _M0FP28krisl99920moon__caption__guard15is__break__char(c) {
  return _M0FP28krisl99920moon__caption__guard13is__qc__space(c) || (c === 65292 || (c === 12290 || (c === 65281 || (c === 65311 || (c === 65307 || (c === 65306 || (c === 12289 || (c === 44 || (c === 46 || (c === 33 || (c === 63 || (c === 59 || c === 58))))))))))));
}
function _M0FP28krisl99920moon__caption__guard15trim__qc__space(s) {
  const chars = _M0MPC16string6String9to__array(s);
  let lo = 0;
  let hi = chars.len;
  while (true) {
    let _tmp;
    if (lo < hi) {
      const _bind = lo;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp = _M0FP28krisl99920moon__caption__guard13is__qc__space(chars.buf[_bind]);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      lo = lo + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (hi > lo) {
      const _bind = hi - 1 | 0;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp = _M0FP28krisl99920moon__caption__guard13is__qc__space(chars.buf[_bind]);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      hi = hi - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return lo >= hi ? "" : _M0FP28krisl99920moon__caption__guard12chars__slice(chars, lo, hi);
}
function _M0FP28krisl99920moon__caption__guard15wrap__one__line(line, max_chars) {
  const visible = _M0FP28krisl99920moon__caption__guard13visible__text(line);
  if (_M0FP28krisl99920moon__caption__guard20visible__char__count(line) <= max_chars) {
    return new _M0TPB5ArrayGsE([line], 1);
  }
  const chars = _M0MPC16string6String9to__array(visible);
  const n = chars.len;
  const prefix = new _M0TPB5ArrayGiE([0], 1);
  let prev_zwj = false;
  let ri_pending = false;
  let prev_cp = -1;
  let count = 0;
  const _bind = chars.len;
  const _bind$2 = chars.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const c = _bind$2[_];
      if (_M0FP28krisl99920moon__caption__guard13is__qc__space(c)) {
        prev_zwj = false;
        ri_pending = false;
        prev_cp = -1;
      } else {
        const cp = c;
        const is_ri = cp >= 127462 && cp <= 127487;
        const jamo_join = prev_cp >= 4352 && (prev_cp <= 4447 && (cp >= 4448 && cp <= 4607)) || prev_cp >= 4448 && (prev_cp <= 4519 && (cp >= 4520 && cp <= 4607));
        if (prev_zwj) {
          prev_zwj = cp === 8205;
          ri_pending = false;
        } else {
          if (_M0FP28krisl99920moon__caption__guard20is__grapheme__extend(cp) && (count > 0 && prev_cp >= 0)) {
            prev_zwj = cp === 8205;
            ri_pending = false;
          } else {
            if (is_ri && ri_pending) {
              ri_pending = false;
            } else {
              if (jamo_join) {
                ri_pending = false;
              } else {
                count = count + 1 | 0;
                ri_pending = is_ri;
                prev_zwj = cp === 8205;
              }
            }
          }
        }
        prev_cp = cp;
      }
      _M0MPC15array5Array4pushGiE(prefix, count);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = new _M0TPB5ArrayGsE([], 0);
  let start = 0;
  while (true) {
    if (start < n) {
      while (true) {
        let _tmp$2;
        if (start < n) {
          const _bind$3 = start;
          if (_bind$3 < 0 || _bind$3 >= chars.len) {
            $panic();
          }
          _tmp$2 = _M0FP28krisl99920moon__caption__guard13is__qc__space(chars.buf[_bind$3]);
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          start = start + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (start >= n) {
        break;
      }
      let end = start;
      while (true) {
        let _tmp$2;
        if (end < n) {
          const _bind$3 = end + 1 | 0;
          if (_bind$3 < 0 || _bind$3 >= prefix.len) {
            $panic();
          }
          const _tmp$3 = prefix.buf[_bind$3];
          const _bind$4 = start;
          if (_bind$4 < 0 || _bind$4 >= prefix.len) {
            $panic();
          }
          _tmp$2 = (_tmp$3 - prefix.buf[_bind$4] | 0) <= max_chars;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          end = end + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (end === start) {
        end = start + 1 | 0;
      }
      if (end >= n) {
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, _M0FP28krisl99920moon__caption__guard15trim__qc__space(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, start, n)));
        break;
      }
      let cut = end;
      let probe = end - 1 | 0;
      while (true) {
        if (probe > start) {
          let _tmp$2;
          const _bind$3 = probe;
          if (_bind$3 < 0 || _bind$3 >= chars.len) {
            $panic();
          }
          if (_M0FP28krisl99920moon__caption__guard15is__break__char(chars.buf[_bind$3])) {
            const _bind$4 = probe + 1 | 0;
            if (_bind$4 < 0 || _bind$4 >= prefix.len) {
              $panic();
            }
            const _tmp$3 = prefix.buf[_bind$4];
            const _bind$5 = start;
            if (_bind$5 < 0 || _bind$5 >= prefix.len) {
              $panic();
            }
            _tmp$2 = (Math.imul(_tmp$3 - prefix.buf[_bind$5] | 0, 2) | 0) >= max_chars;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            let _tmp$3;
            const _bind$4 = probe;
            if (_bind$4 < 0 || _bind$4 >= chars.len) {
              $panic();
            }
            if (_M0FP28krisl99920moon__caption__guard13is__qc__space(chars.buf[_bind$4])) {
              _tmp$3 = probe;
            } else {
              _tmp$3 = probe + 1 | 0;
            }
            cut = _tmp$3;
            break;
          }
          probe = probe - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$2;
      if (cut < n) {
        let _tmp$3;
        const _bind$3 = cut;
        if (_bind$3 < 0 || _bind$3 >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind$3] === 12290) {
          _tmp$3 = true;
        } else {
          let _tmp$4;
          const _bind$4 = cut;
          if (_bind$4 < 0 || _bind$4 >= chars.len) {
            $panic();
          }
          if (chars.buf[_bind$4] === 65292) {
            _tmp$4 = true;
          } else {
            let _tmp$5;
            const _bind$5 = cut;
            if (_bind$5 < 0 || _bind$5 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$5] === 65281) {
              _tmp$5 = true;
            } else {
              let _tmp$6;
              const _bind$6 = cut;
              if (_bind$6 < 0 || _bind$6 >= chars.len) {
                $panic();
              }
              if (chars.buf[_bind$6] === 65311) {
                _tmp$6 = true;
              } else {
                let _tmp$7;
                const _bind$7 = cut;
                if (_bind$7 < 0 || _bind$7 >= chars.len) {
                  $panic();
                }
                if (chars.buf[_bind$7] === 12289) {
                  _tmp$7 = true;
                } else {
                  let _tmp$8;
                  const _bind$8 = cut;
                  if (_bind$8 < 0 || _bind$8 >= chars.len) {
                    $panic();
                  }
                  if (chars.buf[_bind$8] === 65307) {
                    _tmp$8 = true;
                  } else {
                    const _bind$9 = cut;
                    if (_bind$9 < 0 || _bind$9 >= chars.len) {
                      $panic();
                    }
                    _tmp$8 = chars.buf[_bind$9] === 65306;
                  }
                  _tmp$7 = _tmp$8;
                }
                _tmp$6 = _tmp$7;
              }
              _tmp$5 = _tmp$6;
            }
            _tmp$4 = _tmp$5;
          }
          _tmp$3 = _tmp$4;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        const _bind$3 = cut + 1 | 0;
        if (_bind$3 < 0 || _bind$3 >= prefix.len) {
          $panic();
        }
        const _tmp$3 = prefix.buf[_bind$3];
        const _bind$4 = start;
        if (_bind$4 < 0 || _bind$4 >= prefix.len) {
          $panic();
        }
        if ((_tmp$3 - prefix.buf[_bind$4] | 0) <= max_chars) {
          cut = cut + 1 | 0;
        } else {
          if (cut > (start + 1 | 0)) {
            cut = cut - 1 | 0;
          }
        }
      }
      while (true) {
        let _tmp$3;
        if (cut > (start + 1 | 0)) {
          let _tmp$4;
          if (cut < n) {
            let _tmp$5;
            const _bind$3 = cut;
            if (_bind$3 < 0 || _bind$3 >= chars.len) {
              $panic();
            }
            if (!_M0FP28krisl99920moon__caption__guard13is__qc__space(chars.buf[_bind$3])) {
              const _bind$4 = cut + 1 | 0;
              if (_bind$4 < 0 || _bind$4 >= prefix.len) {
                $panic();
              }
              const _tmp$6 = prefix.buf[_bind$4];
              const _bind$5 = cut;
              if (_bind$5 < 0 || _bind$5 >= prefix.len) {
                $panic();
              }
              _tmp$5 = _tmp$6 === prefix.buf[_bind$5];
            } else {
              _tmp$5 = false;
            }
            _tmp$4 = _tmp$5;
          } else {
            _tmp$4 = false;
          }
          _tmp$3 = _tmp$4;
        } else {
          _tmp$3 = false;
        }
        if (_tmp$3) {
          cut = cut - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, _M0FP28krisl99920moon__caption__guard15trim__qc__space(_M0FP28krisl99920moon__caption__guard12chars__slice(chars, start, cut)));
      start = cut;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP28krisl99920moon__caption__guard19wrap__lines_2einner(cues, options) {
  const max_chars = options.max_line_chars < 4 ? 4 : options.max_line_chars;
  const changes = new _M0TPB5ArrayGsE([], 0);
  const out = new _M0TPB5ArrayGRP28krisl99920moon__caption__guard3CueE([], 0);
  const _bind = cues.len;
  const _bind$2 = cues.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cue = _bind$2[_];
      const wrapped = new _M0TPB5ArrayGsE([], 0);
      const _bind$3 = _M0FP28krisl99920moon__caption__guard12split__lines(cue.text);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$4) {
          const line = _bind$5[_$2];
          const _bind$6 = _M0FP28krisl99920moon__caption__guard15wrap__one__line(line, max_chars);
          const _bind$7 = _bind$6.len;
          const _bind$8 = _bind$6.buf;
          let _tmp$3 = 0;
          while (true) {
            const _$3 = _tmp$3;
            if (_$3 < _bind$7) {
              const segment = _bind$8[_$3];
              _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(wrapped, segment);
              _tmp$3 = _$3 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const text = _M0FP28krisl99920moon__caption__guard11join__lines(wrapped);
      const _p = cue.text;
      if (!(text === _p)) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "cue ";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, cue.index);
        const _p$3 = ": re-wrapped to ";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, wrapped.len);
        const _p$4 = " line(s) of at most ";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, max_chars);
        const _p$5 = " visible chars";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(changes, _string_builder.val);
      }
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, new _M0TP28krisl99920moon__caption__guard3Cue(cue.index, cue.start_ms, cue.end_ms, text));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP28krisl99920moon__caption__guard10FixOutcome(out, changes);
}
function _M0FP28krisl99920moon__caption__guard35extend__for__reading__speed_2einner(cues, options) {
  const max_cps = options.max_chars_per_second < 1 ? 1 : options.max_chars_per_second;
  const min_gap = options.min_gap_ms < 0 ? 0 : options.min_gap_ms;
  const sorted_starts = new _M0TPB5ArrayGiE([], 0);
  const _bind = _M0FP28krisl99920moon__caption__guard21cue__order__by__start(cues);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const pos = _bind$3[_];
      if (pos < 0 || pos >= cues.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGiE(sorted_starts, cues.buf[pos].start_ms);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const changes = new _M0TPB5ArrayGsE([], 0);
  const out = new _M0TPB5ArrayGRP28krisl99920moon__caption__guard3CueE([], 0);
  const _bind$4 = cues.len;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$4) {
      if (i < 0 || i >= cues.len) {
        $panic();
      }
      const cue = cues.buf[i];
      const duration = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(cue.end_ms)) - BigInt.asUintN(64, BigInt(cue.start_ms)));
      const chars = _M0FP28krisl99920moon__caption__guard20visible__char__count(cue.text);
      const _tmp$3 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(chars)) * 1000n) + BigInt.asUintN(64, BigInt(max_cps))) - 1n);
      const _tmp$4 = BigInt.asUintN(64, BigInt(max_cps));
      if (_tmp$4 === 0n) {
        $panic();
      }
      const needed = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, _tmp$4));
      let end = cue.end_ms;
      if (BigInt.asIntN(64, needed) > BigInt.asIntN(64, duration) && chars > 0) {
        let limit = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(cue.start_ms)) + BigInt.asUintN(64, BigInt(options.max_duration_ms)));
        let lo = 0;
        let hi = sorted_starts.len;
        while (true) {
          if (lo < hi) {
            const mid = lo + ((hi - lo | 0) / 2 | 0) | 0;
            if (mid < 0 || mid >= sorted_starts.len) {
              $panic();
            }
            if (sorted_starts.buf[mid] <= cue.start_ms) {
              lo = mid + 1 | 0;
            } else {
              hi = mid;
            }
            continue;
          } else {
            break;
          }
        }
        if (lo < sorted_starts.len) {
          const _bind$5 = lo;
          if (_bind$5 < 0 || _bind$5 >= sorted_starts.len) {
            $panic();
          }
          const gap_limit = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(sorted_starts.buf[_bind$5])) - BigInt.asUintN(64, BigInt(min_gap)));
          if (BigInt.asIntN(64, gap_limit) < BigInt.asIntN(64, limit)) {
            limit = gap_limit;
          }
        }
        if (BigInt.asIntN(64, limit) > BigInt.asIntN(64, _M0FP28krisl99920moon__caption__guard35extend__for__reading__speed_2einnerN7ceilingS2522)) {
          limit = _M0FP28krisl99920moon__caption__guard35extend__for__reading__speed_2einnerN7ceilingS2522;
        }
        if (BigInt.asIntN(64, limit) < BigInt.asIntN(64, BigInt.asUintN(64, BigInt(cue.end_ms)))) {
          limit = BigInt.asUintN(64, BigInt(cue.end_ms));
        }
        const target = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(cue.start_ms)) + needed);
        const new_end = BigInt.asIntN(64, target) < BigInt.asIntN(64, limit) ? target : limit;
        end = Number(BigInt.asIntN(32, new_end)) | 0;
        if (end > cue.end_ms) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "cue ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, cue.index);
          const _p$2 = ": extended by ";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGlE(_string_builder, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(end)) - BigInt.asUintN(64, BigInt(cue.end_ms))));
          const _p$3 = "ms for reading speed (";
          _string_builder.val = `${_string_builder.val}${_p$3}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, chars);
          const _p$4 = " chars needs ";
          _string_builder.val = `${_string_builder.val}${_p$4}`;
          _M0MPB13StringBuilder13write__objectGlE(_string_builder, needed);
          const _p$5 = "ms at ";
          _string_builder.val = `${_string_builder.val}${_p$5}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, max_cps);
          const _p$6 = " chars/sec)";
          _string_builder.val = `${_string_builder.val}${_p$6}`;
          _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(changes, _string_builder.val);
        }
        if (BigInt.asIntN(64, new_end) < BigInt.asIntN(64, target)) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "cue ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, cue.index);
          const _p$2 = ": still too fast at the limit (";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGlE(_string_builder, BigInt.asUintN(64, new_end - BigInt.asUintN(64, BigInt(cue.start_ms))));
          const _p$3 = "ms of ";
          _string_builder.val = `${_string_builder.val}${_p$3}`;
          _M0MPB13StringBuilder13write__objectGlE(_string_builder, needed);
          const _p$4 = "ms needed); shorten the text or move the next cue";
          _string_builder.val = `${_string_builder.val}${_p$4}`;
          _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(changes, _string_builder.val);
        }
      }
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, new _M0TP28krisl99920moon__caption__guard3Cue(cue.index, cue.start_ms, end, cue.text));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP28krisl99920moon__caption__guard10FixOutcome(out, changes);
}
function _M0FP28krisl99920moon__caption__guard13scale__timingN5scaleS2555(numerator, denominator, ms) {
  if (ms <= 0) {
    return 0;
  } else {
    const _tmp = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(ms)) * BigInt.asUintN(64, BigInt(numerator))) + BigInt.asUintN(64, BigInt(denominator / 2 | 0)));
    const _tmp$2 = BigInt.asUintN(64, BigInt(denominator));
    if (_tmp$2 === 0n) {
      $panic();
    }
    const scaled = BigInt.asUintN(64, BigInt.asIntN(64, _tmp) / BigInt.asIntN(64, _tmp$2));
    return BigInt.asIntN(64, scaled) > BigInt.asIntN(64, 2147483647n) ? 2147483647 : Number(BigInt.asIntN(32, scaled)) | 0;
  }
}
function _M0FP28krisl99920moon__caption__guard13scale__timing(cues, numerator, denominator) {
  if (numerator <= 0 || denominator <= 0) {
    return cues;
  }
  const out = new _M0TPB5ArrayGRP28krisl99920moon__caption__guard3CueE([], 0);
  const _bind = cues.len;
  const _bind$2 = cues.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cue = _bind$2[_];
      let start = _M0FP28krisl99920moon__caption__guard13scale__timingN5scaleS2555(numerator, denominator, cue.start_ms);
      let end = _M0FP28krisl99920moon__caption__guard13scale__timingN5scaleS2555(numerator, denominator, cue.end_ms);
      if (cue.end_ms > cue.start_ms && end <= start) {
        if (start >= 2147483647) {
          start = 2147483646;
          end = 2147483647;
        } else {
          end = start + 1 | 0;
        }
      }
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, new _M0TP28krisl99920moon__caption__guard3Cue(cue.index, start, end, cue.text));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP28krisl99920moon__caption__guard13strip__markup(cues) {
  const changes = new _M0TPB5ArrayGsE([], 0);
  const out = new _M0TPB5ArrayGRP28krisl99920moon__caption__guard3CueE([], 0);
  const _bind = cues.len;
  const _bind$2 = cues.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cue = _bind$2[_];
      const kept = new _M0TPB5ArrayGsE([], 0);
      const _bind$3 = _M0FP28krisl99920moon__caption__guard12split__lines(_M0FP28krisl99920moon__caption__guard13visible__text(cue.text));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$4) {
          const line = _bind$5[_$2];
          if (_M0FP28krisl99920moon__caption__guard20visible__char__count(line) > 0) {
            _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(kept, _M0FP28krisl99920moon__caption__guard15trim__qc__space(line));
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const text = _M0FP28krisl99920moon__caption__guard11join__lines(kept);
      const _p = cue.text;
      if (!(text === _p)) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "cue ";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, cue.index);
        const _p$3 = ": markup stripped";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(changes, _string_builder.val);
      }
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, new _M0TP28krisl99920moon__caption__guard3Cue(cue.index, cue.start_ms, cue.end_ms, text));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP28krisl99920moon__caption__guard10FixOutcome(out, changes);
}
function _M0FP28krisl99920moon__caption__guard19remove__empty__cues(cues) {
  const changes = new _M0TPB5ArrayGsE([], 0);
  const out = new _M0TPB5ArrayGRP28krisl99920moon__caption__guard3CueE([], 0);
  const _bind = cues.len;
  const _bind$2 = cues.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cue = _bind$2[_];
      if (_M0FP28krisl99920moon__caption__guard20visible__char__count(cue.text) === 0) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "cue ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, cue.index);
        const _p$2 = ": removed (no visible text)";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(changes, _string_builder.val);
      } else {
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(out, new _M0TP28krisl99920moon__caption__guard3Cue(out.len + 1 | 0, cue.start_ms, cue.end_ms, cue.text));
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP28krisl99920moon__caption__guard10FixOutcome(out, changes);
}
function _M0FP28krisl99920moon__caption__guard24ass__document__raw__text(raw_text) {
  const chars = _M0MPC16string6String9to__array(raw_text);
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = 0;
  while (true) {
    if (i < chars.len) {
      let _tmp;
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] === 13) {
        _tmp = true;
      } else {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        _tmp = chars.buf[_bind$2] === 10;
      }
      if (_tmp) {
        const _p = "\\N";
        out.val = `${out.val}${_p}`;
        let _tmp$2;
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind$2] === 13) {
          let _tmp$3;
          if ((i + 1 | 0) < chars.len) {
            const _bind$3 = i + 1 | 0;
            if (_bind$3 < 0 || _bind$3 >= chars.len) {
              $panic();
            }
            _tmp$3 = chars.buf[_bind$3] === 10;
          } else {
            _tmp$3 = false;
          }
          _tmp$2 = _tmp$3;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          i = i + 1 | 0;
        }
      } else {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        _M0IPB13StringBuilderPB6Logger11write__char(out, chars.buf[_bind$2]);
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard17to__ass__document(doc) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = doc.extra_sections;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const section = _bind$3[_];
      if (section.name.length === 0 && section.lines.len > 0) {
        const _bind$4 = section.lines;
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$5) {
            const line = _bind$6[_$2];
            const _p = `${line}\n`;
            out.val = `${out.val}${_p}`;
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p = "\n";
        out.val = `${out.val}${_p}`;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p = "[Script Info]\n";
  out.val = `${out.val}${_p}`;
  if (doc.title.length > 0) {
    const _p$2 = `Title: ${doc.title}\n`;
    out.val = `${out.val}${_p$2}`;
  }
  const _p$2 = "ScriptType: v4.00+\n";
  out.val = `${out.val}${_p$2}`;
  const _bind$4 = doc.script_info;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const line = _bind$6[_];
      const _p$3 = `${line}\n`;
      out.val = `${out.val}${_p$3}`;
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (doc.play_res_x !== 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$3 = "PlayResX: ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, doc.play_res_x);
    const _p$4 = "\n";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    const _p$5 = _string_builder.val;
    out.val = `${out.val}${_p$5}`;
  }
  if (doc.play_res_y !== 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$3 = "PlayResY: ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, doc.play_res_y);
    const _p$4 = "\n";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    const _p$5 = _string_builder.val;
    out.val = `${out.val}${_p$5}`;
  }
  const _p$3 = "\n[V4+ Styles]\n";
  out.val = `${out.val}${_p$3}`;
  const _p$4 = "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n";
  out.val = `${out.val}${_p$4}`;
  const _bind$7 = doc.styles;
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$8) {
      const style = _bind$9[_];
      const _p$5 = `${_M0FP28krisl99920moon__caption__guard18format__ass__style(style)}\n`;
      out.val = `${out.val}${_p$5}`;
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$10 = doc.other_styles;
  const _bind$11 = _bind$10.len;
  const _bind$12 = _bind$10.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$11) {
      const line = _bind$12[_];
      const _p$5 = `${line}\n`;
      out.val = `${out.val}${_p$5}`;
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$13 = doc.extra_sections;
  const _bind$14 = _bind$13.len;
  const _bind$15 = _bind$13.buf;
  let _tmp$5 = 0;
  while (true) {
    const _ = _tmp$5;
    if (_ < _bind$14) {
      const section = _bind$15[_];
      if (section.name.length > 0 && !section.after_events) {
        const _p$5 = `\n[${section.name}]\n`;
        out.val = `${out.val}${_p$5}`;
        const _bind$16 = section.lines;
        const _bind$17 = _bind$16.len;
        const _bind$18 = _bind$16.buf;
        let _tmp$6 = 0;
        while (true) {
          const _$2 = _tmp$6;
          if (_$2 < _bind$17) {
            const line = _bind$18[_$2];
            const _p$6 = `${line}\n`;
            out.val = `${out.val}${_p$6}`;
            _tmp$6 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      _tmp$5 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$5 = "\n[Events]\n";
  out.val = `${out.val}${_p$5}`;
  const _p$6 = "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n";
  out.val = `${out.val}${_p$6}`;
  const _bind$16 = doc.events;
  const _bind$17 = _bind$16.len;
  const _bind$18 = _bind$16.buf;
  let _tmp$6 = 0;
  while (true) {
    const _ = _tmp$6;
    if (_ < _bind$17) {
      const event = _bind$18[_];
      const kind = event.is_comment ? "Comment: " : "Dialogue: ";
      const _p$7 = `${kind}${_M0MPC13int3Int18to__string_2einner(event.layer, 10)},${_M0FP28krisl99920moon__caption__guard22format__ass__timestamp(event.start_ms)},${_M0FP28krisl99920moon__caption__guard22format__ass__timestamp(event.end_ms)},${event.style},${event.name},${_M0MPC13int3Int18to__string_2einner(event.margin_l, 10)},${_M0MPC13int3Int18to__string_2einner(event.margin_r, 10)},${_M0MPC13int3Int18to__string_2einner(event.margin_v, 10)},${event.effect},${_M0FP28krisl99920moon__caption__guard24ass__document__raw__text(event.raw_text)}\n`;
      out.val = `${out.val}${_p$7}`;
      _tmp$6 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$19 = doc.other_events;
  const _bind$20 = _bind$19.len;
  const _bind$21 = _bind$19.buf;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$20) {
      const line = _bind$21[_];
      const _p$7 = `${line}\n`;
      out.val = `${out.val}${_p$7}`;
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$22 = doc.extra_sections;
  const _bind$23 = _bind$22.len;
  const _bind$24 = _bind$22.buf;
  let _tmp$8 = 0;
  while (true) {
    const _ = _tmp$8;
    if (_ < _bind$23) {
      const section = _bind$24[_];
      if (section.name.length > 0 && section.after_events) {
        const _p$7 = `\n[${section.name}]\n`;
        out.val = `${out.val}${_p$7}`;
        const _bind$25 = section.lines;
        const _bind$26 = _bind$25.len;
        const _bind$27 = _bind$25.buf;
        let _tmp$9 = 0;
        while (true) {
          const _$2 = _tmp$9;
          if (_$2 < _bind$26) {
            const line = _bind$27[_$2];
            const _p$8 = `${line}\n`;
            out.val = `${out.val}${_p$8}`;
            _tmp$9 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      _tmp$8 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard17to__vtt__document(doc) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  if (doc.header.length > 0) {
    const _p = `WEBVTT ${doc.header}\n`;
    out.val = `${out.val}${_p}`;
  } else {
    const _p = "WEBVTT\n";
    out.val = `${out.val}${_p}`;
  }
  const _bind = doc.metadata;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const line = _bind$3[_];
      const _p = `${line}\n`;
      out.val = `${out.val}${_p}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p = "\n";
  out.val = `${out.val}${_p}`;
  const _bind$4 = doc.styles;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const body = _bind$6[_];
      const _p$2 = `STYLE\n${body}\n\n`;
      out.val = `${out.val}${_p$2}`;
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$7 = doc.regions;
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$8) {
      const region = _bind$9[_];
      const _p$2 = `REGION\n${region.raw}\n\n`;
      out.val = `${out.val}${_p$2}`;
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$10 = doc.notes;
  const _bind$11 = _bind$10.len;
  const _bind$12 = _bind$10.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$11) {
      const body = _bind$12[_];
      if (body.length === 0) {
        const _p$2 = "NOTE\n\n";
        out.val = `${out.val}${_p$2}`;
      } else {
        const _p$2 = `NOTE\n${body}\n\n`;
        out.val = `${out.val}${_p$2}`;
      }
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$13 = doc.cues;
  const _bind$14 = _bind$13.len;
  const _bind$15 = _bind$13.buf;
  let _tmp$5 = 0;
  while (true) {
    const _ = _tmp$5;
    if (_ < _bind$14) {
      const cue = _bind$15[_];
      if (cue.identifier.length > 0) {
        const _p$2 = `${cue.identifier}\n`;
        out.val = `${out.val}${_p$2}`;
      }
      const _p$2 = `${_M0FP28krisl99920moon__caption__guard25format__timestamp_2einner(cue.start_ms, true)} --> ${_M0FP28krisl99920moon__caption__guard25format__timestamp_2einner(cue.end_ms, true)}`;
      out.val = `${out.val}${_p$2}`;
      const settings = _M0FP28krisl99920moon__caption__guard26format__vtt__cue__settings(cue.settings);
      if (settings.length > 0) {
        const _p$3 = ` ${settings}`;
        out.val = `${out.val}${_p$3}`;
      }
      const _p$3 = `\n${cue.text}\n\n`;
      out.val = `${out.val}${_p$3}`;
      _tmp$5 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard17to__srt__detailed(outcome) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = outcome.cues;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const cue = _bind$3[_];
      const number = cue.source_index > 0 ? cue.source_index : cue.index;
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
      const _p = "\n";
      _string_builder.val = `${_string_builder.val}${_p}`;
      const _p$2 = _string_builder.val;
      out.val = `${out.val}${_p$2}`;
      const _p$3 = `${_M0FP28krisl99920moon__caption__guard25format__timestamp_2einner(cue.start_ms, false)} --> ${_M0FP28krisl99920moon__caption__guard25format__timestamp_2einner(cue.end_ms, false)}`;
      out.val = `${out.val}${_p$3}`;
      const _bind$4 = cue.coordinates;
      if (_bind$4 === undefined) {
      } else {
        const _Some = _bind$4;
        const _coords = _Some;
        const _p$4 = ` ${_M0FP28krisl99920moon__caption__guard24format__srt__coordinates(_coords)}`;
        out.val = `${out.val}${_p$4}`;
      }
      const _p$4 = `\n${cue.text}\n\n`;
      out.val = `${out.val}${_p$4}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP28krisl99920moon__caption__guard14detect__format(source) {
  const lines = _M0FP28krisl99920moon__caption__guard12split__lines(source);
  let has_timing = false;
  let first_content = "";
  let has_events = false;
  let has_script_info = false;
  let has_dialogue = false;
  let ass_vetoed = false;
  const _bind = lines.len;
  const _bind$2 = lines.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const line = _bind$2[_];
      _L: {
        if (line.length === 0) {
          break _L;
        }
        if (first_content.length === 0) {
          first_content = line;
        }
        const arrow = _M0FP28krisl99920moon__caption__guard11find__arrow(line) >= 0;
        if (arrow) {
          has_timing = true;
        }
        if (!ass_vetoed) {
          if (arrow || _M0FP28krisl99920moon__caption__guard18is__webvtt__header(line)) {
            if (!has_events && (!has_script_info && !has_dialogue)) {
              ass_vetoed = true;
            }
          } else {
            const _bind$3 = _M0FP28krisl99920moon__caption__guard18ass__section__name(line);
            let section;
            if (_bind$3 === undefined) {
              section = "";
            } else {
              const _Some = _bind$3;
              const _name = _Some;
              section = _M0FP28krisl99920moon__caption__guard29normalize__ass__section__name(_name);
            }
            if (section === "events") {
              has_events = true;
            } else {
              if (section === "scriptinfo") {
                has_script_info = true;
              } else {
                if (_M0MPC16string6String11has__prefix(_M0FP28krisl99920moon__caption__guard12lower__ascii(line), _M0FP28krisl99920moon__caption__guard14detect__formatN6recordS2724)) {
                  has_dialogue = true;
                }
              }
            }
          }
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return !ass_vetoed && (has_events || has_script_info && has_dialogue) ? "ass" : _M0FP28krisl99920moon__caption__guard18is__webvtt__header(first_content) ? "vtt" : has_timing ? "srt" : "unknown";
}
function _M0FP28krisl99920moon__caption__guard5stats(cues) {
  let first_start = 0;
  let last_end = 0;
  let on_screen = 0n;
  let chars_total = 0n;
  let timed_chars = 0n;
  let max_cps_x10 = 0;
  const _bind = cues.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i < 0 || i >= cues.len) {
        $panic();
      }
      const cue = cues.buf[i];
      if (i === 0 || cue.start_ms < first_start) {
        first_start = cue.start_ms;
      }
      if (i === 0 || cue.end_ms > last_end) {
        last_end = cue.end_ms;
      }
      const duration = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(cue.end_ms)) - BigInt.asUintN(64, BigInt(cue.start_ms)));
      const chars = _M0FP28krisl99920moon__caption__guard20visible__char__count(cue.text);
      chars_total = BigInt.asUintN(64, chars_total + BigInt.asUintN(64, BigInt(chars)));
      if (BigInt.asIntN(64, duration) > BigInt.asIntN(64, 0n)) {
        on_screen = BigInt.asUintN(64, on_screen + duration);
        timed_chars = BigInt.asUintN(64, timed_chars + BigInt.asUintN(64, BigInt(chars)));
        const _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(chars)) * 10000n);
        if (duration === 0n) {
          $panic();
        }
        const cps64 = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$2) / BigInt.asIntN(64, duration));
        const cps_x10 = BigInt.asIntN(64, cps64) > BigInt.asIntN(64, 2147483647n) ? 2147483647 : Number(BigInt.asIntN(32, cps64)) | 0;
        if (cps_x10 > max_cps_x10) {
          max_cps_x10 = cps_x10;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let avg64;
  if (BigInt.asIntN(64, on_screen) > BigInt.asIntN(64, 0n)) {
    const _tmp$2 = BigInt.asUintN(64, timed_chars * 10000n);
    const _tmp$3 = on_screen;
    if (_tmp$3 === 0n) {
      $panic();
    }
    avg64 = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$2) / BigInt.asIntN(64, _tmp$3));
  } else {
    avg64 = 0n;
  }
  const _tmp$2 = cues.len;
  const _tmp$3 = first_start;
  const _tmp$4 = last_end;
  const _p = on_screen;
  const _tmp$5 = BigInt.asIntN(64, _p) > BigInt.asIntN(64, 2147483647n) ? 2147483647 : Number(BigInt.asIntN(32, _p)) | 0;
  const _p$2 = chars_total;
  return new _M0TP28krisl99920moon__caption__guard13SubtitleStats(_tmp$2, _tmp$3, _tmp$4, _tmp$5, BigInt.asIntN(64, _p$2) > BigInt.asIntN(64, 2147483647n) ? 2147483647 : Number(BigInt.asIntN(32, _p$2)) | 0, BigInt.asIntN(64, avg64) > BigInt.asIntN(64, 2147483647n) ? 2147483647 : Number(BigInt.asIntN(32, avg64)) | 0, max_cps_x10);
}
function _M0FP28krisl99920moon__caption__guard12align__check(primary, secondary) {
  const used = new _M0TPB5ArrayGbE([], 0);
  const _bind = secondary.len;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      _M0MPC15array5Array4pushGbE(used, false);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const missing = new _M0TPB5ArrayGiE([], 0);
  let matched = 0;
  let both_sorted = true;
  const _bind$2 = primary.len;
  let _tmp$2 = 1;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$2) {
      if (i < 0 || i >= primary.len) {
        $panic();
      }
      const _tmp$3 = primary.buf[i].start_ms;
      const _bind$3 = i - 1 | 0;
      if (_bind$3 < 0 || _bind$3 >= primary.len) {
        $panic();
      }
      if (_tmp$3 < primary.buf[_bind$3].start_ms) {
        both_sorted = false;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$3 = secondary.len;
  let _tmp$3 = 1;
  while (true) {
    const i = _tmp$3;
    if (i < _bind$3) {
      if (i < 0 || i >= secondary.len) {
        $panic();
      }
      const _tmp$4 = secondary.buf[i].start_ms;
      const _bind$4 = i - 1 | 0;
      if (_bind$4 < 0 || _bind$4 >= secondary.len) {
        $panic();
      }
      if (_tmp$4 < secondary.buf[_bind$4].start_ms) {
        both_sorted = false;
      }
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (both_sorted) {
    let j = 0;
    const _bind$4 = primary.len;
    const _bind$5 = primary.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$4) {
        const cue = _bind$5[_];
        while (true) {
          let _tmp$5;
          if (j < secondary.len) {
            const _bind$6 = j;
            if (_bind$6 < 0 || _bind$6 >= secondary.len) {
              $panic();
            }
            _tmp$5 = secondary.buf[_bind$6].end_ms <= cue.start_ms;
          } else {
            _tmp$5 = false;
          }
          if (_tmp$5) {
            j = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        let _tmp$5;
        if (j < secondary.len) {
          const _bind$6 = j;
          if (_bind$6 < 0 || _bind$6 >= secondary.len) {
            $panic();
          }
          _tmp$5 = secondary.buf[_bind$6].start_ms < cue.end_ms;
        } else {
          _tmp$5 = false;
        }
        if (_tmp$5) {
          const _bind$6 = j;
          if (_bind$6 < 0 || _bind$6 >= used.len) {
            $panic();
          }
          used.buf[_bind$6] = true;
          matched = matched + 1 | 0;
          j = j + 1 | 0;
        } else {
          _M0MPC15array5Array4pushGiE(missing, cue.index);
        }
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const extra = new _M0TPB5ArrayGiE([], 0);
    const _bind$6 = secondary.len;
    let _tmp$5 = 0;
    while (true) {
      const k = _tmp$5;
      if (k < _bind$6) {
        if (k < 0 || k >= used.len) {
          $panic();
        }
        if (!used.buf[k]) {
          if (k < 0 || k >= secondary.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGiE(extra, secondary.buf[k].index);
        }
        _tmp$5 = k + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0TP28krisl99920moon__caption__guard16AlignmentOutcome(matched, missing, extra);
  }
  const _bind$4 = primary.len;
  const _bind$5 = primary.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$4) {
      const cue = _bind$5[_];
      let found = -1;
      const _bind$6 = secondary.len;
      let _tmp$5 = 0;
      while (true) {
        const j = _tmp$5;
        if (j < _bind$6) {
          if (j < 0 || j >= secondary.len) {
            $panic();
          }
          const other = secondary.buf[j];
          let _tmp$6;
          if (j < 0 || j >= used.len) {
            $panic();
          }
          if (!used.buf[j]) {
            _tmp$6 = other.start_ms < cue.end_ms && cue.start_ms < other.end_ms;
          } else {
            _tmp$6 = false;
          }
          if (_tmp$6) {
            found = j;
            break;
          }
          _tmp$5 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (found >= 0) {
        const _bind$7 = found;
        if (_bind$7 < 0 || _bind$7 >= used.len) {
          $panic();
        }
        used.buf[_bind$7] = true;
        matched = matched + 1 | 0;
      } else {
        _M0MPC15array5Array4pushGiE(missing, cue.index);
      }
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const extra = new _M0TPB5ArrayGiE([], 0);
  const _bind$6 = secondary.len;
  let _tmp$5 = 0;
  while (true) {
    const j = _tmp$5;
    if (j < _bind$6) {
      if (j < 0 || j >= used.len) {
        $panic();
      }
      if (!used.buf[j]) {
        if (j < 0 || j >= secondary.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGiE(extra, secondary.buf[j].index);
      }
      _tmp$5 = j + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP28krisl99920moon__caption__guard16AlignmentOutcome(matched, missing, extra);
}
function _M0FP28krisl99920moon__caption__guard17alignment__report(outcome) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "matched cues: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, outcome.matched);
  const _p$2 = "\n";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  const _p$3 = _string_builder.val;
  out.val = `${out.val}${_p$3}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$4 = "missing in secondary: ";
  _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, outcome.missing_in_secondary.len);
  const _p$5 = _string_builder$2.val;
  out.val = `${out.val}${_p$5}`;
  if (outcome.missing_in_secondary.len > 0) {
    const _p$6 = " (cue";
    out.val = `${out.val}${_p$6}`;
    const _bind = outcome.missing_in_secondary;
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const index = _bind$3[_];
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$7 = " ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, index);
        const _p$8 = _string_builder$3.val;
        out.val = `${out.val}${_p$8}`;
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$7 = ")";
    out.val = `${out.val}${_p$7}`;
  }
  const _p$6 = "\n";
  out.val = `${out.val}${_p$6}`;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$7 = "extra in secondary: ";
  _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, outcome.extra_in_secondary.len);
  const _p$8 = _string_builder$3.val;
  out.val = `${out.val}${_p$8}`;
  if (outcome.extra_in_secondary.len > 0) {
    const _p$9 = " (cue";
    out.val = `${out.val}${_p$9}`;
    const _bind = outcome.extra_in_secondary;
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const index = _bind$3[_];
        const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$10 = " ";
        _string_builder$4.val = `${_string_builder$4.val}${_p$10}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, index);
        const _p$11 = _string_builder$4.val;
        out.val = `${out.val}${_p$11}`;
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$10 = ")";
    out.val = `${out.val}${_p$10}`;
  }
  const _p$9 = "\n";
  out.val = `${out.val}${_p$9}`;
  return out.val;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge10int__array(items) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(out, 91);
  const _bind = items.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      if (i < 0 || i >= items.len) {
        $panic();
      }
      const _p = _M0MPC13int3Int18to__string_2einner(items.buf[i], 10);
      out.val = `${out.val}${_p}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(out, 93);
  return out.val;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge10hex__digit(n) {
  return n < 10 ? 48 + n | 0 : (97 + n | 0) - 10 | 0;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge3esc(s) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 34: {
          const _p = "\\\"";
          out.val = `${out.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          out.val = `${out.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          out.val = `${out.val}${_p$3}`;
          break;
        }
        case 13: {
          const _p$4 = "\\r";
          out.val = `${out.val}${_p$4}`;
          break;
        }
        case 9: {
          const _p$5 = "\\t";
          out.val = `${out.val}${_p$5}`;
          break;
        }
        default: {
          if (_decoded_char < 32) {
            const _p$6 = "\\u00";
            out.val = `${out.val}${_p$6}`;
            _M0IPB13StringBuilderPB6Logger11write__char(out, _M0FP48krisl99920moon__caption__guard3web6bridge10hex__digit(_decoded_char / 16 | 0));
            _M0IPB13StringBuilderPB6Logger11write__char(out, _M0FP48krisl99920moon__caption__guard3web6bridge10hex__digit(_decoded_char % 16 | 0));
          } else {
            _M0IPB13StringBuilderPB6Logger11write__char(out, _decoded_char);
          }
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge1q(s) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "\"";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP48krisl99920moon__caption__guard3web6bridge3esc(s));
  const _p$2 = "\"";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  return _string_builder.val;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge5align(primary_text, secondary_text) {
  const primary = _M0FP28krisl99920moon__caption__guard16parse__subtitles(primary_text);
  const secondary = _M0FP28krisl99920moon__caption__guard16parse__subtitles(secondary_text);
  const result = _M0FP28krisl99920moon__caption__guard12align__check(primary.cues, secondary.cues);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "\"matched\":";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, result.matched);
  const _p$2 = ",";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  const _tmp = _string_builder.val;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$3 = "\"missing\":";
  _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP48krisl99920moon__caption__guard3web6bridge10int__array(result.missing_in_secondary));
  const _p$4 = ",";
  _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
  const _tmp$2 = _string_builder$2.val;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$5 = "\"extra\":";
  _string_builder$3.val = `${_string_builder$3.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP48krisl99920moon__caption__guard3web6bridge10int__array(result.extra_in_secondary));
  const _p$6 = ",";
  _string_builder$3.val = `${_string_builder$3.val}${_p$6}`;
  const _tmp$3 = _string_builder$3.val;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$7 = "\"primaryCount\":";
  _string_builder$4.val = `${_string_builder$4.val}${_p$7}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, primary.cues.len);
  const _p$8 = ",";
  _string_builder$4.val = `${_string_builder$4.val}${_p$8}`;
  const _tmp$4 = _string_builder$4.val;
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$9 = "\"secondaryCount\":";
  _string_builder$5.val = `${_string_builder$5.val}${_p$9}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, secondary.cues.len);
  const _p$10 = ",";
  _string_builder$5.val = `${_string_builder$5.val}${_p$10}`;
  const _tmp$5 = _string_builder$5.val;
  const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$11 = "\"primaryFormat\":";
  _string_builder$6.val = `${_string_builder$6.val}${_p$11}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard14detect__format(primary_text)));
  const _p$12 = ",";
  _string_builder$6.val = `${_string_builder$6.val}${_p$12}`;
  const _tmp$6 = _string_builder$6.val;
  const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$13 = "\"secondaryFormat\":";
  _string_builder$7.val = `${_string_builder$7.val}${_p$13}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard14detect__format(secondary_text)));
  const _p$14 = ",";
  _string_builder$7.val = `${_string_builder$7.val}${_p$14}`;
  const _tmp$7 = _string_builder$7.val;
  const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$15 = "\"report\":";
  _string_builder$8.val = `${_string_builder$8.val}${_p$15}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard17alignment__report(result)));
  const _p$16 = "}";
  _string_builder$8.val = `${_string_builder$8.val}${_p$16}`;
  return `{${_tmp}${_tmp$2}${_tmp$3}${_tmp$4}${_tmp$5}${_tmp$6}${_tmp$7}${_string_builder$8.val}`;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge15count__severity(diags, want_error) {
  let n = 0;
  const _bind = diags.len;
  const _bind$2 = diags.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      const _bind$3 = d.severity;
      let is_error;
      if (_bind$3 === 0) {
        is_error = true;
      } else {
        is_error = false;
      }
      if (is_error === want_error) {
        n = n + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return n;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge10cues__json(cues) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(out, 91);
  const _bind = cues.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i < 0 || i >= cues.len) {
        $panic();
      }
      const cue = cues.buf[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      const duration = cue.end_ms - cue.start_ms | 0;
      const visible = _M0FP28krisl99920moon__caption__guard20visible__char__count(cue.text);
      const cps_x10 = duration > 0 ? (Math.imul(visible, 10000) | 0) / duration | 0 : 0;
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "{\"index\":";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, cue.index);
      const _p$2 = ",\"start\":";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, cue.start_ms);
      const _p$3 = ",\"end\":";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, cue.end_ms);
      const _p$4 = ",";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      const _tmp$2 = _string_builder.val;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$5 = "\"startLabel\":";
      _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard25format__timestamp_2einner(cue.start_ms, false)));
      const _p$6 = ",";
      _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
      const _tmp$3 = _string_builder$2.val;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$7 = "\"endLabel\":";
      _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard25format__timestamp_2einner(cue.end_ms, false)));
      const _p$8 = ",";
      _string_builder$3.val = `${_string_builder$3.val}${_p$8}`;
      const _tmp$4 = _string_builder$3.val;
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$9 = "\"duration\":";
      _string_builder$4.val = `${_string_builder$4.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, duration);
      const _p$10 = ",\"visible\":";
      _string_builder$4.val = `${_string_builder$4.val}${_p$10}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, visible);
      const _p$11 = ",\"cpsX10\":";
      _string_builder$4.val = `${_string_builder$4.val}${_p$11}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, cps_x10);
      const _p$12 = ",";
      _string_builder$4.val = `${_string_builder$4.val}${_p$12}`;
      const _tmp$5 = _string_builder$4.val;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$13 = "\"text\":";
      _string_builder$5.val = `${_string_builder$5.val}${_p$13}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP48krisl99920moon__caption__guard3web6bridge1q(cue.text));
      const _p$14 = ",\"visibleText\":";
      _string_builder$5.val = `${_string_builder$5.val}${_p$14}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard13visible__text(cue.text)));
      const _p$15 = "}";
      _string_builder$5.val = `${_string_builder$5.val}${_p$15}`;
      const _p$16 = `${_tmp$2}${_tmp$3}${_tmp$4}${_tmp$5}${_string_builder$5.val}`;
      out.val = `${out.val}${_p$16}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(out, 93);
  return out.val;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge11diags__json(diags) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(out, 91);
  const _bind = diags.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i < 0 || i >= diags.len) {
        $panic();
      }
      const d = diags.buf[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      const _bind$2 = d.severity;
      let severity;
      if (_bind$2 === 0) {
        severity = "error";
      } else {
        severity = "warning";
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "{\"cue\":";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, d.cue_index);
      const _p$2 = ",\"severity\":";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP48krisl99920moon__caption__guard3web6bridge1q(severity));
      const _p$3 = ",";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      const _tmp$2 = _string_builder.val;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$4 = "\"code\":";
      _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP48krisl99920moon__caption__guard3web6bridge1q(d.code));
      const _p$5 = ",\"message\":";
      _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP48krisl99920moon__caption__guard3web6bridge1q(d.message));
      const _p$6 = "}";
      _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
      const _p$7 = `${_tmp$2}${_string_builder$2.val}`;
      out.val = `${out.val}${_p$7}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(out, 93);
  return out.val;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge9has__flag(flags_csv, name) {
  const _it = _M0MPC16string6String5split(flags_csv, _M0FP48krisl99920moon__caption__guard3web6bridge9has__flagN6recordS2892);
  while (true) {
    const _bind = _M0MPB4Iter4nextGRPC16string10StringViewE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _part = _Some;
      if (_M0MPC16string10StringView9to__owned(_part) === name) {
        return true;
      }
      continue;
    }
  }
  return false;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge10parse__int(raw) {
  const chars = _M0MPC16string6String9to__array(raw);
  if (chars.len === 0) {
    return undefined;
  }
  let i = 0;
  let sign = 1;
  if (0 >= chars.len) {
    $panic();
  }
  if (chars.buf[0] === 45) {
    sign = -1;
    i = 1;
  } else {
    if (0 >= chars.len) {
      $panic();
    }
    if (chars.buf[0] === 43) {
      i = 1;
    }
  }
  if (i >= chars.len) {
    return undefined;
  }
  let value = 0;
  while (true) {
    if (i < chars.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (!_M0MPC14char4Char16is__ascii__digit(chars.buf[_bind])) {
        return undefined;
      }
      const _tmp = Math.imul(value, 10) | 0;
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= chars.len) {
        $panic();
      }
      value = _tmp + (chars.buf[_bind$2] - 48 | 0) | 0;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return Math.imul(sign, value) | 0;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge18options__from__csv(csv) {
  const parts = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string6String5split(csv, _M0FP48krisl99920moon__caption__guard3web6bridge18options__from__csvN6recordS2908));
  if (parts.len !== 6) {
    return _M0MP28krisl99920moon__caption__guard9QcOptions7defaultN6recordS1008;
  }
  const values = new _M0TPB5ArrayGiE([], 0);
  const _bind = parts.len;
  const _bind$2 = parts.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const part = _bind$2[_];
      const _bind$3 = _M0FP48krisl99920moon__caption__guard3web6bridge10parse__int(_M0MPC16string10StringView9to__owned(part));
      if (_bind$3 === undefined) {
        return _M0MP28krisl99920moon__caption__guard9QcOptions7defaultN6recordS1008;
      } else {
        const _Some = _bind$3;
        const _v = _Some;
        _M0MPC15array5Array4pushGiE(values, _v);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (0 >= values.len) {
    $panic();
  }
  const _tmp$2 = values.buf[0];
  if (1 >= values.len) {
    $panic();
  }
  const _tmp$3 = values.buf[1];
  if (2 >= values.len) {
    $panic();
  }
  const _tmp$4 = values.buf[2];
  if (3 >= values.len) {
    $panic();
  }
  const _tmp$5 = values.buf[3];
  if (4 >= values.len) {
    $panic();
  }
  const _tmp$6 = values.buf[4];
  if (5 >= values.len) {
    $panic();
  }
  return new _M0TP28krisl99920moon__caption__guard9QcOptions(_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, values.buf[5]);
}
function _M0FP48krisl99920moon__caption__guard3web6bridge15preserved__json(text) {
  const format = _M0FP28krisl99920moon__caption__guard14detect__format(text);
  let rendered;
  switch (format) {
    case "ass": {
      rendered = _M0FP28krisl99920moon__caption__guard17to__ass__document(_M0FP28krisl99920moon__caption__guard20parse__ass__document(text));
      break;
    }
    case "vtt": {
      rendered = _M0FP28krisl99920moon__caption__guard17to__vtt__document(_M0FP28krisl99920moon__caption__guard20parse__vtt__document(text));
      break;
    }
    case "srt": {
      rendered = _M0FP28krisl99920moon__caption__guard17to__srt__detailed(_M0FP28krisl99920moon__caption__guard20parse__srt__detailed(text));
      break;
    }
    default: {
      rendered = "";
    }
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"format\":";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP48krisl99920moon__caption__guard3web6bridge1q(format));
  const _p$2 = ",\"text\":";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP48krisl99920moon__caption__guard3web6bridge1q(rendered));
  const _p$3 = "}";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  return _string_builder.val;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge13renders__json(cues) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"srt\":";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard7to__srt(cues)));
  const _p$2 = ",\"vtt\":";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard7to__vtt(cues)));
  const _p$3 = ",";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  const _tmp = _string_builder.val;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$4 = "\"ass\":";
  _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard15to__ass_2einner(cues, "MoonCaptionGuard")));
  const _p$5 = "}";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  return `${_tmp}${_string_builder$2.val}`;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge11join__parts(parts) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = parts.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      if (i < 0 || i >= parts.len) {
        $panic();
      }
      const _p = parts.buf[i];
      out.val = `${out.val}${_p}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge10str__array(items) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(out, 91);
  const _bind = items.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      if (i < 0 || i >= items.len) {
        $panic();
      }
      const _p = _M0FP48krisl99920moon__caption__guard3web6bridge1q(items.buf[i]);
      out.val = `${out.val}${_p}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(out, 93);
  return out.val;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge15ass__spec__json(text) {
  const doc = _M0FP28krisl99920moon__caption__guard20parse__ass__document(text);
  const styles = new _M0TPB5ArrayGsE([], 0);
  const _bind = doc.styles;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const style = _bind$3[_];
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "{\"name\":";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP48krisl99920moon__caption__guard3web6bridge1q(style.name));
      const _p$2 = ",\"fontName\":";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP48krisl99920moon__caption__guard3web6bridge1q(style.font_name));
      const _p$3 = ",";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      const _tmp$2 = _string_builder.val;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$4 = "\"fontSizeX100\":";
      _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, style.font_size_x100);
      const _p$5 = ",";
      _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
      const _tmp$3 = _string_builder$2.val;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$6 = "\"primaryColour\":";
      _string_builder$3.val = `${_string_builder$3.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP48krisl99920moon__caption__guard3web6bridge1q(style.primary_colour));
      const _p$7 = ",";
      _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
      const _tmp$4 = _string_builder$3.val;
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$8 = "\"secondaryColour\":";
      _string_builder$4.val = `${_string_builder$4.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP48krisl99920moon__caption__guard3web6bridge1q(style.secondary_colour));
      const _p$9 = ",";
      _string_builder$4.val = `${_string_builder$4.val}${_p$9}`;
      const _tmp$5 = _string_builder$4.val;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$10 = "\"outlineColour\":";
      _string_builder$5.val = `${_string_builder$5.val}${_p$10}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP48krisl99920moon__caption__guard3web6bridge1q(style.outline_colour));
      const _p$11 = ",";
      _string_builder$5.val = `${_string_builder$5.val}${_p$11}`;
      const _tmp$6 = _string_builder$5.val;
      const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$12 = "\"backColour\":";
      _string_builder$6.val = `${_string_builder$6.val}${_p$12}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP48krisl99920moon__caption__guard3web6bridge1q(style.back_colour));
      const _p$13 = ",";
      _string_builder$6.val = `${_string_builder$6.val}${_p$13}`;
      const _tmp$7 = _string_builder$6.val;
      const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$14 = "\"bold\":";
      _string_builder$7.val = `${_string_builder$7.val}${_p$14}`;
      const _p$15 = style.bold;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _p$15 ? "true" : "false");
      const _p$16 = ",\"italic\":";
      _string_builder$7.val = `${_string_builder$7.val}${_p$16}`;
      const _p$17 = style.italic;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _p$17 ? "true" : "false");
      const _p$18 = ",";
      _string_builder$7.val = `${_string_builder$7.val}${_p$18}`;
      const _tmp$8 = _string_builder$7.val;
      const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$19 = "\"underline\":";
      _string_builder$8.val = `${_string_builder$8.val}${_p$19}`;
      const _p$20 = style.underline;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _p$20 ? "true" : "false");
      const _p$21 = ",";
      _string_builder$8.val = `${_string_builder$8.val}${_p$21}`;
      const _tmp$9 = _string_builder$8.val;
      const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$22 = "\"strikeOut\":";
      _string_builder$9.val = `${_string_builder$9.val}${_p$22}`;
      const _p$23 = style.strike_out;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _p$23 ? "true" : "false");
      const _p$24 = ",";
      _string_builder$9.val = `${_string_builder$9.val}${_p$24}`;
      const _tmp$10 = _string_builder$9.val;
      const _string_builder$10 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$25 = "\"scaleX\":";
      _string_builder$10.val = `${_string_builder$10.val}${_p$25}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$10, style.scale_x_x100);
      const _p$26 = ",\"scaleY\":";
      _string_builder$10.val = `${_string_builder$10.val}${_p$26}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$10, style.scale_y_x100);
      const _p$27 = ",";
      _string_builder$10.val = `${_string_builder$10.val}${_p$27}`;
      const _tmp$11 = _string_builder$10.val;
      const _string_builder$11 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$28 = "\"borderStyle\":";
      _string_builder$11.val = `${_string_builder$11.val}${_p$28}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$11, style.border_style);
      const _p$29 = ",";
      _string_builder$11.val = `${_string_builder$11.val}${_p$29}`;
      const _tmp$12 = _string_builder$11.val;
      const _string_builder$12 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$30 = "\"outlineX100\":";
      _string_builder$12.val = `${_string_builder$12.val}${_p$30}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$12, style.outline_x100);
      const _p$31 = ",";
      _string_builder$12.val = `${_string_builder$12.val}${_p$31}`;
      const _tmp$13 = _string_builder$12.val;
      const _string_builder$13 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$32 = "\"shadowX100\":";
      _string_builder$13.val = `${_string_builder$13.val}${_p$32}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$13, style.shadow_x100);
      const _p$33 = ",";
      _string_builder$13.val = `${_string_builder$13.val}${_p$33}`;
      const _tmp$14 = _string_builder$13.val;
      const _string_builder$14 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$34 = "\"alignment\":";
      _string_builder$14.val = `${_string_builder$14.val}${_p$34}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$14, style.alignment);
      const _p$35 = ",\"marginL\":";
      _string_builder$14.val = `${_string_builder$14.val}${_p$35}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$14, style.margin_l);
      const _p$36 = ",";
      _string_builder$14.val = `${_string_builder$14.val}${_p$36}`;
      const _tmp$15 = _string_builder$14.val;
      const _string_builder$15 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$37 = "\"marginR\":";
      _string_builder$15.val = `${_string_builder$15.val}${_p$37}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$15, style.margin_r);
      const _p$38 = ",\"marginV\":";
      _string_builder$15.val = `${_string_builder$15.val}${_p$38}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$15, style.margin_v);
      const _p$39 = ",";
      _string_builder$15.val = `${_string_builder$15.val}${_p$39}`;
      const _tmp$16 = _string_builder$15.val;
      const _string_builder$16 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$40 = "\"line\":";
      _string_builder$16.val = `${_string_builder$16.val}${_p$40}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$16, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard18format__ass__style(style)));
      const _p$41 = "}";
      _string_builder$16.val = `${_string_builder$16.val}${_p$41}`;
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(styles, `${_tmp$2}${_tmp$3}${_tmp$4}${_tmp$5}${_tmp$6}${_tmp$7}${_tmp$8}${_tmp$9}${_tmp$10}${_tmp$11}${_tmp$12}${_tmp$13}${_tmp$14}${_tmp$15}${_tmp$16}${_string_builder$16.val}`);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const events = new _M0TPB5ArrayGsE([], 0);
  const _bind$4 = doc.events;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const event = _bind$6[_];
      const raws = new _M0TPB5ArrayGsE([], 0);
      const _bind$7 = event.overrides;
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$3 = 0;
      while (true) {
        const _$2 = _tmp$3;
        if (_$2 < _bind$8) {
          const tag = _bind$9[_$2];
          _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(raws, tag.raw);
          _tmp$3 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "{\"index\":";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, event.index);
      const _p$2 = ",\"layer\":";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, event.layer);
      const _p$3 = ",";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      const _tmp$4 = _string_builder.val;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$4 = "\"startLabel\":";
      _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard25format__timestamp_2einner(event.start_ms, false)));
      const _p$5 = ",";
      _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
      const _tmp$5 = _string_builder$2.val;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$6 = "\"endLabel\":";
      _string_builder$3.val = `${_string_builder$3.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard25format__timestamp_2einner(event.end_ms, false)));
      const _p$7 = ",";
      _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
      const _tmp$6 = _string_builder$3.val;
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$8 = "\"style\":";
      _string_builder$4.val = `${_string_builder$4.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP48krisl99920moon__caption__guard3web6bridge1q(event.style));
      const _p$9 = ",\"name\":";
      _string_builder$4.val = `${_string_builder$4.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP48krisl99920moon__caption__guard3web6bridge1q(event.name));
      const _p$10 = ",";
      _string_builder$4.val = `${_string_builder$4.val}${_p$10}`;
      const _tmp$7 = _string_builder$4.val;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$11 = "\"effect\":";
      _string_builder$5.val = `${_string_builder$5.val}${_p$11}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP48krisl99920moon__caption__guard3web6bridge1q(event.effect));
      const _p$12 = ",\"comment\":";
      _string_builder$5.val = `${_string_builder$5.val}${_p$12}`;
      const _p$13 = event.is_comment;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _p$13 ? "true" : "false");
      const _p$14 = ",";
      _string_builder$5.val = `${_string_builder$5.val}${_p$14}`;
      const _tmp$8 = _string_builder$5.val;
      const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$15 = "\"marginL\":";
      _string_builder$6.val = `${_string_builder$6.val}${_p$15}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, event.margin_l);
      const _p$16 = ",\"marginR\":";
      _string_builder$6.val = `${_string_builder$6.val}${_p$16}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, event.margin_r);
      const _p$17 = ",";
      _string_builder$6.val = `${_string_builder$6.val}${_p$17}`;
      const _tmp$9 = _string_builder$6.val;
      const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$18 = "\"marginV\":";
      _string_builder$7.val = `${_string_builder$7.val}${_p$18}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$7, event.margin_v);
      const _p$19 = ",";
      _string_builder$7.val = `${_string_builder$7.val}${_p$19}`;
      const _tmp$10 = _string_builder$7.val;
      const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$20 = "\"overrides\":";
      _string_builder$8.val = `${_string_builder$8.val}${_p$20}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP48krisl99920moon__caption__guard3web6bridge10str__array(raws));
      const _p$21 = ",\"text\":";
      _string_builder$8.val = `${_string_builder$8.val}${_p$21}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP48krisl99920moon__caption__guard3web6bridge1q(event.text));
      const _p$22 = ",";
      _string_builder$8.val = `${_string_builder$8.val}${_p$22}`;
      const _tmp$11 = _string_builder$8.val;
      const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$23 = "\"rawText\":";
      _string_builder$9.val = `${_string_builder$9.val}${_p$23}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP48krisl99920moon__caption__guard3web6bridge1q(event.raw_text));
      const _p$24 = "}";
      _string_builder$9.val = `${_string_builder$9.val}${_p$24}`;
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(events, `${_tmp$4}${_tmp$5}${_tmp$6}${_tmp$7}${_tmp$8}${_tmp$9}${_tmp$10}${_tmp$11}${_string_builder$9.val}`);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"kind\":\"ass\",\"title\":";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP48krisl99920moon__caption__guard3web6bridge1q(doc.title));
  const _p$2 = ",";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  const _tmp$3 = _string_builder.val;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$3 = "\"playResX\":";
  _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, doc.play_res_x);
  const _p$4 = ",\"playResY\":";
  _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, doc.play_res_y);
  const _p$5 = ",";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  const _tmp$4 = _string_builder$2.val;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$6 = "\"scriptInfo\":";
  _string_builder$3.val = `${_string_builder$3.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP48krisl99920moon__caption__guard3web6bridge10str__array(doc.script_info));
  const _p$7 = ",";
  _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
  const _tmp$5 = _string_builder$3.val;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$8 = "\"otherEvents\":";
  _string_builder$4.val = `${_string_builder$4.val}${_p$8}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP48krisl99920moon__caption__guard3web6bridge10str__array(doc.other_events));
  const _p$9 = ",";
  _string_builder$4.val = `${_string_builder$4.val}${_p$9}`;
  const _tmp$6 = _string_builder$4.val;
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$10 = "\"styles\":[";
  _string_builder$5.val = `${_string_builder$5.val}${_p$10}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP48krisl99920moon__caption__guard3web6bridge11join__parts(styles));
  const _p$11 = "],\"events\":[";
  _string_builder$5.val = `${_string_builder$5.val}${_p$11}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP48krisl99920moon__caption__guard3web6bridge11join__parts(events));
  const _p$12 = "],";
  _string_builder$5.val = `${_string_builder$5.val}${_p$12}`;
  const _tmp$7 = _string_builder$5.val;
  const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$13 = "\"issues\":";
  _string_builder$6.val = `${_string_builder$6.val}${_p$13}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP48krisl99920moon__caption__guard3web6bridge10str__array(doc.issues));
  const _p$14 = "}";
  _string_builder$6.val = `${_string_builder$6.val}${_p$14}`;
  return `${_tmp$3}${_tmp$4}${_tmp$5}${_tmp$6}${_tmp$7}${_string_builder$6.val}`;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge15srt__spec__json(text) {
  const outcome = _M0FP28krisl99920moon__caption__guard20parse__srt__detailed(text);
  const cues = new _M0TPB5ArrayGsE([], 0);
  const _bind = outcome.cues;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const cue = _bind$3[_];
      const _bind$4 = cue.coordinates;
      let coords;
      if (_bind$4 === undefined) {
        coords = "";
      } else {
        const _Some = _bind$4;
        const _c = _Some;
        coords = _M0FP28krisl99920moon__caption__guard24format__srt__coordinates(_c);
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "{\"index\":";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, cue.index);
      const _p$2 = ",\"sourceIndex\":";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, cue.source_index);
      const _p$3 = ",";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      const _tmp$2 = _string_builder.val;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$4 = "\"startLabel\":";
      _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard25format__timestamp_2einner(cue.start_ms, false)));
      const _p$5 = ",";
      _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
      const _tmp$3 = _string_builder$2.val;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$6 = "\"endLabel\":";
      _string_builder$3.val = `${_string_builder$3.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard25format__timestamp_2einner(cue.end_ms, false)));
      const _p$7 = ",";
      _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
      const _tmp$4 = _string_builder$3.val;
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$8 = "\"coordinates\":";
      _string_builder$4.val = `${_string_builder$4.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP48krisl99920moon__caption__guard3web6bridge1q(coords));
      const _p$9 = ",\"text\":";
      _string_builder$4.val = `${_string_builder$4.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP48krisl99920moon__caption__guard3web6bridge1q(cue.text));
      const _p$10 = "}";
      _string_builder$4.val = `${_string_builder$4.val}${_p$10}`;
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(cues, `${_tmp$2}${_tmp$3}${_tmp$4}${_string_builder$4.val}`);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"kind\":\"srt\",\"cues\":[";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP48krisl99920moon__caption__guard3web6bridge11join__parts(cues));
  const _p$2 = "],";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  const _tmp$2 = _string_builder.val;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$3 = "\"issues\":";
  _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP48krisl99920moon__caption__guard3web6bridge10str__array(outcome.issues));
  const _p$4 = "}";
  _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
  return `${_tmp$2}${_string_builder$2.val}`;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge14opt__int__json(value) {
  if (value === undefined) {
    return "null";
  } else {
    const _Some = value;
    const _v = _Some;
    return _M0MPC13int3Int18to__string_2einner(_v, 10);
  }
}
function _M0FP48krisl99920moon__caption__guard3web6bridge15vtt__spec__json(text) {
  const doc = _M0FP28krisl99920moon__caption__guard20parse__vtt__document(text);
  const cues = new _M0TPB5ArrayGsE([], 0);
  const _bind = doc.cues;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const cue = _bind$3[_];
      const s = cue.settings;
      const voices = new _M0TPB5ArrayGsE([], 0);
      const _bind$4 = cue.voices;
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$5) {
          const voice = _bind$6[_$2];
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "{\"voice\":";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP48krisl99920moon__caption__guard3web6bridge1q(voice.voice));
          const _p$2 = ",\"classes\":";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP48krisl99920moon__caption__guard3web6bridge10str__array(voice.classes));
          const _p$3 = ",";
          _string_builder.val = `${_string_builder.val}${_p$3}`;
          const _tmp$3 = _string_builder.val;
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$4 = "\"text\":";
          _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP48krisl99920moon__caption__guard3web6bridge1q(voice.text));
          const _p$5 = "}";
          _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
          _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(voices, `${_tmp$3}${_string_builder$2.val}`);
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const labels = new _M0TPB5ArrayGsE([], 0);
      const _bind$7 = cue.timestamps;
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$3 = 0;
      while (true) {
        const _$2 = _tmp$3;
        if (_$2 < _bind$8) {
          const ts = _bind$9[_$2];
          _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(labels, _M0FP28krisl99920moon__caption__guard25format__timestamp_2einner(ts, true));
          _tmp$3 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "{\"index\":";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, cue.index);
      const _p$2 = ",\"identifier\":";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP48krisl99920moon__caption__guard3web6bridge1q(cue.identifier));
      const _p$3 = ",";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      const _tmp$4 = _string_builder.val;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$4 = "\"startLabel\":";
      _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard25format__timestamp_2einner(cue.start_ms, true)));
      const _p$5 = ",";
      _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
      const _tmp$5 = _string_builder$2.val;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$6 = "\"endLabel\":";
      _string_builder$3.val = `${_string_builder$3.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard25format__timestamp_2einner(cue.end_ms, true)));
      const _p$7 = ",";
      _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
      const _tmp$6 = _string_builder$3.val;
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$8 = "\"settings\":";
      _string_builder$4.val = `${_string_builder$4.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard26format__vtt__cue__settings(s)));
      const _p$9 = ",";
      _string_builder$4.val = `${_string_builder$4.val}${_p$9}`;
      const _tmp$7 = _string_builder$4.val;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$10 = "\"settingsFields\":{\"vertical\":";
      _string_builder$5.val = `${_string_builder$5.val}${_p$10}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP48krisl99920moon__caption__guard3web6bridge1q(s.vertical));
      const _p$11 = ",";
      _string_builder$5.val = `${_string_builder$5.val}${_p$11}`;
      const _tmp$8 = _string_builder$5.val;
      const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$12 = "\"linePercentX100\":";
      _string_builder$6.val = `${_string_builder$6.val}${_p$12}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP48krisl99920moon__caption__guard3web6bridge14opt__int__json(s.line_percent_x100));
      const _p$13 = ",";
      _string_builder$6.val = `${_string_builder$6.val}${_p$13}`;
      const _tmp$9 = _string_builder$6.val;
      const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$14 = "\"lineNumber\":";
      _string_builder$7.val = `${_string_builder$7.val}${_p$14}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP48krisl99920moon__caption__guard3web6bridge14opt__int__json(s.line_number));
      const _p$15 = ",";
      _string_builder$7.val = `${_string_builder$7.val}${_p$15}`;
      const _tmp$10 = _string_builder$7.val;
      const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$16 = "\"lineAlign\":";
      _string_builder$8.val = `${_string_builder$8.val}${_p$16}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP48krisl99920moon__caption__guard3web6bridge1q(s.line_align));
      const _p$17 = ",";
      _string_builder$8.val = `${_string_builder$8.val}${_p$17}`;
      const _tmp$11 = _string_builder$8.val;
      const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$18 = "\"positionPercentX100\":";
      _string_builder$9.val = `${_string_builder$9.val}${_p$18}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP48krisl99920moon__caption__guard3web6bridge14opt__int__json(s.position_percent_x100));
      const _p$19 = ",";
      _string_builder$9.val = `${_string_builder$9.val}${_p$19}`;
      const _tmp$12 = _string_builder$9.val;
      const _string_builder$10 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$20 = "\"positionAlign\":";
      _string_builder$10.val = `${_string_builder$10.val}${_p$20}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$10, _M0FP48krisl99920moon__caption__guard3web6bridge1q(s.position_align));
      const _p$21 = ",";
      _string_builder$10.val = `${_string_builder$10.val}${_p$21}`;
      const _tmp$13 = _string_builder$10.val;
      const _string_builder$11 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$22 = "\"sizePercentX100\":";
      _string_builder$11.val = `${_string_builder$11.val}${_p$22}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$11, _M0FP48krisl99920moon__caption__guard3web6bridge14opt__int__json(s.size_percent_x100));
      const _p$23 = ",";
      _string_builder$11.val = `${_string_builder$11.val}${_p$23}`;
      const _tmp$14 = _string_builder$11.val;
      const _string_builder$12 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$24 = "\"align\":";
      _string_builder$12.val = `${_string_builder$12.val}${_p$24}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$12, _M0FP48krisl99920moon__caption__guard3web6bridge1q(s.align));
      const _p$25 = ",\"region\":";
      _string_builder$12.val = `${_string_builder$12.val}${_p$25}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$12, _M0FP48krisl99920moon__caption__guard3web6bridge1q(s.region));
      const _p$26 = "},";
      _string_builder$12.val = `${_string_builder$12.val}${_p$26}`;
      const _tmp$15 = _string_builder$12.val;
      const _string_builder$13 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$27 = "\"voices\":[";
      _string_builder$13.val = `${_string_builder$13.val}${_p$27}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$13, _M0FP48krisl99920moon__caption__guard3web6bridge11join__parts(voices));
      const _p$28 = "],";
      _string_builder$13.val = `${_string_builder$13.val}${_p$28}`;
      const _tmp$16 = _string_builder$13.val;
      const _string_builder$14 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$29 = "\"timestampsMs\":";
      _string_builder$14.val = `${_string_builder$14.val}${_p$29}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$14, _M0FP48krisl99920moon__caption__guard3web6bridge10int__array(cue.timestamps));
      const _p$30 = ",";
      _string_builder$14.val = `${_string_builder$14.val}${_p$30}`;
      const _tmp$17 = _string_builder$14.val;
      const _string_builder$15 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$31 = "\"timestampLabels\":";
      _string_builder$15.val = `${_string_builder$15.val}${_p$31}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$15, _M0FP48krisl99920moon__caption__guard3web6bridge10str__array(labels));
      const _p$32 = ",\"text\":";
      _string_builder$15.val = `${_string_builder$15.val}${_p$32}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$15, _M0FP48krisl99920moon__caption__guard3web6bridge1q(cue.text));
      const _p$33 = "}";
      _string_builder$15.val = `${_string_builder$15.val}${_p$33}`;
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(cues, `${_tmp$4}${_tmp$5}${_tmp$6}${_tmp$7}${_tmp$8}${_tmp$9}${_tmp$10}${_tmp$11}${_tmp$12}${_tmp$13}${_tmp$14}${_tmp$15}${_tmp$16}${_tmp$17}${_string_builder$15.val}`);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const regions = new _M0TPB5ArrayGsE([], 0);
  const _bind$4 = doc.regions;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const region = _bind$6[_];
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "{\"id\":";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP48krisl99920moon__caption__guard3web6bridge1q(region.id));
      const _p$2 = ",";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      const _tmp$3 = _string_builder.val;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$3 = "\"widthPercentX100\":";
      _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP48krisl99920moon__caption__guard3web6bridge14opt__int__json(region.width_percent_x100));
      const _p$4 = ",";
      _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
      const _tmp$4 = _string_builder$2.val;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$5 = "\"lines\":";
      _string_builder$3.val = `${_string_builder$3.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP48krisl99920moon__caption__guard3web6bridge14opt__int__json(region.lines));
      const _p$6 = ",\"scroll\":";
      _string_builder$3.val = `${_string_builder$3.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP48krisl99920moon__caption__guard3web6bridge1q(region.scroll));
      const _p$7 = ",";
      _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
      const _tmp$5 = _string_builder$3.val;
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$8 = "\"raw\":";
      _string_builder$4.val = `${_string_builder$4.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP48krisl99920moon__caption__guard3web6bridge1q(region.raw));
      const _p$9 = "}";
      _string_builder$4.val = `${_string_builder$4.val}${_p$9}`;
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(regions, `${_tmp$3}${_tmp$4}${_tmp$5}${_string_builder$4.val}`);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"kind\":\"vtt\",\"header\":";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP48krisl99920moon__caption__guard3web6bridge1q(doc.header));
  const _p$2 = ",";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  const _tmp$3 = _string_builder.val;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$3 = "\"metadata\":";
  _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP48krisl99920moon__caption__guard3web6bridge10str__array(doc.metadata));
  const _p$4 = ",";
  _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
  const _tmp$4 = _string_builder$2.val;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$5 = "\"styles\":";
  _string_builder$3.val = `${_string_builder$3.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP48krisl99920moon__caption__guard3web6bridge10str__array(doc.styles));
  const _p$6 = ",\"regions\":[";
  _string_builder$3.val = `${_string_builder$3.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP48krisl99920moon__caption__guard3web6bridge11join__parts(regions));
  const _p$7 = "],";
  _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
  const _tmp$5 = _string_builder$3.val;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$8 = "\"notes\":";
  _string_builder$4.val = `${_string_builder$4.val}${_p$8}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP48krisl99920moon__caption__guard3web6bridge10str__array(doc.notes));
  const _p$9 = ",";
  _string_builder$4.val = `${_string_builder$4.val}${_p$9}`;
  const _tmp$6 = _string_builder$4.val;
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$10 = "\"cues\":[";
  _string_builder$5.val = `${_string_builder$5.val}${_p$10}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP48krisl99920moon__caption__guard3web6bridge11join__parts(cues));
  const _p$11 = "],\"issues\":";
  _string_builder$5.val = `${_string_builder$5.val}${_p$11}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP48krisl99920moon__caption__guard3web6bridge10str__array(doc.issues));
  const _p$12 = "}";
  _string_builder$5.val = `${_string_builder$5.val}${_p$12}`;
  return `${_tmp$3}${_tmp$4}${_tmp$5}${_tmp$6}${_string_builder$5.val}`;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge10spec__json(text) {
  const _bind = _M0FP28krisl99920moon__caption__guard14detect__format(text);
  switch (_bind) {
    case "ass": {
      return _M0FP48krisl99920moon__caption__guard3web6bridge15ass__spec__json(text);
    }
    case "vtt": {
      return _M0FP48krisl99920moon__caption__guard3web6bridge15vtt__spec__json(text);
    }
    case "srt": {
      return _M0FP48krisl99920moon__caption__guard3web6bridge15srt__spec__json(text);
    }
    default: {
      return "{\"kind\":\"unknown\",\"issues\":[]}";
    }
  }
}
function _M0FP48krisl99920moon__caption__guard3web6bridge11stats__json(s) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"cueCount\":";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, s.cue_count);
  const _p$2 = ",\"firstStart\":";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, s.first_start_ms);
  const _p$3 = ",";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  const _tmp = _string_builder.val;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$4 = "\"lastEnd\":";
  _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, s.last_end_ms);
  const _p$5 = ",\"onScreenMs\":";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, s.total_on_screen_ms);
  const _p$6 = ",";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  const _tmp$2 = _string_builder$2.val;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$7 = "\"visibleChars\":";
  _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, s.total_visible_chars);
  const _p$8 = ",\"avgCpsX10\":";
  _string_builder$3.val = `${_string_builder$3.val}${_p$8}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, s.avg_cps_x10);
  const _p$9 = ",";
  _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
  const _tmp$3 = _string_builder$3.val;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$10 = "\"maxCpsX10\":";
  _string_builder$4.val = `${_string_builder$4.val}${_p$10}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, s.max_cps_x10);
  const _p$11 = "}";
  _string_builder$4.val = `${_string_builder$4.val}${_p$11}`;
  return `${_tmp}${_tmp$2}${_tmp$3}${_string_builder$4.val}`;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge16thresholds__json(o) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"minDurationMs\":";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, o.min_duration_ms);
  const _p$2 = ",\"maxDurationMs\":";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, o.max_duration_ms);
  const _p$3 = ",";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  const _tmp = _string_builder.val;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$4 = "\"minGapMs\":";
  _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, o.min_gap_ms);
  const _p$5 = ",\"maxCps\":";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, o.max_chars_per_second);
  const _p$6 = ",";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  const _tmp$2 = _string_builder$2.val;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$7 = "\"maxLineChars\":";
  _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, o.max_line_chars);
  const _p$8 = ",\"maxLines\":";
  _string_builder$3.val = `${_string_builder$3.val}${_p$8}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, o.max_lines);
  const _p$9 = "}";
  _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
  return `${_tmp}${_tmp$2}${_string_builder$3.val}`;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge7analyze(text, thresholds_csv, shift_ms, scale_num, scale_den, flags_csv) {
  const options = _M0FP48krisl99920moon__caption__guard3web6bridge18options__from__csv(thresholds_csv);
  const outcome = _M0FP28krisl99920moon__caption__guard16parse__subtitles(text);
  const diags = _M0FP28krisl99920moon__caption__guard16validate_2einner(outcome.cues, options);
  const changes = new _M0TPB5ArrayGsE([], 0);
  let input_cues = outcome.cues;
  if (scale_num > 0 && (scale_den > 0 && scale_num !== scale_den)) {
    input_cues = _M0FP28krisl99920moon__caption__guard13scale__timing(input_cues, scale_num, scale_den);
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "scaled all timestamps by ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, scale_num);
    const _p$2 = "/";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, scale_den);
    _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(changes, _string_builder.val);
  }
  if (shift_ms !== 0) {
    input_cues = _M0FP28krisl99920moon__caption__guard5shift(input_cues, shift_ms);
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "shifted all timestamps by ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, shift_ms);
    const _p$2 = "ms";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(changes, _string_builder.val);
  }
  const fixed = _M0FP28krisl99920moon__caption__guard31auto__fix__with__report_2einner(input_cues, options);
  let cues = fixed.cues;
  const _bind = fixed.changes;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const change = _bind$3[_];
      _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(changes, change);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (_M0FP48krisl99920moon__caption__guard3web6bridge9has__flag(flags_csv, "strip")) {
    const step = _M0FP28krisl99920moon__caption__guard13strip__markup(cues);
    cues = step.cues;
    const _bind$4 = step.changes;
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const change = _bind$6[_];
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(changes, change);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  if (_M0FP48krisl99920moon__caption__guard3web6bridge9has__flag(flags_csv, "empty")) {
    const step = _M0FP28krisl99920moon__caption__guard19remove__empty__cues(cues);
    cues = step.cues;
    const _bind$4 = step.changes;
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const change = _bind$6[_];
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(changes, change);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  if (_M0FP48krisl99920moon__caption__guard3web6bridge9has__flag(flags_csv, "extend")) {
    const step = _M0FP28krisl99920moon__caption__guard35extend__for__reading__speed_2einner(cues, options);
    cues = step.cues;
    const _bind$4 = step.changes;
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const change = _bind$6[_];
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(changes, change);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  if (_M0FP48krisl99920moon__caption__guard3web6bridge9has__flag(flags_csv, "wrap")) {
    const step = _M0FP28krisl99920moon__caption__guard19wrap__lines_2einner(cues, options);
    cues = step.cues;
    const _bind$4 = step.changes;
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const change = _bind$6[_];
        _M0MPC15array5Array4pushGRP28krisl99920moon__caption__guard10DiagnosticE(changes, change);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const fixed_diags = _M0FP28krisl99920moon__caption__guard16validate_2einner(cues, options);
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{";
  out.val = `${out.val}${_p}`;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$2 = "\"format\":";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard14detect__format(text)));
  const _p$3 = ",";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  const _p$4 = _string_builder.val;
  out.val = `${out.val}${_p$4}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$5 = "\"issues\":";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP48krisl99920moon__caption__guard3web6bridge10str__array(outcome.issues));
  const _p$6 = ",";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  const _p$7 = _string_builder$2.val;
  out.val = `${out.val}${_p$7}`;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$8 = "\"cues\":";
  _string_builder$3.val = `${_string_builder$3.val}${_p$8}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP48krisl99920moon__caption__guard3web6bridge10cues__json(outcome.cues));
  const _p$9 = ",";
  _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
  const _p$10 = _string_builder$3.val;
  out.val = `${out.val}${_p$10}`;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$11 = "\"diagnostics\":";
  _string_builder$4.val = `${_string_builder$4.val}${_p$11}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP48krisl99920moon__caption__guard3web6bridge11diags__json(diags));
  const _p$12 = ",";
  _string_builder$4.val = `${_string_builder$4.val}${_p$12}`;
  const _p$13 = _string_builder$4.val;
  out.val = `${out.val}${_p$13}`;
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$14 = "\"errorCount\":";
  _string_builder$5.val = `${_string_builder$5.val}${_p$14}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, _M0FP48krisl99920moon__caption__guard3web6bridge15count__severity(diags, true));
  const _p$15 = ",";
  _string_builder$5.val = `${_string_builder$5.val}${_p$15}`;
  const _p$16 = _string_builder$5.val;
  out.val = `${out.val}${_p$16}`;
  const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$17 = "\"warningCount\":";
  _string_builder$6.val = `${_string_builder$6.val}${_p$17}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, _M0FP48krisl99920moon__caption__guard3web6bridge15count__severity(diags, false));
  const _p$18 = ",";
  _string_builder$6.val = `${_string_builder$6.val}${_p$18}`;
  const _p$19 = _string_builder$6.val;
  out.val = `${out.val}${_p$19}`;
  const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$20 = "\"stats\":";
  _string_builder$7.val = `${_string_builder$7.val}${_p$20}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP48krisl99920moon__caption__guard3web6bridge11stats__json(_M0FP28krisl99920moon__caption__guard5stats(outcome.cues)));
  const _p$21 = ",";
  _string_builder$7.val = `${_string_builder$7.val}${_p$21}`;
  const _p$22 = _string_builder$7.val;
  out.val = `${out.val}${_p$22}`;
  const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$23 = "\"thresholds\":";
  _string_builder$8.val = `${_string_builder$8.val}${_p$23}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP48krisl99920moon__caption__guard3web6bridge16thresholds__json(options));
  const _p$24 = ",";
  _string_builder$8.val = `${_string_builder$8.val}${_p$24}`;
  const _p$25 = _string_builder$8.val;
  out.val = `${out.val}${_p$25}`;
  const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$26 = "\"markdown\":";
  _string_builder$9.val = `${_string_builder$9.val}${_p$26}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard16markdown__report(outcome, diags)));
  const _p$27 = ",";
  _string_builder$9.val = `${_string_builder$9.val}${_p$27}`;
  const _p$28 = _string_builder$9.val;
  out.val = `${out.val}${_p$28}`;
  const _string_builder$10 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$29 = "\"diagnosticsJson\":";
  _string_builder$10.val = `${_string_builder$10.val}${_p$29}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$10, _M0FP48krisl99920moon__caption__guard3web6bridge1q(_M0FP28krisl99920moon__caption__guard17diagnostics__json(outcome, diags)));
  const _p$30 = ",";
  _string_builder$10.val = `${_string_builder$10.val}${_p$30}`;
  const _p$31 = _string_builder$10.val;
  out.val = `${out.val}${_p$31}`;
  const sarif = _M0FP28krisl99920moon__caption__guard26diagnostics__sarif_2einner(outcome, diags, "subtitles");
  const _string_builder$11 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$32 = "\"sarif\":";
  _string_builder$11.val = `${_string_builder$11.val}${_p$32}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$11, _M0FP48krisl99920moon__caption__guard3web6bridge1q(sarif));
  const _p$33 = ",";
  _string_builder$11.val = `${_string_builder$11.val}${_p$33}`;
  const _p$34 = _string_builder$11.val;
  out.val = `${out.val}${_p$34}`;
  const _string_builder$12 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$35 = "\"converted\":";
  _string_builder$12.val = `${_string_builder$12.val}${_p$35}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$12, _M0FP48krisl99920moon__caption__guard3web6bridge13renders__json(outcome.cues));
  const _p$36 = ",";
  _string_builder$12.val = `${_string_builder$12.val}${_p$36}`;
  const _p$37 = _string_builder$12.val;
  out.val = `${out.val}${_p$37}`;
  const _string_builder$13 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$38 = "\"preserved\":";
  _string_builder$13.val = `${_string_builder$13.val}${_p$38}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$13, _M0FP48krisl99920moon__caption__guard3web6bridge15preserved__json(text));
  const _p$39 = ",";
  _string_builder$13.val = `${_string_builder$13.val}${_p$39}`;
  const _p$40 = _string_builder$13.val;
  out.val = `${out.val}${_p$40}`;
  const _string_builder$14 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$41 = "\"spec\":";
  _string_builder$14.val = `${_string_builder$14.val}${_p$41}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$14, _M0FP48krisl99920moon__caption__guard3web6bridge10spec__json(text));
  const _p$42 = ",";
  _string_builder$14.val = `${_string_builder$14.val}${_p$42}`;
  const _p$43 = _string_builder$14.val;
  out.val = `${out.val}${_p$43}`;
  const _p$44 = "\"fixed\":{";
  out.val = `${out.val}${_p$44}`;
  const _string_builder$15 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$45 = "\"cues\":";
  _string_builder$15.val = `${_string_builder$15.val}${_p$45}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$15, _M0FP48krisl99920moon__caption__guard3web6bridge10cues__json(cues));
  const _p$46 = ",";
  _string_builder$15.val = `${_string_builder$15.val}${_p$46}`;
  const _p$47 = _string_builder$15.val;
  out.val = `${out.val}${_p$47}`;
  const _string_builder$16 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$48 = "\"diagnostics\":";
  _string_builder$16.val = `${_string_builder$16.val}${_p$48}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$16, _M0FP48krisl99920moon__caption__guard3web6bridge11diags__json(fixed_diags));
  const _p$49 = ",";
  _string_builder$16.val = `${_string_builder$16.val}${_p$49}`;
  const _p$50 = _string_builder$16.val;
  out.val = `${out.val}${_p$50}`;
  const _string_builder$17 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$51 = "\"errorCount\":";
  _string_builder$17.val = `${_string_builder$17.val}${_p$51}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$17, _M0FP48krisl99920moon__caption__guard3web6bridge15count__severity(fixed_diags, true));
  const _p$52 = ",";
  _string_builder$17.val = `${_string_builder$17.val}${_p$52}`;
  const _p$53 = _string_builder$17.val;
  out.val = `${out.val}${_p$53}`;
  const _string_builder$18 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$54 = "\"warningCount\":";
  _string_builder$18.val = `${_string_builder$18.val}${_p$54}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$18, _M0FP48krisl99920moon__caption__guard3web6bridge15count__severity(fixed_diags, false));
  const _p$55 = ",";
  _string_builder$18.val = `${_string_builder$18.val}${_p$55}`;
  const _p$56 = _string_builder$18.val;
  out.val = `${out.val}${_p$56}`;
  const _string_builder$19 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$57 = "\"changes\":";
  _string_builder$19.val = `${_string_builder$19.val}${_p$57}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$19, _M0FP48krisl99920moon__caption__guard3web6bridge10str__array(changes));
  const _p$58 = ",";
  _string_builder$19.val = `${_string_builder$19.val}${_p$58}`;
  const _p$59 = _string_builder$19.val;
  out.val = `${out.val}${_p$59}`;
  const _string_builder$20 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$60 = "\"stats\":";
  _string_builder$20.val = `${_string_builder$20.val}${_p$60}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$20, _M0FP48krisl99920moon__caption__guard3web6bridge11stats__json(_M0FP28krisl99920moon__caption__guard5stats(cues)));
  const _p$61 = ",";
  _string_builder$20.val = `${_string_builder$20.val}${_p$61}`;
  const _p$62 = _string_builder$20.val;
  out.val = `${out.val}${_p$62}`;
  const _string_builder$21 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$63 = "\"renders\":";
  _string_builder$21.val = `${_string_builder$21.val}${_p$63}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$21, _M0FP48krisl99920moon__caption__guard3web6bridge13renders__json(cues));
  const _p$64 = _string_builder$21.val;
  out.val = `${out.val}${_p$64}`;
  const _p$65 = "}}";
  out.val = `${out.val}${_p$65}`;
  return out.val;
}
function _M0FP48krisl99920moon__caption__guard3web6bridge13presets__json() {
  let names_buf = ["default", "zh", "short", "course", "film"];
  let names_len = 5;
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(out, 123);
  const _bind = names_len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      if (i < 0 || i >= names_len) {
        $panic();
      }
      const opts = _M0MPC16option6Option10unwrap__orGRP28krisl99920moon__caption__guard9QcOptionsE(_M0MP28krisl99920moon__caption__guard9QcOptions6preset(names_buf[i]), _M0MP28krisl99920moon__caption__guard9QcOptions7defaultN6recordS1008);
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      if (i < 0 || i >= names_len) {
        $panic();
      }
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP48krisl99920moon__caption__guard3web6bridge1q(names_buf[i]));
      const _p = ":";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP48krisl99920moon__caption__guard3web6bridge16thresholds__json(opts));
      const _p$2 = _string_builder.val;
      out.val = `${out.val}${_p$2}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(out, 125);
  return out.val;
}
(() => {
  _M0FP48krisl99920moon__caption__guard3web6bridge8register(_M0FP48krisl99920moon__caption__guard3web6bridge7analyze, _M0FP48krisl99920moon__caption__guard3web6bridge5align, _M0FP48krisl99920moon__caption__guard3web6bridge13presets__json);
})();
