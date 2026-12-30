
  var bufferView;
  var base64ReverseLookup = new Uint8Array(123/*'z'+1*/);
  for (var i = 25; i >= 0; --i) {
    base64ReverseLookup[48+i] = 52+i; // '0-9'
    base64ReverseLookup[65+i] = i; // 'A-Z'
    base64ReverseLookup[97+i] = 26+i; // 'a-z'
  }
  base64ReverseLookup[43] = 62; // '+'
  base64ReverseLookup[47] = 63; // '/'
  /** @noinline Inlining this function would mean expanding the base64 string 4x times in the source code, which Closure seems to be happy to do. */
  function base64DecodeToExistingUint8Array(uint8Array, offset, b64) {
    var b1, b2, i = 0, j = offset, bLength = b64.length, end = offset + (bLength*3>>2) - (b64[bLength-2] == '=') - (b64[bLength-1] == '=');
    for (; i < bLength; i += 4) {
      b1 = base64ReverseLookup[b64.charCodeAt(i+1)];
      b2 = base64ReverseLookup[b64.charCodeAt(i+2)];
      uint8Array[j++] = base64ReverseLookup[b64.charCodeAt(i)] << 2 | b1 >> 4;
      if (j < end) uint8Array[j++] = b1 << 4 | b2 >> 2;
      if (j < end) uint8Array[j++] = b2 << 6 | base64ReverseLookup[b64.charCodeAt(i+3)];
    }
  }
function initActiveSegments(imports) {
  base64DecodeToExistingUint8Array(bufferView, 262144, "vvP4eexh9j8ZMJZbxv7evz2Ir0rtcfU/pPzUMmgL27+wEPDwOZX0P3u3HwqLQde/hQO4sJXJ8z97z20a6Z3Tv6VkiAwZDfM/Mbby85sd0L+gjgt7Il7yP/B6OxsdfMm/PzQaSkq78T+fPK+T4/nCv7rlivBYI/E/XI14v8tgub+nAJlBP5XwP85fR7adb6q/AAAAAAAA8D8AAAAAAAAAAKxHmv2MYO4/PfUkn8o4sz+gagIfs6TsP7qROFSpdsQ/5vxqVzYg6z/S5MRKC4TOPy2qoWPRwuk/HGXG8EUG1D/tQXgD5oboP/ifGyycjtg/YkhT9dxn5z/Me7FOpODcPwtuSckWdtI/esZ1oGkZ17/duqdsCsfeP8j2vkhHFee/K7gqZUcV9z8AAAAAAADwP3SFFdOw2e8/D4n5bFi17z9RWxLQAZPvP3tRfTy4cu8/qrloMYdU7z84YnVuejjvP+HeH/WdHu8/FbcxCv4G7z/LqTo3p/HuPyI0Ekym3u4/LYlhYAjO7j8nKjbV2r/uP4JPnVYrtO4/KVRI3Qer7j+FVTqwfqTuP807f2aeoO4/dF/s6HWf7j+HAetzFKHuPxPOTJmJpe4/26AqQuWs7j/lxc2wN7fuP5Dwo4KRxO4/XSU+sgPV7j+t01qZn+juP0de+/J2/+4/nFKF3ZsZ7z9pkO/cIDfvP4ek+9wYWO8/X5t7M5d87z/akKSir6TvP0BFblt20O8/AAAAAAAA6EKUI5FL+GqsP/PE+lDOv84/1lIM/0Iu5j8AAAAAAAA4Q/6CK2VHFUdAlCORS/hqvD7zxPpQzr8uP9ZSDP9CLpY/AACAP83MjD/NzEw/AABAP5qZWT8AAAAAZmZmPwAAgD8AAAAAmpkZPwAAAAAAAAAAmpmZPs3MTD3NzAw/MzOzPs3MzD4AAAA/rkdhPjMzsz6amRk/j8J1PQ==");
  base64DecodeToExistingUint8Array(bufferView, 262866, "FkMAAAJEAAAqQwAAPkMAAAxDAACMQgAAPkMAAIJDAADwQgAAZkM=");
  base64DecodeToExistingUint8Array(bufferView, 262920, "MzOTQGZmpkAAAMBA");
  base64DecodeToExistingUint8Array(bufferView, 262962, "FkMAANBBAABoQs3MTD8AAIBCAAAQQQAAwEGamVk/AADYQQAAQEAAABBBMzMzPwAAQEHNzIw/mplZQM3MDD8DAAAABAAAAAQAAAAGAAAAg/miAERObgD8KRUA0VcnAN009QBi28AAPJmVAEGQQwBjUf4Au96rALdhxQA6biQA0k1CAEkG4AAJ6i4AHJLRAOsd/gApsRwA6D6nAPU1ggBEuy4AnOmEALQmcABBfl8A1pE5AFODOQCc9DkAi1+EACj5vQD4HzsA3v+XAA+YBQARL+8AClqLAG0fbQDPfjYACcsnAEZPtwCeZj8ALepfALondQDl68cAPXvxAPc5BwCSUooA+2vqAB+xXwAIXY0AMANWAHv8RgDwq2sAILzPADb0mgDjqR0AXmGRAAgb5gCFmWUAoBRfAI1AaACA2P8AJ3NNAAYGMQDKVhUAyahzAHviYABrjMAAGcRHAM1nwwAJ6NwAWYMqAIt2xACmHJYARK/dABlX0QClPgUABQf/ADN+PwDCMugAmE/eALt9MgAmPcMAHmvvAJ/4XgA1HzoAf/LKAPGHHQB8kCEAaiR8ANVu+gAwLXcAFTtDALUUxgDDGZ0ArcTCACxNQQAMAF0Ahn1GAONxLQCbxpoAM2IAALTSfAC0p5cAN1XVANc+9gCjEBgATXb8AGSdKgBw16sAY3z4AHqwVwAXFecAwElWADvW2QCnhDgAJCPLANaKdwBaVCMAAB+5APEKGwAZzt8AnzH/AGYeagCZV2EArPtHAH5/2AAiZbcAMuiJAOa/YADvxM0AbDYJAF0/1AAW3tcAWDveAN6bkgDSIigAKIboAOJYTQDGyjIACOMWAOB9ywAXwFAA8x2nABjgWwAuEzQAgxJiAINIAQD1jlsArbB/AB7p8gBISkMAEGfTAKrd2ACuX0IAamHOAAoopADTmbQABqbyAFx3fwCjwoMAYTyIAIpzeACvjFoAb9e9AC2mYwD0v8sAjYHvACbBZwBVykUAytk2ACio0gDCYY0AEsl3AAQmFAASRpsAxFnEAMjFRABNspEAABfzANRDrQApSeUA/dUQAAC+/AAelMwAcM7uABM+9QDs8YAAs+fDAMf4KACTBZQAwXE+AC4JswALRfMAiBKcAKsgewAutZ8AR5LCAHsyLwAMVW0AcqeQAGvnHwAxy5YAeRZKAEF54gD034kA6JSXAOLmhACZMZcAiO1rAF9fNgC7/Q4ASJq0AGekbABxckIAjV0yAJ8VuAC85QkAjTElAPd0OQAwBRwADQwBAEsIaAAs7lgAR6qQAHTnAgC91iQA932mAG5IcgCfFu8AjpSmALSR9gDRU1EAzwryACCYMwD1S34AsmNoAN0+XwBAXQMAhYl/AFVSKQA3ZMAAbdgQADJIMgBbTHUATnHUAEVUbgALCcEAKvVpABRm1QAnB50AXQRQALQ72wDqdsUAh/kXAElrfQAdJ7oAlmkpAMbMrACtFFQAkOJqAIjZiQAsclAABKS+AHcHlADzMHAAAPwnAOpxqABmwkkAZOA9AJfdgwCjP5cAQ5T9AA2GjAAxQd4AkjmdAN1wjAAXt+cACN87ABU3KwBcgKAAWoCTABARkgAP6NgAbICvANv/SwA4kA8AWRh2AGKlFQBhy7sAx4m5ABBAvQDS8gQASXUnAOu29gDbIrsAChSqAIkmLwBkg3YACTszAA6UGgBROqoAHaPCAK/trgBcJhIAbcJNAC16nADAVpcAAz+DAAnw9gArQIwAbTGZADm0BwAMIBUA2MNbAPWSxADGrUsATsqlAKc3zQDmqTYAq5KUAN1CaAAZY94AdozvAGiLUgD82zcArqGrAN8VMQAArqEADPvaAGRNZgDtBbcAKWUwAFdWvwBH/zoAavm5AHW+8wAok98Aq4AwAGaM9gAEyxUA+iIGANnkHQA9s6QAVxuPADbNCQBOQukAE76kADMjtQDwqhoAT2WoANLBpQALPw8AW3jNACP5dgB7iwQAiRdyAMamUwBvbuIA7+sAAJtKWADE2rcAqma6AHbPzwDRAh0AsfEtAIyZwQDDrXcAhkjaAPddoADGgPQArPAvAN3smgA/XLwA0N5tAJDHHwAq27YAoyU6AACvmgCtU5MAtlcEACkttABLgH4A2genAHaqDgB7WaEAFhIqANy3LQD65f0Aidv+AIm+/QDkdmwABqn8AD6AcACFbhUA/Yf/ACg+BwBhZzMAKhiGAE296gCz568Aj21uAJVnOQAxv1sAhNdIADDfFgDHLUMAJWE1AMlwzgAwy7gAv2z9AKQAogAFbOQAWt2gACFvRwBiEtIAuVyEAHBhSQBrVuAAmVIBAFBVNwAe1bcAM/HEABNuXwBdMOQAhS6pAB2ywwChMjYACLekAOqx1AAW9yEAj2nkACf/dwAMA4AAjUAtAE/NoAAgpZkAs6LTAC9dCgC0+UIAEdrLAH2+0ACb28EAqxe9AMqigQAIalwALlUXACcAVQB/FPAA4QeGABQLZACWQY0Ah77eANr9KgBrJbYAe4k0AAXz/gC5v54AaGpPAEoqqABPxFoALfi8ANdamAD0x5UADU2NACA6pgCkV18AFD+xAIA4lQDMIAEAcd2GAMnetgC/YPUATWURAAEHawCMsKwAssDQAFFVSAAe+w4AlXLDAKMGOwDAQDUABtx7AOBFzABOKfoA1srIAOjzQQB8ZN4Am2TYANm+MQCkl8MAd1jUAGnjxQDw2hMAujo8AEYYRgBVdV8A0r31AG6SxgCsLl0ADkTtABw+QgBhxIcAKf3pAOfW8wAifMoAb5E1AAjgxQD/140AbmriALD9xgCTCMEAfF10AGutsgDNbp0APnJ7AMYRagD3z6kAKXPfALXJugC3AFEA4rINAHS6JADlfWAAdNiKAA0VLACBGAwAfmaUAAEpFgCfenYA/f2+AFZF7wDZfjYA7NkTAIu6uQDEl/wAMagnAPFuwwCUxTYA2KhWALSotQDPzA4AEoktAG9XNAAsVokAmc7jANYguQBrXqoAPiqcABFfzAD9C0oA4fT7AI47bQDihiwA6dSEAPy0qQDv7tEALjXJAC85YQA4IUQAG9nIAIH8CgD7SmoALxzYAFO0hABOmYwAVCLMACpV3ADAxtYACxmWABpwuABplWQAJlpgAD9S7gB/EQ8A9LURAPzL9QA0vC0ANLzuAOhdzADdXmAAZ46bAJIz7wDJF7gAYVibAOFXvABRg8YA2D4QAN1xSAAtHN0ArxihACEsRgBZ89cA2XqYAJ5UwABPhvoAVgb8AOV5rgCJIjYAOK0iAGeT3ABV6KoAgiY4AMrnmwBRDaQAmTOxAKnXDgBpBUgAZbLwAH+IpwCITJcA+dE2ACGSswB7gkoAmM8hAECf3ADcR1UA4XQ6AGfrQgD+nd8AXtRfAHtnpAC6rHoAVfaiACuIIwBBulUAWW4IACEqhgA5R4MAiePmAOWe1ABJ+0AA/1bpABwPygDFWYoAlPorANPBxQAPxc8A21quAEfFhgCFQ2IAIYY7ACx5lAAQYYcAKkx7AIAsGgBDvxIAiCaQAHg8iQCoxOQA5dt7AMQ6wgAm9OoA92eKAA2SvwBloysAPZOxAL18CwCkUdwAJ91jAGnh3QCalBkAqCmVAGjOKAAJ7bQARJ8gAE6YygBwgmMAfnwjAA+5MgCn9Y4AFFbnACHxCAC1nSoAb35NAKUZUQC1+asAgt/WAJbdYQAWNgIAxDqfAIOioQBy7W0AOY16AIK4qQBrMlwARidbAAA07QDSAHcA/PRVAAFZTQDgcYAAAAAAQPsh+T8AAAAALUR0PgAAAICYRvg8AAAAYFHMeDsAAACAgxvwOQAAAEAgJXo4AAAAgCKC4zYAAAAAHfNpNQAAAD8AAAC/");
}

  var scratchBuffer = new ArrayBuffer(16);
  var i32ScratchView = new Int32Array(scratchBuffer);
  var f32ScratchView = new Float32Array(scratchBuffer);
  var f64ScratchView = new Float64Array(scratchBuffer);
  
  function wasm2js_scratch_load_i32(index) {
    return i32ScratchView[index];
  }
      
  function wasm2js_scratch_store_i32(index, value) {
    i32ScratchView[index] = value;
  }
      
  function wasm2js_scratch_load_f64() {
    return f64ScratchView[0];
  }
      
  function wasm2js_scratch_store_f64(value) {
    f64ScratchView[0] = value;
  }
      function wasm2js_trap() { throw new Error('abort'); }

  function wasm2js_scratch_store_f32(value) {
    f32ScratchView[2] = value;
  }
      
  function wasm2js_scratch_load_f32() {
    return f32ScratchView[2];
  }
      
function asmFunc(imports) {
 var buffer = new ArrayBuffer(27459584);
 var HEAP8 = new Int8Array(buffer);
 var HEAP16 = new Int16Array(buffer);
 var HEAP32 = new Int32Array(buffer);
 var HEAPU8 = new Uint8Array(buffer);
 var HEAPU16 = new Uint16Array(buffer);
 var HEAPU32 = new Uint32Array(buffer);
 var HEAPF32 = new Float32Array(buffer);
 var HEAPF64 = new Float64Array(buffer);
 var Math_imul = Math.imul;
 var Math_fround = Math.fround;
 var Math_abs = Math.abs;
 var Math_clz32 = Math.clz32;
 var Math_min = Math.min;
 var Math_max = Math.max;
 var Math_floor = Math.floor;
 var Math_ceil = Math.ceil;
 var Math_trunc = Math.trunc;
 var Math_sqrt = Math.sqrt;
 var global$0 = 262144;
 var i64toi32_i32$HIGH_BITS = 0;
 function $1() {
  if (HEAP32[66468]) {
   wasm2js_trap()
  }
  HEAP32[66468] = 1;
 }
 
 function $2($0, $1_1) {
  return Math_fround($1_1 * ($0 ? Math_fround(-$1_1) : $1_1));
 }
 
 function $6($0, $1_1) {
  var $2_1 = 0, $3 = 0.0, $4 = 0, $5 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0.0, $9_1 = 0.0;
  block9 : {
   $5 = (wasm2js_scratch_store_f32($1_1), wasm2js_scratch_load_i32(2));
   $6_1 = $5 << 1;
   $2_1 = (wasm2js_scratch_store_f32($0), wasm2js_scratch_load_i32(2));
   block3 : {
    block1 : {
     if ($6_1 + 16777216 >>> 0 > 16777216 & $2_1 - 2139095040 >>> 0 >= 2164260864) {
      break block1
     }
     if ($6_1 - 1 >>> 0 >= 4278190079) {
      $7_1 = Math_fround(1.0);
      if (($2_1 | 0) == 1065353216) {
       break block3
      }
      if (!$6_1) {
       break block3
      }
      $2_1 = $2_1 << 1;
      if (!($6_1 >>> 0 < 4278190081 & $2_1 >>> 0 <= 4278190080)) {
       return Math_fround($0 + $1_1)
      }
      if (($2_1 | 0) == 2130706432) {
       break block3
      }
      return ($5 | 0) < 0 ^ $2_1 >>> 0 < 2130706432 ? Math_fround(0.0) : Math_fround($1_1 * $1_1);
     }
     if (($2_1 << 1) - 1 >>> 0 >= 4278190079) {
      $7_1 = Math_fround($0 * $0);
      block7 : {
       if (($2_1 | 0) >= 0) {
        break block7
       }
       $2_1 = $5 >>> 23 & 255;
       if ($2_1 - 151 >>> 0 < 4294967272) {
        break block7
       }
       $2_1 = 1 << 150 - $2_1;
       $7_1 = $2_1 & $5 ? ($5 & $2_1 - 1 ? $7_1 : Math_fround(-$7_1)) : $7_1;
      }
      if (($5 | 0) >= 0) {
       break block3
      }
      return Math_fround(Math_fround(1.0) / $7_1);
     }
     if (($2_1 | 0) < 0) {
      $2_1 = $5 >>> 23 & 255;
      if ($2_1 >>> 0 < 127) {
       break block9
      }
      block11 : {
       if ($2_1 >>> 0 <= 150) {
        $2_1 = 1 << 150 - $2_1;
        if ($5 & $2_1 - 1) {
         break block9
        }
        $4 = 65536;
        if ($2_1 & $5) {
         break block11
        }
       }
       $4 = 0;
      }
      $2_1 = (wasm2js_scratch_store_f32($0), wasm2js_scratch_load_i32(2)) & 2147483647;
     }
     if ($2_1 >>> 0 > 8388607) {
      break block1
     }
     $2_1 = ((wasm2js_scratch_store_f32(Math_fround($0 * Math_fround(8388608.0))), wasm2js_scratch_load_i32(2)) & 2147483647) - 192937984 | 0;
    }
    $6_1 = $2_1 - 1060306944 | 0;
    $9_1 = +(wasm2js_scratch_store_i32(2, $2_1 - ($6_1 & -8388608) | 0), wasm2js_scratch_load_f32());
    $2_1 = $6_1 >>> 15 & 240;
    $3 = $9_1 * HEAPF64[$2_1 + 262144 >> 3] + -1.0;
    $8_1 = $3 * $3;
    $3 = ((HEAPF64[32800] * $3 + HEAPF64[32801]) * ($8_1 * $8_1) + ((HEAPF64[32802] * $3 + HEAPF64[32803]) * $8_1 + (HEAPF64[32804] * $3 + (HEAPF64[$2_1 + 262152 >> 3] + +($6_1 >> 23))))) * +$1_1;
    wasm2js_scratch_store_f64(+$3);
    $6_1 = wasm2js_scratch_load_i32(1) | 0;
    wasm2js_scratch_load_i32(0) | 0;
    block12 : {
     $2_1 = $6_1 & 2147450880;
     if (($2_1 | 0) == 1079967744 | $2_1 >>> 0 < 1079967744) {
      break block12
     }
     if ($3 > 127.99999995700433) {
      return $2($4, Math_fround(1584563250285286751870879.0e5))
     }
     if (!($3 <= -150.0)) {
      break block12
     }
     return $2($4, Math_fround(2.524354896707238e-29));
    }
    $8_1 = HEAPF64[32837];
    $9_1 = $3 + $8_1;
    $3 = $3 - ($9_1 - $8_1);
    $8_1 = (HEAPF64[32838] * $3 + HEAPF64[32839]) * ($3 * $3) + (HEAPF64[32840] * $3 + 1.0);
    wasm2js_scratch_store_f64(+$9_1);
    wasm2js_scratch_load_i32(1) | 0;
    $2_1 = wasm2js_scratch_load_i32(0) | 0;
    $4 = $2_1 + $4 | 0;
    $5 = $4 << 15;
    $6_1 = 0;
    $4 = ($2_1 & 31) << 3;
    $2_1 = HEAP32[$4 + 262440 >> 2];
    $4 = HEAP32[$4 + 262444 >> 2] + $5 | 0;
    $5 = $2_1;
    $2_1 = $6_1 + $2_1 | 0;
    $4 = $2_1 >>> 0 < $5 >>> 0 ? $4 + 1 | 0 : $4;
    wasm2js_scratch_store_i32(0, $2_1 | 0);
    wasm2js_scratch_store_i32(1, $4 | 0);
    $7_1 = Math_fround($8_1 * +wasm2js_scratch_load_f64());
   }
   return $7_1;
  }
  $0 = Math_fround($0 - $0);
  return Math_fround($0 / $0);
 }
 
 function $7() {
  return 265888;
 }
 
 function $8() {
  return 265952;
 }
 
 function $9() {
  return 678128;
 }
 
 function $10() {
  var $0 = Math_fround(0), $1_1 = 0, $2_1 = 0, $3 = Math_fround(0), $4 = 0;
  $1_1 = 1092352;
  while (1) {
   $0 = Math_fround(Math_fround($4 >>> 0) * Math_fround(.024543672800064087));
   $3 = $40($0);
   HEAPF32[$2_1 + 1091328 >> 2] = $3;
   $0 = $46($0);
   HEAPF32[$2_1 + 1090304 >> 2] = $0;
   HEAPF32[$1_1 + 4 >> 2] = $3;
   HEAPF32[$1_1 >> 2] = $0;
   $0 = Math_fround(Math_fround($4 + 1 >>> 0) * Math_fround(.024543672800064087));
   $3 = $46($0);
   HEAPF32[$2_1 + 1090308 >> 2] = $3;
   $0 = $40($0);
   HEAPF32[$2_1 + 1091332 >> 2] = $0;
   HEAPF32[$1_1 + 12 >> 2] = $0;
   HEAPF32[$1_1 + 8 >> 2] = $3;
   $1_1 = $1_1 + 16 | 0;
   $2_1 = $2_1 + 8 | 0;
   $4 = $4 + 2 | 0;
   if (($4 | 0) != 256) {
    continue
   }
   break;
  };
  HEAPF32[273601] = HEAPF32[66473];
  HEAPF32[273602] = HEAPF32[66474];
  HEAPF32[273605] = HEAPF32[66477];
  HEAPF32[273606] = HEAPF32[66478];
  HEAPF32[273607] = HEAPF32[66479];
  HEAPF32[273608] = HEAPF32[66480];
  $0 = HEAPF32[66472];
  block1 : {
   if (Math_fround(Math_abs($0)) < Math_fround(2147483648.0)) {
    $2_1 = ~~$0;
    break block1;
   }
   $2_1 = -2147483648;
  }
  HEAP32[273600] = $2_1;
  $0 = HEAPF32[66476];
  block3 : {
   if (Math_fround(Math_abs($0)) < Math_fround(2147483648.0)) {
    $1_1 = ~~$0;
    break block3;
   }
   $1_1 = -2147483648;
  }
  HEAP32[273604] = $1_1;
  HEAPF32[273603] = HEAPF32[66475] * HEAPF32[($2_1 << 2) + 262768 >> 2];
  HEAPF32[273609] = HEAPF32[66481];
  HEAPF32[273610] = HEAPF32[66482];
  HEAPF32[273611] = HEAPF32[66483];
  HEAPF32[273612] = HEAPF32[66485];
 }
 
 function $11() {
  var $0 = Math_fround(0), $1_1 = Math_fround(0), $2_1 = 0, $3 = Math_fround(0), $4 = 0, $5 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0, $9_1 = 0, $10_1 = Math_fround(0), $11_1 = 0, $12_1 = 0, $13 = Math_fround(0), $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = Math_fround(0), $21_1 = Math_fround(0), $22_1 = Math_fround(0), $23_1 = Math_fround(0), $24_1 = 0, $25_1 = Math_fround(0), $26_1 = Math_fround(0), $27_1 = 0, $28_1 = 0, $29_1 = Math_fround(0), $30_1 = Math_fround(0), $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = Math_fround(0), $35_1 = Math_fround(0), $36_1 = Math_fround(0), $37_1 = Math_fround(0), $38 = Math_fround(0), $39_1 = Math_fround(0), $40_1 = 0, $41 = Math_fround(0), $42 = Math_fround(0), $43_1 = Math_fround(0), $44 = Math_fround(0), $45 = Math_fround(0), $46_1 = Math_fround(0), $47 = Math_fround(0), $48 = Math_fround(0), $49 = Math_fround(0), $50 = Math_fround(0);
  $2_1 = global$0 - 256 | 0;
  global$0 = $2_1;
  $21_1 = HEAPF32[273601];
  $37_1 = Math_fround($21_1 * Math_fround(77.0));
  $38 = Math_fround($21_1 + Math_fround(31.0));
  $8_1 = HEAP32[273600];
  $29_1 = Math_fround(HEAPF32[($8_1 << 2) + 262816 >> 2] * Math_fround(.30000001192092896));
  $39_1 = Math_fround(Math_fround(.18000000715255737) - $29_1);
  $40_1 = ($8_1 | 0) != 7;
  while (1) {
   $0 = Math_fround(Math_fround($14_1 >>> 0) * Math_fround(10.0));
   $18_1 = Math_fround($0 + Math_fround(-1600.0));
   $1_1 = Math_fround($18_1 * Math_fround(3.5000001080334187e-03));
   $3 = $1_1;
   $1_1 = Math_fround(Math_floor($1_1));
   $17_1 = Math_fround($3 - $1_1);
   $3 = Math_fround(Math_fround($17_1 * $17_1) * $17_1);
   $30_1 = Math_fround($18_1 * Math_fround(1.5999999595806003e-03));
   $25_1 = Math_fround($38 + $30_1);
   $19_1 = Math_fround($25_1 * Math_fround(1.1799999475479126));
   $41 = Math_fround($3 * Math_fround(Math_fround(Math_fround(Math_fround($17_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $17_1) + Math_fround(10.0)));
   $22_1 = Math_fround($17_1 + Math_fround(-1.0));
   $24_1 = Math_imul($14_1, 668265263);
   $11_1 = 320;
   $15_1 = 320 - $14_1 | 0;
   $26_1 = Math_fround($18_1 * Math_fround(.006000000052154064));
   $42 = Math_fround($18_1 * Math_fround(2.5919999461621046e-03));
   $43_1 = Math_fround(Math_fround($18_1 * Math_fround(1.8879998242482543e-03)) + Math_fround(3.0999999046325684));
   $44 = Math_fround($25_1 * Math_fround(1.6200000047683716));
   $45 = Math_fround($19_1 + Math_fround(3.0999999046325684));
   $16_1 = Math_imul(Math_fround(Math_abs($1_1)) < Math_fround(2147483648.0) ? ~~$1_1 : -2147483648, 668265263);
   $12_1 = $16_1 + 668265263 | 0;
   $1_1 = Math_fround($0 + Math_fround(-700.0));
   $46_1 = Math_fround($1_1 * $1_1);
   $47 = Math_fround($18_1 * $18_1);
   $8_1 = 0;
   $5 = $31_1;
   while (1) {
    $19_1 = Math_fround($8_1 >>> 0);
    $20_1 = Math_fround($19_1 * Math_fround(10.0));
    $1_1 = Math_fround($20_1 + Math_fround(-1600.0));
    $10_1 = Math_fround($1_1 * Math_fround(1.5999999595806003e-03));
    $0 = Math_fround($10_1 + $21_1);
    $13 = $0;
    $3 = Math_fround($43_1 + Math_fround($0 * Math_fround(1.6200000047683716)));
    $23_1 = $3;
    $0 = Math_fround(Math_fround(Math_fround($0 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + $42);
    $7_1 = Math_fround(Math_fround(Math_fround($3 * Math_fround(1.6200000047683716)) + Math_fround(3.0999999046325684)) + Math_fround($0 * Math_fround(1.1799999475479126)));
    $3 = Math_fround(Math_fround(Math_fround($3 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($0 * Math_fround(1.6200000047683716)));
    $12($2_1 + 144 | 0, $13, $23_1, $7_1, Math_fround(Math_fround(Math_fround($3 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($7_1 * Math_fround(1.6200000047683716))), $30_1, $0, $3, Math_fround(Math_fround(Math_fround($3 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($7_1 * Math_fround(-1.1799999475479126))));
    $0 = Math_fround($45 + Math_fround($1_1 * Math_fround(2.5919999461621046e-03)));
    $13 = $0;
    $3 = Math_fround(Math_fround(Math_fround($1_1 * Math_fround(-1.8879998242482543e-03)) + Math_fround(7.300000190734863)) + $44);
    $7_1 = Math_fround(Math_fround(Math_fround($3 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($0 * Math_fround(1.6200000047683716)));
    $0 = Math_fround(Math_fround(Math_fround($3 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($0 * Math_fround(-1.1799999475479126)));
    $12($2_1 + 128 | 0, $10_1, $13, $7_1, Math_fround(Math_fround(Math_fround($0 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($7_1 * Math_fround(1.6200000047683716))), $25_1, $3, $0, Math_fround(Math_fround(Math_fround($0 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($7_1 * Math_fround(-1.1799999475479126))));
    $0 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$2_1 + 148 >> 2] * Math_fround(.5)) + HEAPF32[$2_1 + 144 >> 2]) + Math_fround(HEAPF32[$2_1 + 152 >> 2] * Math_fround(.25))) * Math_fround(121.42857360839844)) + $1_1) * Math_fround(1.7000000225380063e-03)) + $21_1);
    $13 = $0;
    $3 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$2_1 + 132 >> 2] * Math_fround(.5)) + HEAPF32[$2_1 + 128 >> 2]) + Math_fround(HEAPF32[$2_1 + 136 >> 2] * Math_fround(.25))) * Math_fround(121.42857360839844)) + $18_1);
    $7_1 = Math_fround(Math_fround(Math_fround($3 * Math_fround(.002005999907851219)) + Math_fround(3.0999999046325684)) + Math_fround($0 * Math_fround(1.6200000047683716)));
    $23_1 = $7_1;
    $0 = Math_fround(Math_fround(Math_fround($0 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($3 * Math_fround(2.7540000155568123e-03)));
    $10_1 = Math_fround(Math_fround(Math_fround($0 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($7_1 * Math_fround(1.6200000047683716)));
    $7_1 = Math_fround(Math_fround(Math_fround($0 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($7_1 * Math_fround(-1.1799999475479126)));
    $12($2_1 + 112 | 0, $13, $23_1, $10_1, Math_fround(Math_fround(Math_fround($7_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($10_1 * Math_fround(1.6200000047683716))), Math_fround($3 * Math_fround(1.7000000225380063e-03)), $0, $7_1, Math_fround(Math_fround(Math_fround($7_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($10_1 * Math_fround(-1.1799999475479126))));
    $0 = Math_fround(Math_fround($1_1 * Math_fround(3.5000001080334187e-03)) + $21_1);
    $7_1 = Math_fround(Math_floor($0));
    $0 = Math_fround($0 - $7_1);
    $3 = Math_fround(Math_fround(Math_fround($0 * $0) * $0) * Math_fround(Math_fround(Math_fround(Math_fround($0 * Math_fround(6.0)) + Math_fround(-15.0)) * $0) + Math_fround(10.0)));
    $6_1 = Math_imul(Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0) ? ~~$7_1 : -2147483648, 374761393);
    $4 = $12_1 + $6_1 | 0;
    $4 = Math_imul($4 >>> 13 ^ $4, 1274126177);
    $4 = (($4 >>> 16 ^ $4) & 255) << 2;
    $10_1 = Math_fround(Math_fround(HEAPF32[$4 + 1091328 >> 2] * $22_1) + Math_fround(HEAPF32[$4 + 1090304 >> 2] * $0));
    $4 = $6_1 + 374761393 | 0;
    $9_1 = $16_1 + $4 | 0;
    $9_1 = Math_imul($9_1 >>> 13 ^ $9_1, 1274126177);
    $9_1 = (($9_1 >>> 16 ^ $9_1) & 255) << 2;
    $13 = Math_fround($0 + Math_fround(-1.0));
    $6_1 = $6_1 + $16_1 | 0;
    $6_1 = Math_imul($6_1 >>> 13 ^ $6_1, 1274126177);
    $6_1 = (($6_1 >>> 16 ^ $6_1) & 255) << 2;
    $0 = Math_fround(Math_fround(HEAPF32[$6_1 + 1091328 >> 2] * $17_1) + Math_fround(HEAPF32[$6_1 + 1090304 >> 2] * $0));
    $0 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$9_1 + 1090304 >> 2] * $13) - $0) + Math_fround(HEAPF32[$9_1 + 1091328 >> 2] * $17_1)) * $3) + $0);
    $6_1 = $4 + $12_1 | 0;
    $6_1 = Math_imul($6_1 >>> 13 ^ $6_1, 1274126177);
    $6_1 = (($6_1 >>> 16 ^ $6_1) & 255) << 2;
    $0 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($41 * Math_fround(Math_fround($10_1 - $0) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$6_1 + 1090304 >> 2] * $13) - $10_1) + Math_fround(HEAPF32[$6_1 + 1091328 >> 2] * $22_1)) * $3))) + $0) * Math_fround(341.0)) + Math_fround(Math_sqrt(Math_fround(Math_fround($1_1 * $1_1) + $47)))) * Math_fround(.001369863050058484)) + Math_fround(-.232876718044281));
    $0 = $0 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($0, Math_fround(1.0)));
    $3 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$2_1 + 116 >> 2] * Math_fround(.5)) + HEAPF32[$2_1 + 112 >> 2]) + Math_fround(HEAPF32[$2_1 + 120 >> 2] * Math_fround(.25))) + Math_fround(HEAPF32[$2_1 + 124 >> 2] * Math_fround(.125))) * Math_fround(.6666666865348816)) + Math_fround(.4166666567325592));
    $3 = $3 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($3, Math_fround(1.0)));
    $3 = Math_fround(Math_fround(Math_fround(Math_fround($0 * $0) * Math_fround($39_1 + Math_fround(Math_fround($3 * $3) * Math_fround(Math_fround(3.0) - Math_fround($3 + $3))))) * Math_fround(Math_fround(3.0) - Math_fround($0 + $0))) + $29_1);
    $6_1 = ($8_1 | 0) < ($14_1 | 0) ? $8_1 : $14_1;
    $4 = ($11_1 | 0) < ($15_1 | 0) ? $11_1 : $15_1;
    $0 = Math_fround(Math_min(Math_fround(Math_fround((($4 | 0) > ($6_1 | 0) ? $6_1 : $4) >>> 0) * Math_fround(.0714285746216774)), Math_fround(1.0)));
    $10_1 = Math_fround(Math_fround(3.0) - Math_fround($0 + $0));
    $4 = $5 + 1094464 | 0;
    if ($40_1) {
     $7_1 = Math_fround(0.0)
    } else {
     $7_1 = Math_fround($20_1 + Math_fround(-980.0));
     $7_1 = Math_fround($43(Math_fround(Math_fround(Math_sqrt(Math_fround(Math_fround($7_1 * $7_1) + $46_1))) * Math_fround(-.004761904943734407))) * Math_fround(1.5));
    }
    HEAPF32[$4 >> 2] = Math_fround($3 + $7_1) * Math_fround(Math_fround(Math_fround(Math_fround($0 * $0) * Math_fround(.75)) * $10_1) + Math_fround(.25));
    $7_1 = Math_fround(Math_fround($1_1 * Math_fround(.006000000052154064)) + $21_1);
    $0 = $26_1;
    $13 = Math_fround(0.0);
    $20_1 = Math_fround(0.0);
    $32_1 = global$0 - 16 | 0;
    global$0 = $32_1;
    $27_1 = 5;
    $10_1 = Math_fround(1.0);
    while (1) {
     $1_1 = Math_fround(Math_floor($0));
     block2 : {
      if (Math_fround(Math_abs($1_1)) < Math_fround(2147483648.0)) {
       $4 = ~~$1_1;
       break block2;
      }
      $4 = -2147483648;
     }
     $4 = Math_imul($4, 668265263);
     $48 = Math_fround($10_1 * Math_fround(1.5499999523162842));
     $1_1 = Math_fround($0 - $1_1);
     $49 = Math_fround(Math_fround(Math_fround($1_1 * $1_1) * $1_1) * Math_fround(Math_fround(Math_fround(Math_fround($1_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $1_1) + Math_fround(10.0)));
     $3 = Math_fround(Math_floor($7_1));
     block4 : {
      if (Math_fround(Math_abs($3)) < Math_fround(2147483648.0)) {
       $9_1 = ~~$3;
       break block4;
      }
      $9_1 = -2147483648;
     }
     $28_1 = Math_imul($9_1, 374761393);
     $33_1 = $4 + 668265263 | 0;
     $9_1 = $28_1 + $33_1 | 0;
     $9_1 = Math_imul($9_1 >>> 13 ^ $9_1, 1274126177);
     $9_1 = (($9_1 >>> 16 ^ $9_1) & 255) << 2;
     $23_1 = Math_fround($1_1 + Math_fround(-1.0));
     $3 = Math_fround($7_1 - $3);
     $34_1 = Math_fround(Math_fround(HEAPF32[$9_1 + 1091328 >> 2] * $23_1) + Math_fround(HEAPF32[$9_1 + 1090304 >> 2] * $3));
     $9_1 = $28_1 + 374761393 | 0;
     $6_1 = $4 + $9_1 | 0;
     $6_1 = Math_imul($6_1 >>> 13 ^ $6_1, 1274126177);
     $6_1 = (($6_1 >>> 16 ^ $6_1) & 255) << 2;
     $35_1 = Math_fround($3 + Math_fround(-1.0));
     $4 = $4 + $28_1 | 0;
     $4 = Math_imul($4 >>> 13 ^ $4, 1274126177);
     $4 = (($4 >>> 16 ^ $4) & 255) << 2;
     $36_1 = Math_fround(Math_fround(HEAPF32[$4 + 1091328 >> 2] * $1_1) + Math_fround(HEAPF32[$4 + 1090304 >> 2] * $3));
     $50 = Math_fround(Math_fround(Math_fround(HEAPF32[$6_1 + 1090304 >> 2] * $35_1) - $36_1) + Math_fround(HEAPF32[$6_1 + 1091328 >> 2] * $1_1));
     $1_1 = Math_fround(Math_fround(Math_fround($3 * $3) * $3) * Math_fround(Math_fround(Math_fround(Math_fround($3 * Math_fround(6.0)) + Math_fround(-15.0)) * $3) + Math_fround(10.0)));
     $3 = Math_fround(Math_fround($50 * $1_1) + $36_1);
     $4 = $9_1 + $33_1 | 0;
     $4 = Math_imul($4 >>> 13 ^ $4, 1274126177);
     $4 = (($4 >>> 16 ^ $4) & 255) << 2;
     $13 = Math_fround(Math_fround($48 * Math_fround(Math_fround($49 * Math_fround(Math_fround($34_1 - $3) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$4 + 1090304 >> 2] * $35_1) - $34_1) + Math_fround(HEAPF32[$4 + 1091328 >> 2] * $23_1)) * $1_1))) + $3)) + $13);
     $1_1 = Math_fround($0 * Math_fround(1.1799999475479126));
     $0 = Math_fround(Math_fround(Math_fround($0 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($7_1 * Math_fround(-1.1799999475479126)));
     $20_1 = Math_fround($20_1 + $10_1);
     $7_1 = Math_fround(Math_fround($1_1 + Math_fround(3.0999999046325684)) + Math_fround($7_1 * Math_fround(1.6200000047683716)));
     $10_1 = Math_fround($10_1 * Math_fround(.5));
     $27_1 = $27_1 - 1 | 0;
     if ($27_1) {
      continue
     }
     break;
    };
    global$0 = $32_1 + 16 | 0;
    $9_1 = $5 + 265952 | 0;
    $1_1 = Math_fround(Math_fround(Math_fround($13 * Math_fround(1.25)) / $20_1) * Math_fround(2.5));
    $0 = Math_fround($37_1 + $19_1);
    block6 : {
     if (Math_fround(Math_abs($0)) < Math_fround(2147483648.0)) {
      $4 = ~~$0;
      break block6;
     }
     $4 = -2147483648;
    }
    $6_1 = $24_1 + Math_imul($4, 374761393) | 0;
    $6_1 = Math_imul($6_1 >>> 13 ^ $6_1, 1274126177);
    HEAPF32[$9_1 >> 2] = $1_1 + Math_fround(Math_fround(($6_1 >>> 16 ^ $6_1) >>> 0) * Math_fround(3.4924596548080444e-10));
    $5 = $5 + 4 | 0;
    $8_1 = $8_1 + 1 | 0;
    $11_1 = $11_1 - 1 | 0;
    if (($11_1 | 0) != -1) {
     continue
    }
    break;
   };
   $31_1 = $31_1 + 1284 | 0;
   $14_1 = $14_1 + 1 | 0;
   if (($14_1 | 0) != 321) {
    continue
   }
   break;
  };
  HEAP32[$2_1 + 236 >> 2] = 1094464;
  HEAP32[$2_1 + 232 >> 2] = 1024416809;
  HEAP32[$2_1 + 240 >> 2] = 0;
  HEAP32[$2_1 + 244 >> 2] = 0;
  HEAP32[$2_1 + 248 >> 2] = 0;
  HEAP32[$2_1 + 252 >> 2] = 0;
  HEAP32[$2_1 + 224 >> 2] = 64;
  HEAP32[$2_1 + 228 >> 2] = 1029785518;
  HEAP32[$2_1 + 80 >> 2] = 64;
  HEAP32[$2_1 + 84 >> 2] = 1029785518;
  HEAP32[$2_1 + 96 >> 2] = 0;
  HEAP32[$2_1 + 100 >> 2] = 0;
  HEAP32[$2_1 + 104 >> 2] = 0;
  HEAP32[$2_1 + 108 >> 2] = 0;
  $5 = HEAP32[$2_1 + 236 >> 2];
  HEAP32[$2_1 + 88 >> 2] = HEAP32[$2_1 + 232 >> 2];
  HEAP32[$2_1 + 92 >> 2] = $5;
  $14(265952, Math_fround(10.0), $2_1 + 80 | 0);
  $12_1 = $36(22527680, 265952, 412164);
  $4 = 103040;
  $9_1 = 0;
  while (1) {
   $0 = HEAPF32[5734445];
   $16_1 = $4;
   $15_1 = $9_1;
   while (1) {
    $6_1 = ($15_1 << 2) + 22527676 | 0;
    $11_1 = $15_1;
    while (1) {
     $11_1 = $11_1 + 1 | 0;
     $6_1 = $6_1 + 4 | 0;
     $3 = HEAPF32[$6_1 >> 2];
     if ($0 > $3) {
      continue
     }
     break;
    };
    $15_1 = $11_1 - 1 | 0;
    $8_1 = $12_1 + ($16_1 << 2) | 0;
    $5 = $16_1;
    while (1) {
     $5 = $5 - 1 | 0;
     $1_1 = HEAPF32[$8_1 >> 2];
     $14_1 = $8_1 - 4 | 0;
     $8_1 = $14_1;
     if ($0 < $1_1) {
      continue
     }
     break;
    };
    $16_1 = $5 + 1 | 0;
    if (($15_1 | 0) <= ($16_1 | 0)) {
     HEAPF32[$6_1 >> 2] = $1_1;
     HEAPF32[$8_1 + 4 >> 2] = $3;
     $16_1 = $5;
     $15_1 = $11_1;
    }
    if (($15_1 | 0) <= ($16_1 | 0)) {
     continue
    }
    break;
   };
   $9_1 = ($16_1 | 0) < 102525 ? $15_1 : $9_1;
   $4 = ($15_1 | 0) > 102525 ? $16_1 : $4;
   if (($9_1 | 0) < ($4 | 0)) {
    continue
   }
   break;
  };
  $8_1 = 0;
  $0 = HEAPF32[5734445];
  $1_1 = Math_fround(0.0);
  while (1) {
   $1_1 = Math_fround(Math_fround(HEAPF32[$8_1 + 466912 >> 2] * Math_fround(.012345679104328156)) + Math_fround(Math_fround(HEAPF32[$8_1 + 466908 >> 2] * Math_fround(.012345679104328156)) + Math_fround(Math_fround(HEAPF32[$8_1 + 466904 >> 2] * Math_fround(.012345679104328156)) + Math_fround(Math_fround(HEAPF32[$8_1 + 466900 >> 2] * Math_fround(.012345679104328156)) + Math_fround(Math_fround(HEAPF32[$8_1 + 466896 >> 2] * Math_fround(.012345679104328156)) + Math_fround(Math_fround(HEAPF32[$8_1 + 466892 >> 2] * Math_fround(.012345679104328156)) + Math_fround(Math_fround(HEAPF32[$8_1 + 466888 >> 2] * Math_fround(.012345679104328156)) + Math_fround(Math_fround(HEAPF32[$8_1 + 466884 >> 2] * Math_fround(.012345679104328156)) + Math_fround(Math_fround(HEAPF32[$8_1 + 466880 >> 2] * Math_fround(.012345679104328156)) + $1_1)))))))));
   $8_1 = $8_1 + 1284 | 0;
   if (($8_1 | 0) != 11556) {
    continue
   }
   break;
  };
  $0 = Math_fround(Math_fround(1.0) / Math_fround(Math_max(Math_fround($0 - $1_1), Math_fround(1.0))));
  $3 = Math_fround(Math_fround(HEAPF32[(HEAP32[273600] << 2) + 262864 >> 2] * Math_fround(1.25)) * HEAPF32[273602]);
  $8_1 = -412160;
  while (1) {
   $11_1 = $8_1 + 678112 | 0;
   HEAPF32[$11_1 >> 2] = Math_fround($3 * Math_fround(HEAPF32[$11_1 >> 2] - $1_1)) * $0;
   if ($8_1) {
    $11_1 = $8_1 + 678116 | 0;
    HEAPF32[$11_1 >> 2] = Math_fround($3 * Math_fround(HEAPF32[$11_1 >> 2] - $1_1)) * $0;
    $8_1 = $8_1 + 8 | 0;
    continue;
   } else {
    $9_1 = 0;
    $24_1 = 1506640;
    while (1) {
     $0 = Math_fround($9_1 >>> 0);
     $1_1 = Math_fround($0 * Math_fround(.04500000178813934));
     $3 = $1_1;
     $1_1 = Math_fround(Math_floor($1_1));
     $7_1 = Math_fround($3 - $1_1);
     $20_1 = Math_fround(Math_fround(Math_fround($7_1 * $7_1) * $7_1) * Math_fround(Math_fround(Math_fround(Math_fround($7_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $7_1) + Math_fround(10.0)));
     $0 = Math_fround(Math_fround($0 * Math_fround(.1599999964237213)) + $21_1);
     $3 = $0;
     $0 = Math_fround(Math_floor($0));
     $10_1 = Math_fround($3 - $0);
     $18_1 = Math_fround(Math_fround(Math_fround($10_1 * $10_1) * $10_1) * Math_fround(Math_fround(Math_fround(Math_fround($10_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $10_1) + Math_fround(10.0)));
     $17_1 = Math_fround($7_1 + Math_fround(-1.0));
     $22_1 = Math_fround($10_1 + Math_fround(-1.0));
     $6_1 = Math_imul(Math_fround(Math_abs($1_1)) < Math_fround(2147483648.0) ? ~~$1_1 : -2147483648, 668265263);
     $14_1 = $6_1 + 668265263 | 0;
     $15_1 = Math_imul(Math_fround(Math_abs($0)) < Math_fround(2147483648.0) ? ~~$0 : -2147483648, 668265263);
     $16_1 = $15_1 + 668265263 | 0;
     $8_1 = 0;
     $11_1 = $24_1;
     while (1) {
      $19_1 = Math_fround($8_1 >>> 0);
      $1_1 = Math_fround($19_1 * Math_fround(.1599999964237213));
      $3 = Math_fround(Math_floor($1_1));
      $1_1 = Math_fround($1_1 - $3);
      $0 = Math_fround(Math_fround(Math_fround($1_1 * $1_1) * $1_1) * Math_fround(Math_fround(Math_fround(Math_fround($1_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $1_1) + Math_fround(10.0)));
      $5 = Math_imul(Math_fround(Math_abs($3)) < Math_fround(2147483648.0) ? ~~$3 : -2147483648, 374761393);
      $12_1 = $16_1 + $5 | 0;
      $12_1 = Math_imul($12_1 >>> 13 ^ $12_1, 1274126177);
      $12_1 = (($12_1 >>> 16 ^ $12_1) & 255) << 2;
      $3 = Math_fround(Math_fround(HEAPF32[$12_1 + 1091328 >> 2] * $22_1) + Math_fround(HEAPF32[$12_1 + 1090304 >> 2] * $1_1));
      $12_1 = $5 + 374761393 | 0;
      $4 = $15_1 + $12_1 | 0;
      $4 = Math_imul($4 >>> 13 ^ $4, 1274126177);
      $4 = (($4 >>> 16 ^ $4) & 255) << 2;
      $13 = Math_fround($1_1 + Math_fround(-1.0));
      $5 = $5 + $15_1 | 0;
      $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
      $5 = (($5 >>> 16 ^ $5) & 255) << 2;
      $1_1 = Math_fround(Math_fround(HEAPF32[$5 + 1091328 >> 2] * $10_1) + Math_fround(HEAPF32[$5 + 1090304 >> 2] * $1_1));
      $1_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$4 + 1090304 >> 2] * $13) - $1_1) + Math_fround(HEAPF32[$4 + 1091328 >> 2] * $10_1)) * $0) + $1_1);
      $5 = $12_1 + $16_1 | 0;
      $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
      $5 = (($5 >>> 16 ^ $5) & 255) << 2;
      $13 = Math_fround(Math_fround(Math_fround($18_1 * Math_fround(Math_fround($3 - $1_1) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$5 + 1090304 >> 2] * $13) - $3) + Math_fround(HEAPF32[$5 + 1091328 >> 2] * $22_1)) * $0))) + $1_1) * Math_fround(.3100000023841858));
      $1_1 = Math_fround(Math_fround($19_1 * Math_fround(.04500000178813934)) + $21_1);
      $3 = Math_fround(Math_floor($1_1));
      $1_1 = Math_fround($1_1 - $3);
      $0 = Math_fround(Math_fround(Math_fround($1_1 * $1_1) * $1_1) * Math_fround(Math_fround(Math_fround(Math_fround($1_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $1_1) + Math_fround(10.0)));
      $5 = Math_imul(Math_fround(Math_abs($3)) < Math_fround(2147483648.0) ? ~~$3 : -2147483648, 374761393);
      $12_1 = $14_1 + $5 | 0;
      $12_1 = Math_imul($12_1 >>> 13 ^ $12_1, 1274126177);
      $12_1 = (($12_1 >>> 16 ^ $12_1) & 255) << 2;
      $3 = Math_fround(Math_fround(HEAPF32[$12_1 + 1091328 >> 2] * $17_1) + Math_fround(HEAPF32[$12_1 + 1090304 >> 2] * $1_1));
      $12_1 = $5 + 374761393 | 0;
      $4 = $6_1 + $12_1 | 0;
      $4 = Math_imul($4 >>> 13 ^ $4, 1274126177);
      $4 = (($4 >>> 16 ^ $4) & 255) << 2;
      $19_1 = Math_fround($1_1 + Math_fround(-1.0));
      $5 = $5 + $6_1 | 0;
      $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
      $5 = (($5 >>> 16 ^ $5) & 255) << 2;
      $1_1 = Math_fround(Math_fround(HEAPF32[$5 + 1091328 >> 2] * $7_1) + Math_fround(HEAPF32[$5 + 1090304 >> 2] * $1_1));
      $1_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$4 + 1090304 >> 2] * $19_1) - $1_1) + Math_fround(HEAPF32[$4 + 1091328 >> 2] * $7_1)) * $0) + $1_1);
      $5 = $12_1 + $14_1 | 0;
      $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
      $5 = (($5 >>> 16 ^ $5) & 255) << 2;
      HEAPF32[$11_1 >> 2] = Math_fround(Math_fround(Math_fround(Math_fround($20_1 * Math_fround(Math_fround($3 - $1_1) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$5 + 1090304 >> 2] * $19_1) - $3) + Math_fround(HEAPF32[$5 + 1091328 >> 2] * $17_1)) * $0))) + $1_1) * Math_fround(.4650000035762787)) + Math_fround(.5600000023841858)) + $13;
      $11_1 = $11_1 + 4 | 0;
      $8_1 = $8_1 + 1 | 0;
      if (($8_1 | 0) != 321) {
       continue
      }
      break;
     };
     $24_1 = $24_1 + 1284 | 0;
     $9_1 = $9_1 + 1 | 0;
     if (($9_1 | 0) != 321) {
      continue
     }
     break;
    };
    HEAP32[$2_1 + 212 >> 2] = 1506640;
    $6_1 = 0;
    HEAP32[$2_1 + 208 >> 2] = 0;
    HEAP32[$2_1 + 200 >> 2] = 1017370378;
    HEAP32[$2_1 + 204 >> 2] = 0;
    HEAP32[$2_1 + 216 >> 2] = 0;
    HEAP32[$2_1 + 220 >> 2] = 0;
    HEAP32[$2_1 + 192 >> 2] = 3;
    HEAP32[$2_1 + 196 >> 2] = 0;
    HEAP32[$2_1 + 48 >> 2] = 3;
    HEAP32[$2_1 + 52 >> 2] = 0;
    HEAP32[$2_1 + 56 >> 2] = 1017370378;
    HEAP32[$2_1 + 60 >> 2] = 0;
    HEAP32[$2_1 + 72 >> 2] = 0;
    HEAP32[$2_1 + 76 >> 2] = 0;
    $5 = HEAP32[$2_1 + 212 >> 2];
    HEAP32[$2_1 + 64 >> 2] = HEAP32[$2_1 + 208 >> 2];
    HEAP32[$2_1 + 68 >> 2] = $5;
    $14_1 = 265952;
    $14(265952, Math_fround(10.0), $2_1 + 48 | 0);
    HEAP32[$2_1 + 180 >> 2] = 1506640;
    HEAP32[$2_1 + 176 >> 2] = 0;
    HEAP32[$2_1 + 168 >> 2] = 1028443341;
    HEAP32[$2_1 + 172 >> 2] = 0;
    HEAP32[$2_1 + 184 >> 2] = 0;
    HEAP32[$2_1 + 188 >> 2] = 0;
    HEAP32[$2_1 + 160 >> 2] = 7;
    HEAP32[$2_1 + 164 >> 2] = 1011129254;
    HEAP32[$2_1 + 16 >> 2] = 7;
    HEAP32[$2_1 + 20 >> 2] = 1011129254;
    HEAP32[$2_1 + 24 >> 2] = 1028443341;
    HEAP32[$2_1 + 28 >> 2] = 0;
    HEAP32[$2_1 + 40 >> 2] = 0;
    HEAP32[$2_1 + 44 >> 2] = 0;
    $5 = HEAP32[$2_1 + 180 >> 2];
    HEAP32[$2_1 + 32 >> 2] = HEAP32[$2_1 + 176 >> 2];
    HEAP32[$2_1 + 36 >> 2] = $5;
    $14(265952, Math_fround(10.0), $2_1 + 16 | 0);
    $1_1 = HEAPF32[273602];
    $20_1 = Math_fround(Math_fround(1.0) / $1_1);
    $18_1 = Math_fround($1_1 * Math_fround(62.0));
    $5 = HEAP32[273600] != 3;
    while (1) {
     $1_1 = Math_fround($6_1 >>> 0);
     $22_1 = Math_fround(Math_fround($1_1 * Math_fround(.09000000357627869)) + $21_1);
     $19_1 = Math_fround($22_1 * Math_fround(1.6200000047683716));
     $13 = Math_fround(Math_fround($22_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684));
     $1_1 = Math_fround(Math_fround($1_1 * Math_fround(10.0)) + Math_fround(-1600.0));
     $17_1 = Math_fround($1_1 * $1_1);
     $8_1 = $14_1;
     $11_1 = 0;
     while (1) {
      $0 = Math_fround($11_1 >>> 0);
      $1_1 = Math_fround(Math_fround($0 * Math_fround(10.0)) + Math_fround(-1600.0));
      $3 = Math_fround(Math_sqrt(Math_fround(Math_fround($1_1 * $1_1) + $17_1)));
      $1_1 = HEAPF32[$8_1 >> 2];
      if (!$5) {
       $23_1 = Math_fround($0 * Math_fround(.09000000357627869));
       $7_1 = Math_fround($13 + Math_fround($0 * Math_fround(.14580000936985016)));
       $26_1 = $7_1;
       $0 = Math_fround(Math_fround(Math_fround($0 * Math_fround(-.10620000213384628)) + Math_fround(7.300000190734863)) + $19_1);
       $10_1 = Math_fround(Math_fround(Math_fround($0 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($7_1 * Math_fround(1.6200000047683716)));
       $7_1 = Math_fround(Math_fround(Math_fround($0 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($7_1 * Math_fround(-1.1799999475479126)));
       $12($2_1, $23_1, $26_1, $10_1, Math_fround(Math_fround(Math_fround($7_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($10_1 * Math_fround(1.6200000047683716))), $22_1, $0, $7_1, Math_fround(Math_fround(Math_fround($7_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($10_1 * Math_fround(-1.1799999475479126))));
       $0 = Math_fround(Math_fround($3 * Math_fround(.004545454401522875)) + Math_fround(-.9090908765792847));
       $0 = $0 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($0, Math_fround(1.0)));
       $10_1 = Math_fround(Math_fround($0 * $0) * Math_fround(Math_fround(3.0) - Math_fround($0 + $0)));
       $0 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$2_1 + 4 >> 2] * Math_fround(.5)) + HEAPF32[$2_1 >> 2]) + Math_fround(HEAPF32[$2_1 + 8 >> 2] * Math_fround(.25))) * Math_fround(6.428571701049805)) + $1_1) * Math_fround(.016129031777381897)) * $20_1);
       $7_1 = Math_fround(Math_floor($0));
       $0 = Math_fround(Math_fround(Math_fround($0 + Math_fround(-.30000001192092896)) - $7_1) * Math_fround(3.125));
       $0 = $0 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($0, Math_fround(1.0)));
       $1_1 = Math_fround(Math_fround($10_1 * Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($0 * $0) * Math_fround(Math_fround(3.0) - Math_fround($0 + $0))) + $7_1) * $18_1) - $1_1)) + $1_1);
      }
      $0 = Math_fround(Math_fround($3 * Math_fround(2.8571428265422583e-03)) + Math_fround(-.20000000298023224));
      $0 = $0 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($0, Math_fround(1.0)));
      HEAPF32[$8_1 >> 2] = $1_1 * Math_fround(Math_fround(Math_fround(Math_fround($0 * $0) * Math_fround(.8999999761581421)) * Math_fround(Math_fround(3.0) - Math_fround($0 + $0))) + Math_fround(.10000000149011612));
      $8_1 = $8_1 + 4 | 0;
      $11_1 = $11_1 + 1 | 0;
      if (($11_1 | 0) != 321) {
       continue
      }
      break;
     };
     $14_1 = $14_1 + 1284 | 0;
     $6_1 = $6_1 + 1 | 0;
     if (($6_1 | 0) != 321) {
      continue
     }
     break;
    };
    $5 = 0;
    $35(678128, 412164);
    $6_1 = 1;
    while (1) {
     $11_1 = 0;
     while (1) {
      $8_1 = $5 + $11_1 | 0;
      $1_1 = Math_fround(HEAPF32[$8_1 + 268524 >> 2] - HEAPF32[$8_1 + 265956 >> 2]);
      $0 = Math_fround($1_1 * $1_1);
      $1_1 = Math_fround(HEAPF32[$8_1 + 267244 >> 2] - HEAPF32[$8_1 + 267236 >> 2]);
      HEAPF32[$8_1 + 679416 >> 2] = Math_fround(Math_sqrt(Math_fround($0 + Math_fround($1_1 * $1_1)))) * Math_fround(.05000000074505806);
      $11_1 = $11_1 + 4 | 0;
      if (($11_1 | 0) != 1276) {
       continue
      }
      break;
     };
     $5 = $5 + 1284 | 0;
     $6_1 = $6_1 + 1 | 0;
     if (($6_1 | 0) != 320) {
      continue
     }
     break;
    };
    global$0 = $2_1 + 256 | 0;
   }
   break;
  };
 }
 
 function $12($0, $1_1, $2_1, $3, $4, $5, $6_1, $7_1, $8_1) {
  var $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = Math_fround(0);
  $10_1 = Math_fround(Math_trunc($4)) > $4;
  if (Math_fround(Math_abs($4)) < Math_fround(2147483648.0)) {
   $9_1 = ~~$4
  } else {
   $9_1 = -2147483648
  }
  $11_1 = $9_1 - $10_1 | 0;
  $10_1 = Math_imul($11_1, 374761393);
  $9_1 = Math_fround(Math_trunc($8_1)) > $8_1;
  if (Math_fround(Math_abs($8_1)) < Math_fround(2147483648.0)) {
   $12_1 = ~~$8_1
  } else {
   $12_1 = -2147483648
  }
  $9_1 = $12_1 - $9_1 | 0;
  $8_1 = Math_fround($8_1 - Math_fround($9_1 | 0));
  $17_1 = Math_fround(Math_fround(Math_fround($8_1 * $8_1) * $8_1) * Math_fround(Math_fround(Math_fround(Math_fround($8_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $8_1) + Math_fround(10.0)));
  $10_1 = $10_1 + Math_imul($9_1, 668265263) | 0;
  $9_1 = $10_1 + 668265263 | 0;
  $9_1 = Math_imul($9_1 >>> 13 ^ $9_1, 1274126177);
  $9_1 = (($9_1 >>> 16 ^ $9_1) & 255) << 3;
  $13 = Math_fround($8_1 + Math_fround(-1.0));
  $4 = Math_fround($4 - Math_fround($11_1 | 0));
  $14_1 = Math_fround(Math_fround(HEAPF32[$9_1 + 1092356 >> 2] * $13) + Math_fround(HEAPF32[$9_1 + 1092352 >> 2] * $4));
  $11_1 = $10_1 + 374761393 | 0;
  $11_1 = Math_imul($11_1 >>> 13 ^ $11_1, 1274126177);
  $11_1 = (($11_1 >>> 16 ^ $11_1) & 255) << 3;
  $15_1 = Math_fround($4 + Math_fround(-1.0));
  $9_1 = Math_imul($10_1 ^ $10_1 >>> 13, 1274126177);
  $9_1 = (($9_1 >>> 16 ^ $9_1) & 255) << 3;
  $16_1 = Math_fround(Math_fround(HEAPF32[$9_1 + 1092356 >> 2] * $8_1) + Math_fround(HEAPF32[$9_1 + 1092352 >> 2] * $4));
  $18_1 = Math_fround(Math_fround(Math_fround(HEAPF32[$11_1 + 1092352 >> 2] * $15_1) - $16_1) + Math_fround(HEAPF32[$11_1 + 1092356 >> 2] * $8_1));
  $8_1 = Math_fround(Math_fround(Math_fround($4 * $4) * $4) * Math_fround(Math_fround(Math_fround(Math_fround($4 * Math_fround(6.0)) + Math_fround(-15.0)) * $4) + Math_fround(10.0)));
  $4 = Math_fround(Math_fround($18_1 * $8_1) + $16_1);
  $10_1 = $10_1 + 1043026656 | 0;
  $10_1 = Math_imul($10_1 >>> 13 ^ $10_1, 1274126177);
  $10_1 = (($10_1 >>> 16 ^ $10_1) & 255) << 3;
  HEAPF32[$0 + 12 >> 2] = Math_fround(Math_fround($17_1 * Math_fround(Math_fround($14_1 - $4) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$10_1 + 1092352 >> 2] * $15_1) - $14_1) + Math_fround(HEAPF32[$10_1 + 1092356 >> 2] * $13)) * $8_1))) + $4) * Math_fround(1.5499999523162842);
  $10_1 = Math_fround(Math_trunc($3)) > $3;
  if (Math_fround(Math_abs($3)) < Math_fround(2147483648.0)) {
   $9_1 = ~~$3
  } else {
   $9_1 = -2147483648
  }
  $11_1 = $9_1 - $10_1 | 0;
  $10_1 = Math_imul($11_1, 374761393);
  $9_1 = Math_fround(Math_trunc($7_1)) > $7_1;
  if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
   $12_1 = ~~$7_1
  } else {
   $12_1 = -2147483648
  }
  $9_1 = $12_1 - $9_1 | 0;
  $8_1 = Math_fround($7_1 - Math_fround($9_1 | 0));
  $15_1 = Math_fround(Math_fround(Math_fround($8_1 * $8_1) * $8_1) * Math_fround(Math_fround(Math_fround(Math_fround($8_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $8_1) + Math_fround(10.0)));
  $10_1 = $10_1 + Math_imul($9_1, 668265263) | 0;
  $9_1 = $10_1 + 668265263 | 0;
  $9_1 = Math_imul($9_1 >>> 13 ^ $9_1, 1274126177);
  $9_1 = (($9_1 >>> 16 ^ $9_1) & 255) << 3;
  $7_1 = Math_fround($8_1 + Math_fround(-1.0));
  $4 = Math_fround($3 - Math_fround($11_1 | 0));
  $3 = Math_fround(Math_fround(HEAPF32[$9_1 + 1092356 >> 2] * $7_1) + Math_fround(HEAPF32[$9_1 + 1092352 >> 2] * $4));
  $11_1 = $10_1 + 374761393 | 0;
  $11_1 = Math_imul($11_1 >>> 13 ^ $11_1, 1274126177);
  $11_1 = (($11_1 >>> 16 ^ $11_1) & 255) << 3;
  $13 = Math_fround($4 + Math_fround(-1.0));
  $9_1 = Math_imul($10_1 ^ $10_1 >>> 13, 1274126177);
  $9_1 = (($9_1 >>> 16 ^ $9_1) & 255) << 3;
  $14_1 = Math_fround(Math_fround(HEAPF32[$9_1 + 1092356 >> 2] * $8_1) + Math_fround(HEAPF32[$9_1 + 1092352 >> 2] * $4));
  $16_1 = Math_fround(Math_fround(Math_fround(HEAPF32[$11_1 + 1092352 >> 2] * $13) - $14_1) + Math_fround(HEAPF32[$11_1 + 1092356 >> 2] * $8_1));
  $8_1 = Math_fround(Math_fround(Math_fround($4 * $4) * $4) * Math_fround(Math_fround(Math_fround(Math_fround($4 * Math_fround(6.0)) + Math_fround(-15.0)) * $4) + Math_fround(10.0)));
  $4 = Math_fround(Math_fround($16_1 * $8_1) + $14_1);
  $10_1 = $10_1 + 1043026656 | 0;
  $10_1 = Math_imul($10_1 >>> 13 ^ $10_1, 1274126177);
  $10_1 = (($10_1 >>> 16 ^ $10_1) & 255) << 3;
  HEAPF32[$0 + 8 >> 2] = Math_fround(Math_fround($15_1 * Math_fround(Math_fround($3 - $4) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$10_1 + 1092352 >> 2] * $13) - $3) + Math_fround(HEAPF32[$10_1 + 1092356 >> 2] * $7_1)) * $8_1))) + $4) * Math_fround(1.5499999523162842);
  $10_1 = Math_fround(Math_trunc($2_1)) > $2_1;
  if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
   $9_1 = ~~$2_1
  } else {
   $9_1 = -2147483648
  }
  $11_1 = $9_1 - $10_1 | 0;
  $10_1 = Math_imul($11_1, 374761393);
  $9_1 = Math_fround(Math_trunc($6_1)) > $6_1;
  if (Math_fround(Math_abs($6_1)) < Math_fround(2147483648.0)) {
   $12_1 = ~~$6_1
  } else {
   $12_1 = -2147483648
  }
  $9_1 = $12_1 - $9_1 | 0;
  $8_1 = Math_fround($6_1 - Math_fround($9_1 | 0));
  $13 = Math_fround(Math_fround(Math_fround($8_1 * $8_1) * $8_1) * Math_fround(Math_fround(Math_fround(Math_fround($8_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $8_1) + Math_fround(10.0)));
  $10_1 = $10_1 + Math_imul($9_1, 668265263) | 0;
  $9_1 = $10_1 + 668265263 | 0;
  $9_1 = Math_imul($9_1 >>> 13 ^ $9_1, 1274126177);
  $9_1 = (($9_1 >>> 16 ^ $9_1) & 255) << 3;
  $3 = Math_fround($8_1 + Math_fround(-1.0));
  $4 = Math_fround($2_1 - Math_fround($11_1 | 0));
  $7_1 = Math_fround(Math_fround(HEAPF32[$9_1 + 1092356 >> 2] * $3) + Math_fround(HEAPF32[$9_1 + 1092352 >> 2] * $4));
  $11_1 = $10_1 + 374761393 | 0;
  $11_1 = Math_imul($11_1 >>> 13 ^ $11_1, 1274126177);
  $11_1 = (($11_1 >>> 16 ^ $11_1) & 255) << 3;
  $2_1 = Math_fround($4 + Math_fround(-1.0));
  $9_1 = Math_imul($10_1 ^ $10_1 >>> 13, 1274126177);
  $9_1 = (($9_1 >>> 16 ^ $9_1) & 255) << 3;
  $6_1 = Math_fround(Math_fround(HEAPF32[$9_1 + 1092356 >> 2] * $8_1) + Math_fround(HEAPF32[$9_1 + 1092352 >> 2] * $4));
  $14_1 = Math_fround(Math_fround(Math_fround(HEAPF32[$11_1 + 1092352 >> 2] * $2_1) - $6_1) + Math_fround(HEAPF32[$11_1 + 1092356 >> 2] * $8_1));
  $8_1 = Math_fround(Math_fround(Math_fround($4 * $4) * $4) * Math_fround(Math_fround(Math_fround(Math_fround($4 * Math_fround(6.0)) + Math_fround(-15.0)) * $4) + Math_fround(10.0)));
  $4 = Math_fround(Math_fround($14_1 * $8_1) + $6_1);
  $10_1 = $10_1 + 1043026656 | 0;
  $10_1 = Math_imul($10_1 >>> 13 ^ $10_1, 1274126177);
  $10_1 = (($10_1 >>> 16 ^ $10_1) & 255) << 3;
  HEAPF32[$0 + 4 >> 2] = Math_fround(Math_fround($13 * Math_fround(Math_fround($7_1 - $4) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$10_1 + 1092352 >> 2] * $2_1) - $7_1) + Math_fround(HEAPF32[$10_1 + 1092356 >> 2] * $3)) * $8_1))) + $4) * Math_fround(1.5499999523162842);
  $10_1 = Math_fround(Math_trunc($1_1)) > $1_1;
  if (Math_fround(Math_abs($1_1)) < Math_fround(2147483648.0)) {
   $9_1 = ~~$1_1
  } else {
   $9_1 = -2147483648
  }
  $11_1 = $9_1 - $10_1 | 0;
  $10_1 = Math_imul($11_1, 374761393);
  $9_1 = Math_fround(Math_trunc($5)) > $5;
  if (Math_fround(Math_abs($5)) < Math_fround(2147483648.0)) {
   $12_1 = ~~$5
  } else {
   $12_1 = -2147483648
  }
  $9_1 = $12_1 - $9_1 | 0;
  $8_1 = Math_fround($5 - Math_fround($9_1 | 0));
  $5 = Math_fround(Math_fround(Math_fround($8_1 * $8_1) * $8_1) * Math_fround(Math_fround(Math_fround(Math_fround($8_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $8_1) + Math_fround(10.0)));
  $10_1 = $10_1 + Math_imul($9_1, 668265263) | 0;
  $9_1 = $10_1 + 668265263 | 0;
  $9_1 = Math_imul($9_1 >>> 13 ^ $9_1, 1274126177);
  $9_1 = (($9_1 >>> 16 ^ $9_1) & 255) << 3;
  $3 = Math_fround($8_1 + Math_fround(-1.0));
  $4 = Math_fround($1_1 - Math_fround($11_1 | 0));
  $7_1 = Math_fround(Math_fround(HEAPF32[$9_1 + 1092356 >> 2] * $3) + Math_fround(HEAPF32[$9_1 + 1092352 >> 2] * $4));
  $11_1 = $10_1 + 374761393 | 0;
  $11_1 = Math_imul($11_1 >>> 13 ^ $11_1, 1274126177);
  $11_1 = (($11_1 >>> 16 ^ $11_1) & 255) << 3;
  $2_1 = Math_fround($4 + Math_fround(-1.0));
  $9_1 = Math_imul($10_1 ^ $10_1 >>> 13, 1274126177);
  $9_1 = (($9_1 >>> 16 ^ $9_1) & 255) << 3;
  $6_1 = Math_fround(Math_fround(HEAPF32[$9_1 + 1092356 >> 2] * $8_1) + Math_fround(HEAPF32[$9_1 + 1092352 >> 2] * $4));
  $1_1 = Math_fround(Math_fround(Math_fround(HEAPF32[$11_1 + 1092352 >> 2] * $2_1) - $6_1) + Math_fround(HEAPF32[$11_1 + 1092356 >> 2] * $8_1));
  $8_1 = Math_fround(Math_fround(Math_fround($4 * $4) * $4) * Math_fround(Math_fround(Math_fround(Math_fround($4 * Math_fround(6.0)) + Math_fround(-15.0)) * $4) + Math_fround(10.0)));
  $4 = Math_fround(Math_fround($1_1 * $8_1) + $6_1);
  $10_1 = $10_1 + 1043026656 | 0;
  $10_1 = Math_imul($10_1 >>> 13 ^ $10_1, 1274126177);
  $10_1 = (($10_1 >>> 16 ^ $10_1) & 255) << 3;
  HEAPF32[$0 >> 2] = Math_fround(Math_fround($5 * Math_fround(Math_fround($7_1 - $4) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$10_1 + 1092352 >> 2] * $2_1) - $7_1) + Math_fround(HEAPF32[$10_1 + 1092356 >> 2] * $3)) * $8_1))) + $4) * Math_fround(1.5499999523162842);
 }
 
 function $14($0, $1_1, $2_1) {
  var $3 = 0, $4 = 0, $5 = Math_fround(0), $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = 0, $12_1 = 0, $13 = 0, $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = Math_fround(0), $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = Math_fround(0), $36_1 = Math_fround(0), $37_1 = Math_fround(0), $38 = Math_fround(0), $39_1 = 0;
  $27_1 = HEAP32[$2_1 >> 2];
  if (($27_1 | 0) > 0) {
   $16_1 = Math_fround($1_1 * Math_fround(1.4142099618911743));
   $9_1 = Math_fround(Math_fround(1.0) / $1_1);
   $28_1 = HEAPF32[$2_1 + 8 >> 2];
   $29_1 = HEAP32[$2_1 + 20 >> 2];
   $30_1 = HEAP32[$2_1 + 16 >> 2];
   $17_1 = HEAPF32[$2_1 + 4 >> 2];
   $8_1 = Math_fround($1_1 * $1_1);
   $18_1 = HEAPF32[$2_1 + 28 >> 2];
   $31_1 = HEAP32[$2_1 + 24 >> 2];
   $32_1 = HEAP32[$2_1 + 12 >> 2];
   $19_1 = -953640981;
   $33_1 = $0;
   while (1) {
    if ($32_1) {
     $2_1 = 0;
     while (1) {
      $4 = $0 + $2_1 | 0;
      $3 = $2_1 + $32_1 | 0;
      HEAPF32[$4 >> 2] = HEAPF32[$4 >> 2] + HEAPF32[$3 >> 2];
      $6_1 = $4 + 4 | 0;
      HEAPF32[$6_1 >> 2] = HEAPF32[$6_1 >> 2] + HEAPF32[$3 + 4 >> 2];
      $4 = $4 + 8 | 0;
      HEAPF32[$4 >> 2] = HEAPF32[$4 >> 2] + HEAPF32[$3 + 8 >> 2];
      $2_1 = $2_1 + 12 | 0;
      if (($2_1 | 0) != 412164) {
       continue
      }
      break;
     };
    }
    block2 : {
     if (!$31_1) {
      break block2
     }
     if (($20_1 | 0) % ($31_1 | 0) | 0) {
      break block2
     }
     $2_1 = 0;
     $4 = $19_1;
     while (1) {
      $3 = Math_imul($4 ^ $4 >>> 13, 1274126177);
      HEAPF32[$2_1 + 18818096 >> 2] = HEAPF32[$0 + $2_1 >> 2] + Math_fround(Math_fround(($3 >>> 16 ^ $3) >>> 0) * Math_fround(1.1641532356165829e-11));
      $4 = $4 + 374761393 | 0;
      $2_1 = $2_1 + 4 | 0;
      if (($2_1 | 0) != 412164) {
       continue
      }
      break;
     };
     $15(18818096, 321);
     $2_1 = 0;
     while (1) {
      $33_1 = 18818096;
      $4 = $0 + $2_1 | 0;
      $5 = HEAPF32[$4 >> 2];
      HEAPF32[$4 >> 2] = Math_fround(Math_fround(HEAPF32[$2_1 + 18818096 >> 2] - $5) * $18_1) + $5;
      $3 = $4 + 4 | 0;
      $5 = HEAPF32[$3 >> 2];
      HEAPF32[$3 >> 2] = Math_fround(Math_fround(HEAPF32[$2_1 + 18818100 >> 2] - $5) * $18_1) + $5;
      $4 = $4 + 8 | 0;
      $5 = HEAPF32[$4 >> 2];
      HEAPF32[$4 >> 2] = Math_fround(Math_fround(HEAPF32[$2_1 + 18818104 >> 2] - $5) * $18_1) + $5;
      $2_1 = $2_1 + 12 | 0;
      if (($2_1 | 0) != 412164) {
       continue
      }
      break;
     };
    }
    $12_1 = 0;
    $34_1 = $35(19230272, 412168);
    $21_1 = 0;
    $13 = 0;
    while (1) {
     $39_1 = ($13 | 0) == 320;
     $4 = $12_1;
     $6_1 = 0;
     while (1) {
      $2_1 = $6_1 + $21_1 | 0;
      $5 = Math_fround(0.0);
      $10_1 = Math_fround(1.0);
      $3 = $2_1;
      block4 : {
       if ($39_1) {
        break block4
       }
       $3 = $2_1;
       if (($6_1 | 0) == 320) {
        break block4
       }
       $3 = $2_1;
       if (!$13) {
        break block4
       }
       $3 = $2_1;
       if (!$6_1) {
        break block4
       }
       $3 = $4 + $33_1 | 0;
       $5 = HEAPF32[$3 >> 2];
       $10_1 = Math_fround(Math_fround(Math_fround($5 - HEAPF32[$3 + 1288 >> 2]) * Math_fround(.7071085572242737)) * $9_1);
       $14_1 = Math_fround(Math_fround(Math_fround($5 - HEAPF32[$3 + 1280 >> 2]) * Math_fround(.7071085572242737)) * $9_1);
       $35_1 = Math_fround(Math_fround(Math_fround($5 - HEAPF32[$3 - 1280 >> 2]) * Math_fround(.7071085572242737)) * $9_1);
       $36_1 = Math_fround(Math_fround(Math_fround($5 - HEAPF32[$3 - 1288 >> 2]) * Math_fround(.7071085572242737)) * $9_1);
       $37_1 = Math_fround(Math_fround($5 - HEAPF32[$3 + 1284 >> 2]) * $9_1);
       $38 = Math_fround(Math_fround($5 - HEAPF32[$3 - 1284 >> 2]) * $9_1);
       $15_1 = Math_fround(Math_fround($5 - HEAPF32[$3 + 4 >> 2]) * $9_1);
       $5 = Math_fround(Math_fround($5 - HEAPF32[$3 - 4 >> 2]) * $9_1);
       $7_1 = $5 > Math_fround(0.0);
       $5 = $7_1 ? $5 : Math_fround(0.0);
       $11_1 = $5 < $15_1;
       $5 = $11_1 ? $15_1 : $5;
       $3 = $5 < $38;
       $5 = $3 ? $38 : $5;
       $22_1 = $5 < $37_1;
       $5 = $22_1 ? $37_1 : $5;
       $23_1 = $5 < $36_1;
       $5 = $23_1 ? $36_1 : $5;
       $24_1 = $5 < $35_1;
       $5 = $24_1 ? $35_1 : $5;
       $25_1 = $5 < $14_1;
       $5 = $25_1 ? $14_1 : $5;
       $26_1 = $5 < $10_1;
       $5 = $26_1 ? $10_1 : $5;
       $10_1 = $26_1 ? $16_1 : $25_1 ? $16_1 : $23_1 | $24_1 ? $16_1 : $22_1 ? $1_1 : $3 ? $1_1 : ($7_1 | $11_1) & 1 ? $1_1 : Math_fround(1.0);
       $3 = $26_1 ? $2_1 + 322 | 0 : $25_1 ? $2_1 + 320 | 0 : $24_1 ? $2_1 - 320 | 0 : $23_1 ? $2_1 - 322 | 0 : $22_1 ? $2_1 + 321 | 0 : $3 ? $2_1 - 321 | 0 : $11_1 ? $2_1 + 1 | 0 : $7_1 ? $2_1 - 1 | 0 : $2_1;
      }
      HEAPF32[$4 + 20054624 >> 2] = $10_1;
      HEAP32[$4 + 19642448 >> 2] = $3;
      HEAPF32[$4 + 20466800 >> 2] = $5;
      if (($2_1 | 0) != ($3 | 0)) {
       $2_1 = ($3 << 2) + 19230276 | 0;
       HEAP32[$2_1 >> 2] = HEAP32[$2_1 >> 2] + 1;
      }
      $4 = $4 + 4 | 0;
      $6_1 = $6_1 + 1 | 0;
      if (($6_1 | 0) != 321) {
       continue
      }
      break;
     };
     $12_1 = $12_1 + 1284 | 0;
     $21_1 = $21_1 + 321 | 0;
     $13 = $13 + 1 | 0;
     if (($13 | 0) != 321) {
      continue
     }
     break;
    };
    $4 = HEAP32[4807568];
    $2_1 = -412164;
    while (1) {
     $3 = $2_1 + 19642440 | 0;
     $4 = $4 + HEAP32[$3 >> 2] | 0;
     HEAP32[$3 >> 2] = $4;
     $3 = $2_1 + 19642444 | 0;
     $4 = $4 + HEAP32[$3 >> 2] | 0;
     HEAP32[$3 >> 2] = $4;
     $3 = $2_1 + 19642448 | 0;
     $4 = $4 + HEAP32[$3 >> 2] | 0;
     HEAP32[$3 >> 2] = $4;
     $2_1 = $2_1 + 12 | 0;
     if ($2_1) {
      continue
     }
     break;
    };
    $7_1 = $36(20878976, $34_1, 412164);
    $2_1 = 1;
    $4 = 19642448;
    while (1) {
     $3 = $2_1 - 1 | 0;
     $6_1 = HEAP32[$4 >> 2];
     if (($3 | 0) != ($6_1 | 0)) {
      $6_1 = $7_1 + ($6_1 << 2) | 0;
      $12_1 = $6_1;
      $6_1 = HEAP32[$6_1 >> 2];
      HEAP32[$12_1 >> 2] = $6_1 + 1;
      HEAP32[($6_1 << 2) + 21291152 >> 2] = $3;
     }
     block16 : {
      if (($2_1 | 0) == 103041) {
       $2_1 = 0;
       $4 = 2;
       $3 = 19642448;
       while (1) {
        $6_1 = $4 - 2 | 0;
        if (($6_1 | 0) == HEAP32[$3 >> 2]) {
         HEAP32[($2_1 << 2) + 21703328 >> 2] = $6_1;
         $2_1 = $2_1 + 1 | 0;
        }
        $6_1 = $4 - 1 | 0;
        if (($6_1 | 0) == HEAP32[$3 + 4 >> 2]) {
         HEAP32[($2_1 << 2) + 21703328 >> 2] = $6_1;
         $2_1 = $2_1 + 1 | 0;
        }
        if (($4 | 0) == HEAP32[$3 + 8 >> 2]) {
         HEAP32[($2_1 << 2) + 21703328 >> 2] = $4;
         $2_1 = $2_1 + 1 | 0;
        }
        $3 = $3 + 12 | 0;
        $4 = $4 + 3 | 0;
        if (($4 | 0) != 103043) {
         continue
        }
        break;
       };
       if (($2_1 | 0) > 0) {
        $6_1 = 0;
        $4 = 21703328;
        while (1) {
         $3 = HEAP32[$4 >> 2] << 2;
         $7_1 = HEAP32[$3 + 19230276 >> 2];
         $3 = HEAP32[$3 + $34_1 >> 2];
         if (($7_1 | 0) > ($3 | 0)) {
          $36(($2_1 << 2) + 21703328 | 0, ($3 << 2) + 21291152 | 0, $7_1 - $3 << 2);
          $2_1 = ($2_1 + $7_1 | 0) - $3 | 0;
         }
         $4 = $4 + 4 | 0;
         $6_1 = $6_1 + 1 | 0;
         if (($2_1 | 0) > ($6_1 | 0)) {
          continue
         }
         break;
        };
       }
       $2_1 = -412164;
       while (1) {
        HEAPF32[$2_1 + 22527700 >> 2] = $8_1;
        HEAPF32[$2_1 + 22527696 >> 2] = $8_1;
        HEAPF32[$2_1 + 22527692 >> 2] = $8_1;
        HEAPF32[$2_1 + 22527688 >> 2] = $8_1;
        HEAPF32[$2_1 + 22527684 >> 2] = $8_1;
        HEAPF32[$2_1 + 22527680 >> 2] = $8_1;
        HEAPF32[$2_1 + 22527676 >> 2] = $8_1;
        HEAPF32[$2_1 + 22527672 >> 2] = $8_1;
        HEAPF32[$2_1 + 22527668 >> 2] = $8_1;
        $2_1 = $2_1 + 36 | 0;
        if ($2_1) {
         continue
        }
        break;
       };
       $2_1 = 0;
       while (1) {
        $4 = HEAP32[$2_1 + 22115488 >> 2];
        $3 = $4 << 2;
        $6_1 = HEAP32[$3 + 19642448 >> 2];
        if (($6_1 | 0) != ($4 | 0)) {
         $4 = ($6_1 << 2) + 22115504 | 0;
         HEAPF32[$4 >> 2] = HEAPF32[$4 >> 2] + HEAPF32[$3 + 22115504 >> 2];
        }
        if (($2_1 | 0) == -412160) {
         break block16
        }
        $4 = HEAP32[$2_1 + 22115484 >> 2];
        $3 = $4 << 2;
        $6_1 = HEAP32[$3 + 19642448 >> 2];
        if (($6_1 | 0) != ($4 | 0)) {
         $4 = ($6_1 << 2) + 22115504 | 0;
         HEAPF32[$4 >> 2] = HEAPF32[$4 >> 2] + HEAPF32[$3 + 22115504 >> 2];
        }
        $2_1 = $2_1 - 8 | 0;
        continue;
       };
      }
      $3 = HEAP32[$4 + 4 >> 2];
      if (($2_1 | 0) != ($3 | 0)) {
       $3 = $7_1 + ($3 << 2) | 0;
       $6_1 = $3;
       $3 = HEAP32[$3 >> 2];
       HEAP32[$6_1 >> 2] = $3 + 1;
       HEAP32[($3 << 2) + 21291152 >> 2] = $2_1;
      }
      $4 = $4 + 8 | 0;
      $2_1 = $2_1 + 2 | 0;
      continue;
     }
     break;
    };
    if ($17_1 != Math_fround(0.0)) {
     $2_1 = -412164;
     while (1) {
      $3 = HEAP32[$2_1 + 22115492 >> 2];
      $4 = $3 << 2;
      $6_1 = HEAP32[$4 + 19642448 >> 2];
      block20 : {
       if (($6_1 | 0) == ($3 | 0)) {
        break block20
       }
       $5 = $17_1;
       if ($30_1) {
        $5 = Math_fround(Math_fround(HEAPF32[$4 + 20466800 >> 2] * Math_fround(15.624999046325684)) + Math_fround(-.0937499925494194));
        $5 = $5 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($5, Math_fround(1.0)));
        $5 = Math_fround(Math_fround(Math_fround(Math_fround($5 * $5) * HEAPF32[$4 + $30_1 >> 2]) * Math_fround(Math_fround(3.0) - Math_fround($5 + $5))) * $17_1);
       }
       $10_1 = HEAPF32[($6_1 << 2) + $0 >> 2];
       $3 = $0 + $4 | 0;
       $14_1 = HEAPF32[$3 >> 2];
       if ($10_1 >= $14_1) {
        break block20
       }
       $5 = Math_fround(Math_fround($5 * Math_fround(Math_sqrt(HEAPF32[$4 + 22115504 >> 2]))) / HEAPF32[$4 + 20054624 >> 2]);
       HEAPF32[$3 >> 2] = Math_fround(Math_fround($5 * $10_1) + $14_1) / Math_fround($5 + Math_fround(1.0));
      }
      $2_1 = $2_1 + 4 | 0;
      if ($2_1) {
       continue
      }
      break;
     };
    }
    if ($29_1) {
     $2_1 = -412164;
     while (1) {
      $3 = HEAP32[$2_1 + 22115492 >> 2];
      $4 = $3 << 2;
      $6_1 = HEAP32[$4 + 19642448 >> 2];
      block23 : {
       if (($6_1 | 0) == ($3 | 0)) {
        break block23
       }
       $5 = Math_fround(Math_fround(HEAPF32[$4 + 20054624 >> 2] * HEAPF32[$4 + $29_1 >> 2]) + HEAPF32[($6_1 << 2) + $0 >> 2]);
       $3 = $0 + $4 | 0;
       if ($5 >= HEAPF32[$3 >> 2]) {
        break block23
       }
       HEAPF32[$3 >> 2] = $5;
      }
      $2_1 = $2_1 + 4 | 0;
      if ($2_1) {
       continue
      }
      break;
     };
    }
    if ($28_1 != Math_fround(0.0)) {
     $11_1 = 1;
     $7_1 = 0;
     $6_1 = $0;
     while (1) {
      $5 = HEAPF32[(Math_imul($7_1, 1284) + $0 | 0) + 1284 >> 2];
      $4 = 0;
      while (1) {
       $2_1 = $4 + $6_1 | 0;
       $3 = $2_1 + 1288 | 0;
       $15_1 = Math_fround(Math_fround(Math_fround(HEAPF32[$2_1 + 1292 >> 2] + $5) + HEAPF32[$2_1 + 4 >> 2]) + HEAPF32[$2_1 + 2572 >> 2]);
       $5 = HEAPF32[$3 >> 2];
       $5 = Math_fround(Math_fround(Math_fround($15_1 + Math_fround($5 * Math_fround(-4.0))) * $28_1) + $5);
       HEAPF32[$3 >> 2] = $5;
       $4 = $4 + 4 | 0;
       if (($4 | 0) != 1276) {
        continue
       }
       break;
      };
      $6_1 = $6_1 + 1284 | 0;
      $7_1 = $7_1 + 1 | 0;
      $11_1 = $11_1 + 1 | 0;
      if (($11_1 | 0) != 320) {
       continue
      }
      break;
     };
    }
    $19_1 = $19_1 + 668265263 | 0;
    $20_1 = $20_1 + 1 | 0;
    if (($27_1 | 0) != ($20_1 | 0)) {
     continue
    }
    break;
   };
  }
 }
 
 function $15($0, $1_1) {
  var $2_1 = 0, $3 = 0, $4 = 0, $5 = 0, $6_1 = Math_fround(0), $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = Math_fround(0), $11_1 = 0, $12_1 = 0, $13 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0;
  $15_1 = $35(22939856, Math_imul($1_1, $1_1));
  $16_1 = $1_1 - 1 | 0;
  $12_1 = Math_imul($1_1, $16_1);
  while (1) {
   block1 : {
    if (HEAPU8[$5 + 22939856 | 0]) {
     $9_1 = $3;
     break block1;
    }
    HEAP8[$5 + $15_1 | 0] = 1;
    $10_1 = HEAPF32[($5 << 2) + $0 >> 2];
    $9_1 = $3 + 1 | 0;
    $4 = $9_1;
    block2 : {
     if (($3 | 0) <= 0) {
      break block2
     }
     $2_1 = $4;
     while (1) {
      $4 = $2_1 >>> 1 | 0;
      $7_1 = $4 << 2;
      $6_1 = HEAPF32[$7_1 + 23203040 >> 2];
      if ($6_1 <= $10_1) {
       $4 = $2_1;
       break block2;
      }
      $3 = $2_1 << 2;
      HEAPF32[$3 + 23203040 >> 2] = $6_1;
      HEAP32[$3 + 24255728 >> 2] = HEAP32[$7_1 + 24255728 >> 2];
      $7_1 = $2_1 >>> 0 > 3;
      $2_1 = $4;
      if ($7_1) {
       continue
      }
      break;
     };
    }
    $2_1 = $4 << 2;
    HEAP32[$2_1 + 24255728 >> 2] = $5;
    HEAPF32[$2_1 + 23203040 >> 2] = $10_1;
   }
   $8_1 = $5 + $12_1 | 0;
   $2_1 = $15_1 + $8_1 | 0;
   block5 : {
    if (HEAPU8[$2_1 | 0]) {
     $11_1 = $9_1;
     break block5;
    }
    HEAP8[$2_1 | 0] = 1;
    $10_1 = HEAPF32[($8_1 << 2) + $0 >> 2];
    $11_1 = $9_1 + 1 | 0;
    $4 = $11_1;
    block6 : {
     if (($9_1 | 0) <= 0) {
      break block6
     }
     $2_1 = $4;
     while (1) {
      $4 = $2_1 >>> 1 | 0;
      $7_1 = $4 << 2;
      $6_1 = HEAPF32[$7_1 + 23203040 >> 2];
      if ($6_1 <= $10_1) {
       $4 = $2_1;
       break block6;
      }
      $3 = $2_1 << 2;
      HEAPF32[$3 + 23203040 >> 2] = $6_1;
      HEAP32[$3 + 24255728 >> 2] = HEAP32[$7_1 + 24255728 >> 2];
      $7_1 = $2_1 >>> 0 > 3;
      $2_1 = $4;
      if ($7_1) {
       continue
      }
      break;
     };
    }
    $2_1 = $4 << 2;
    HEAP32[$2_1 + 24255728 >> 2] = $8_1;
    HEAPF32[$2_1 + 23203040 >> 2] = $10_1;
   }
   $9_1 = Math_imul($1_1, $5);
   $8_1 = $9_1 + $16_1 | 0;
   block9 : {
    if (HEAPU8[$9_1 + 22939856 | 0]) {
     $13 = $11_1;
     break block9;
    }
    HEAP8[$9_1 + $15_1 | 0] = 1;
    $10_1 = HEAPF32[($9_1 << 2) + $0 >> 2];
    $13 = $11_1 + 1 | 0;
    $4 = $13;
    block10 : {
     if (($11_1 | 0) <= 0) {
      break block10
     }
     $2_1 = $4;
     while (1) {
      $4 = $2_1 >>> 1 | 0;
      $7_1 = $4 << 2;
      $6_1 = HEAPF32[$7_1 + 23203040 >> 2];
      if ($6_1 <= $10_1) {
       $4 = $2_1;
       break block10;
      }
      $3 = $2_1 << 2;
      HEAPF32[$3 + 23203040 >> 2] = $6_1;
      HEAP32[$3 + 24255728 >> 2] = HEAP32[$7_1 + 24255728 >> 2];
      $7_1 = $2_1 >>> 0 > 3;
      $2_1 = $4;
      if ($7_1) {
       continue
      }
      break;
     };
    }
    $2_1 = $4 << 2;
    HEAP32[$2_1 + 24255728 >> 2] = $9_1;
    HEAPF32[$2_1 + 23203040 >> 2] = $10_1;
   }
   block13 : {
    if (HEAPU8[$8_1 + 22939856 | 0]) {
     $3 = $13;
     break block13;
    }
    HEAP8[$8_1 + $15_1 | 0] = 1;
    $10_1 = HEAPF32[($8_1 << 2) + $0 >> 2];
    $3 = $13 + 1 | 0;
    $4 = $3;
    block14 : {
     if (($13 | 0) <= 0) {
      break block14
     }
     $2_1 = $3;
     while (1) {
      $4 = $2_1 >>> 1 | 0;
      $7_1 = $4 << 2;
      $6_1 = HEAPF32[$7_1 + 23203040 >> 2];
      if ($6_1 <= $10_1) {
       $4 = $2_1;
       break block14;
      }
      $9_1 = $2_1 << 2;
      HEAPF32[$9_1 + 23203040 >> 2] = $6_1;
      HEAP32[$9_1 + 24255728 >> 2] = HEAP32[$7_1 + 24255728 >> 2];
      $7_1 = $2_1 >>> 0 > 3;
      $2_1 = $4;
      if ($7_1) {
       continue
      }
      break;
     };
    }
    $2_1 = $4 << 2;
    HEAP32[$2_1 + 24255728 >> 2] = $8_1;
    HEAPF32[$2_1 + 23203040 >> 2] = $10_1;
   }
   $5 = $5 + 1 | 0;
   if (($1_1 | 0) != ($5 | 0)) {
    continue
   }
   break;
  };
  if ($3) {
   $2_1 = 0;
   while (1) {
    block18 : {
     if ($2_1 & 1) {
      $5 = HEAP32[($17_1 << 2) + 25308416 >> 2];
      $17_1 = $17_1 + 1 | 0;
      break block18;
     }
     $9_1 = $3 - 1 | 0;
     $2_1 = $3 << 2;
     $11_1 = HEAP32[$2_1 + 24255728 >> 2];
     $10_1 = HEAPF32[$2_1 + 23203040 >> 2];
     $5 = HEAP32[6063933];
     $2_1 = 1;
     block19 : {
      if (($3 | 0) < 3) {
       break block19
      }
      $7_1 = 1;
      $4 = 2;
      while (1) {
       block21 : {
        if (($4 | 0) >= ($9_1 | 0)) {
         $2_1 = $4;
         break block21;
        }
        $2_1 = $4;
        $8_1 = $2_1 | 1;
        if (HEAPF32[($8_1 << 2) + 23203040 >> 2] >= HEAPF32[($2_1 << 2) + 23203040 >> 2]) {
         break block21
        }
        $2_1 = $8_1;
       }
       $4 = $2_1 << 2;
       $6_1 = HEAPF32[$4 + 23203040 >> 2];
       if ($6_1 >= $10_1) {
        $2_1 = $7_1;
        break block19;
       }
       $7_1 = $7_1 << 2;
       HEAPF32[$7_1 + 23203040 >> 2] = $6_1;
       HEAP32[$7_1 + 24255728 >> 2] = HEAP32[$4 + 24255728 >> 2];
       $7_1 = $2_1;
       $4 = $2_1 << 1;
       if (($3 | 0) > ($4 | 0)) {
        continue
       }
       break;
      };
     }
     $2_1 = $2_1 << 2;
     HEAP32[$2_1 + 24255728 >> 2] = $11_1;
     HEAPF32[$2_1 + 23203040 >> 2] = $10_1;
     $3 = $9_1;
    }
    $18_1 = ($5 << 2) + $0 | 0;
    $19_1 = ($5 | 0) / ($1_1 | 0) | 0;
    $13 = $5 - Math_imul($1_1, $19_1) | 0;
    $15_1 = $13 + 1 | 0;
    $7_1 = -1;
    $16_1 = $13 - 1 | 0;
    while (1) {
     $4 = $7_1 + $19_1 | 0;
     $9_1 = Math_imul($1_1, $4);
     block24 : {
      if ($1_1 >>> 0 <= $16_1 >>> 0) {
       $5 = $3;
       break block24;
      }
      if ($1_1 >>> 0 <= $4 >>> 0) {
       $5 = $3;
       break block24;
      }
      $12_1 = $9_1 + $16_1 | 0;
      if (HEAPU8[$12_1 + 22939856 | 0]) {
       $5 = $3;
       break block24;
      }
      HEAP8[$12_1 + 22939856 | 0] = 1;
      $2_1 = ($12_1 << 2) + $0 | 0;
      $10_1 = HEAPF32[$2_1 >> 2];
      $6_1 = HEAPF32[$18_1 >> 2];
      if (!($10_1 > $6_1)) {
       HEAPF32[$2_1 >> 2] = $6_1 + Math_fround(1.0000000474974513e-03);
       HEAP32[($14_1 << 2) + 25308416 >> 2] = $12_1;
       $14_1 = $14_1 + 1 | 0;
       $5 = $3;
       break block24;
      }
      $5 = $3 + 1 | 0;
      $8_1 = $5;
      block28 : {
       if (($3 | 0) <= 0) {
        break block28
       }
       $2_1 = $5;
       while (1) {
        $8_1 = $2_1 >>> 1 | 0;
        $3 = $8_1 << 2;
        $6_1 = HEAPF32[$3 + 23203040 >> 2];
        if ($6_1 <= $10_1) {
         $8_1 = $2_1;
         break block28;
        }
        $11_1 = $2_1 << 2;
        HEAPF32[$11_1 + 23203040 >> 2] = $6_1;
        HEAP32[$11_1 + 24255728 >> 2] = HEAP32[$3 + 24255728 >> 2];
        $3 = $2_1 >>> 0 > 3;
        $2_1 = $8_1;
        if ($3) {
         continue
        }
        break;
       };
      }
      $2_1 = $8_1 << 2;
      HEAP32[$2_1 + 24255728 >> 2] = $12_1;
      HEAPF32[$2_1 + 23203040 >> 2] = $10_1;
     }
     block31 : {
      if ($1_1 >>> 0 <= $13 >>> 0) {
       $8_1 = $5;
       break block31;
      }
      if ($1_1 >>> 0 <= $4 >>> 0) {
       $8_1 = $5;
       break block31;
      }
      $12_1 = $9_1 + $13 | 0;
      if (HEAPU8[$12_1 + 22939856 | 0]) {
       $8_1 = $5;
       break block31;
      }
      HEAP8[$12_1 + 22939856 | 0] = 1;
      $2_1 = ($12_1 << 2) + $0 | 0;
      $10_1 = HEAPF32[$2_1 >> 2];
      $6_1 = HEAPF32[$18_1 >> 2];
      if (!($10_1 > $6_1)) {
       HEAPF32[$2_1 >> 2] = $6_1 + Math_fround(1.0000000474974513e-03);
       HEAP32[($14_1 << 2) + 25308416 >> 2] = $12_1;
       $14_1 = $14_1 + 1 | 0;
       $8_1 = $5;
       break block31;
      }
      $8_1 = $5 + 1 | 0;
      $3 = $8_1;
      block35 : {
       if (($5 | 0) <= 0) {
        break block35
       }
       $2_1 = $3;
       while (1) {
        $3 = $2_1 >>> 1 | 0;
        $5 = $3 << 2;
        $6_1 = HEAPF32[$5 + 23203040 >> 2];
        if ($6_1 <= $10_1) {
         $3 = $2_1;
         break block35;
        }
        $11_1 = $2_1 << 2;
        HEAPF32[$11_1 + 23203040 >> 2] = $6_1;
        HEAP32[$11_1 + 24255728 >> 2] = HEAP32[$5 + 24255728 >> 2];
        $5 = $2_1 >>> 0 > 3;
        $2_1 = $3;
        if ($5) {
         continue
        }
        break;
       };
      }
      $2_1 = $3 << 2;
      HEAP32[$2_1 + 24255728 >> 2] = $12_1;
      HEAPF32[$2_1 + 23203040 >> 2] = $10_1;
     }
     block38 : {
      if ($1_1 >>> 0 <= $15_1 >>> 0) {
       $3 = $8_1;
       break block38;
      }
      if ($1_1 >>> 0 <= $4 >>> 0) {
       $3 = $8_1;
       break block38;
      }
      $11_1 = $9_1 + $15_1 | 0;
      if (HEAPU8[$11_1 + 22939856 | 0]) {
       $3 = $8_1;
       break block38;
      }
      HEAP8[$11_1 + 22939856 | 0] = 1;
      $2_1 = ($11_1 << 2) + $0 | 0;
      $10_1 = HEAPF32[$2_1 >> 2];
      $6_1 = HEAPF32[$18_1 >> 2];
      if (!($10_1 > $6_1)) {
       HEAPF32[$2_1 >> 2] = $6_1 + Math_fround(1.0000000474974513e-03);
       HEAP32[($14_1 << 2) + 25308416 >> 2] = $11_1;
       $14_1 = $14_1 + 1 | 0;
       $3 = $8_1;
       break block38;
      }
      $3 = $8_1 + 1 | 0;
      $4 = $3;
      block42 : {
       if (($8_1 | 0) <= 0) {
        break block42
       }
       $2_1 = $3;
       while (1) {
        $4 = $2_1 >>> 1 | 0;
        $9_1 = $4 << 2;
        $6_1 = HEAPF32[$9_1 + 23203040 >> 2];
        if ($6_1 <= $10_1) {
         $4 = $2_1;
         break block42;
        }
        $5 = $2_1 << 2;
        HEAPF32[$5 + 23203040 >> 2] = $6_1;
        HEAP32[$5 + 24255728 >> 2] = HEAP32[$9_1 + 24255728 >> 2];
        $9_1 = $2_1 >>> 0 > 3;
        $2_1 = $4;
        if ($9_1) {
         continue
        }
        break;
       };
      }
      $2_1 = $4 << 2;
      HEAP32[$2_1 + 24255728 >> 2] = $11_1;
      HEAPF32[$2_1 + 23203040 >> 2] = $10_1;
     }
     $7_1 = $7_1 + 1 | 0;
     if (($7_1 | 0) != 2) {
      continue
     }
     break;
    };
    $2_1 = ($14_1 | 0) > ($17_1 | 0);
    if ($3) {
     continue
    }
    if (($14_1 | 0) > ($17_1 | 0)) {
     continue
    }
    break;
   };
  }
 }
 
 function $16() {
  return 1918816;
 }
 
 function $17() {
  return 2177056;
 }
 
 function $18() {
  return 2435296;
 }
 
 function $19() {
  return 2693536;
 }
 
 function $20($0, $1_1) {
  $0 = $0 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = Math_fround(0), $3 = 0, $4 = Math_fround(0), $5 = 0, $6_1 = Math_fround(0), $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0, $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = 0, $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = Math_fround(0), $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = Math_fround(0), $30_1 = Math_fround(0), $31_1 = Math_fround(0), $32_1 = Math_fround(0), $33_1 = 0, $34_1 = 0, $35_1 = 0, $36_1 = Math_fround(0), $37_1 = Math_fround(0), $38 = Math_fround(0), $39_1 = Math_fround(0), $40_1 = Math_fround(0), $41 = Math_fround(0), $42 = 0, $43_1 = 0, $44 = Math_fround(0), $45 = Math_fround(0), $46_1 = Math_fround(0), $47 = Math_fround(0), $48 = Math_fround(0), $49 = Math_fround(0), $50 = Math_fround(0), $51 = Math_fround(0), $52 = Math_fround(0), $53 = 0, wasm2js_i32$0 = 0, wasm2js_f32$0 = Math_fround(0);
  $20_1 = global$0 - 16 | 0;
  global$0 = $20_1;
  block : {
   if (($1_1 | 0) < -1) {
    break block
   }
   $36_1 = HEAPF32[273601];
   $22_1 = $1_1 + 1 | 0;
   $24_1 = $0 - 1 | 0;
   $3 = 2951776;
   while (1) {
    $2_1 = Math_fround(Math_fround(Math_fround($21_1 + $24_1 | 0) * Math_fround(2.5)) + Math_fround(-1680.0));
    $7_1 = -1;
    $15_1 = $3;
    while (1) {
     (wasm2js_i32$0 = $15_1, wasm2js_f32$0 = $21(Math_fround(Math_fround(Math_fround($7_1 | 0) * Math_fround(2.5)) + Math_fround(-1680.0)), $2_1)), HEAPF32[wasm2js_i32$0 >> 2] = wasm2js_f32$0;
     $15_1 = $15_1 + 4 | 0;
     $7_1 = $7_1 + 1 | 0;
     if (($7_1 | 0) != 1346) {
      continue
     }
     break;
    };
    $3 = $3 + 5388 | 0;
    $7_1 = ($21_1 | 0) == ($22_1 | 0);
    $21_1 = $21_1 + 1 | 0;
    if (!$7_1) {
     continue
    }
    break;
   };
   if (($1_1 | 0) <= 0) {
    break block
   }
   $2_1 = HEAPF32[273605];
   $37_1 = Math_fround(Math_fround(.10000000149011612) - $2_1);
   $38 = Math_fround(Math_fround(.3499999940395355) - $2_1);
   $39_1 = HEAPF32[273612];
   $40_1 = HEAPF32[273608];
   $41 = HEAPF32[273606];
   $25_1 = 2951776;
   $7_1 = HEAP32[273600];
   $42 = ($7_1 | 0) == 5;
   $43_1 = ($7_1 | 0) != 6;
   while (1) {
    $16_1 = Math_fround(Math_fround(Math_fround($0 + $26_1 | 0) * Math_fround(2.5)) + Math_fround(-1680.0));
    $2_1 = Math_fround($16_1 * Math_fround(.17000000178813934));
    $4 = $2_1;
    $2_1 = Math_fround(Math_floor($2_1));
    $17_1 = Math_fround($4 - $2_1);
    $6_1 = Math_fround(Math_fround($17_1 * Math_fround(6.0)) + Math_fround(-15.0));
    $11_1 = Math_fround($16_1 * Math_fround(.05000000074505806));
    $4 = $11_1;
    $11_1 = Math_fround(Math_floor($11_1));
    $18_1 = Math_fround($4 - $11_1);
    $9_1 = Math_fround(Math_fround($18_1 * Math_fround(6.0)) + Math_fround(-15.0));
    $4 = Math_fround($16_1 * Math_fround(.10000000149011612));
    $12_1 = $4;
    $4 = Math_fround(Math_floor($4));
    $19_1 = Math_fround($12_1 - $4);
    $8_1 = Math_fround(Math_fround($19_1 * Math_fround(6.0)) + Math_fround(-15.0));
    if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
     $7_1 = ~~$2_1
    } else {
     $7_1 = -2147483648
    }
    $2_1 = Math_fround($17_1 * $17_1);
    $6_1 = Math_fround($6_1 * $17_1);
    $13 = Math_fround($18_1 * $18_1);
    $9_1 = Math_fround($9_1 * $18_1);
    $12_1 = Math_fround($19_1 * $19_1);
    $8_1 = Math_fround($8_1 * $19_1);
    if (Math_fround(Math_abs($11_1)) < Math_fround(2147483648.0)) {
     $15_1 = ~~$11_1
    } else {
     $15_1 = -2147483648
    }
    $44 = Math_fround(Math_fround($2_1 * $17_1) * Math_fround($6_1 + Math_fround(10.0)));
    $45 = Math_fround(Math_fround($13 * $18_1) * Math_fround($9_1 + Math_fround(10.0)));
    $46_1 = Math_fround(Math_fround($12_1 * $19_1) * Math_fround($8_1 + Math_fround(10.0)));
    $30_1 = Math_fround($17_1 + Math_fround(-1.0));
    $31_1 = Math_fround($18_1 + Math_fround(-1.0));
    $32_1 = Math_fround($19_1 + Math_fround(-1.0));
    $47 = Math_fround($16_1 * Math_fround(.03500000014901161));
    $48 = Math_fround($16_1 * Math_fround(.056699998676776886));
    $49 = Math_fround(Math_fround($16_1 * Math_fround(.04129999876022339)) + Math_fround(3.0999999046325684));
    $27_1 = Math_imul($7_1, 668265263);
    $33_1 = $27_1 + 668265263 | 0;
    $28_1 = Math_imul($15_1, 668265263);
    $34_1 = $28_1 + 668265263 | 0;
    if (Math_fround(Math_abs($4)) < Math_fround(2147483648.0)) {
     $3 = ~~$4
    } else {
     $3 = -2147483648
    }
    $22_1 = Math_imul($3, 668265263);
    $24_1 = $22_1 + 668265263 | 0;
    $50 = Math_fround($16_1 * $16_1);
    $15_1 = 0;
    $21_1 = 0;
    while (1) {
     $7_1 = $15_1 + $25_1 | 0;
     $2_1 = HEAPF32[$7_1 + 5392 >> 2];
     $6_1 = HEAPF32[$7_1 + 10780 >> 2];
     $9_1 = HEAPF32[$7_1 + 4 >> 2];
     $8_1 = HEAPF32[$7_1 + 5396 >> 2];
     $13 = HEAPF32[$7_1 + 5388 >> 2];
     $11_1 = Math_fround(Math_fround(Math_fround($21_1 >>> 0) * Math_fround(2.5)) + Math_fround(-1680.0));
     $4 = Math_fround(Math_fround($11_1 * Math_fround(.03500000014901161)) + $36_1);
     $23_1 = $4;
     $12_1 = Math_fround($49 + Math_fround($4 * Math_fround(1.6200000047683716)));
     $29_1 = $12_1;
     $4 = Math_fround(Math_fround(Math_fround($4 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + $48);
     $14_1 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($12_1 * Math_fround(1.6200000047683716)));
     $12_1 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($12_1 * Math_fround(-1.1799999475479126)));
     $12($20_1, $23_1, $29_1, $14_1, Math_fround(Math_fround(Math_fround($12_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($14_1 * Math_fround(1.6200000047683716))), $47, $4, $12_1, Math_fround(Math_fround(Math_fround($12_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($14_1 * Math_fround(-1.1799999475479126))));
     $23_1 = HEAPF32[$20_1 + 12 >> 2];
     $29_1 = HEAPF32[$20_1 >> 2];
     $51 = HEAPF32[$20_1 + 4 >> 2];
     $52 = HEAPF32[$20_1 + 8 >> 2];
     $7_1 = $15_1 + $35_1 | 0;
     HEAP8[$7_1 + 2177059 | 0] = 76;
     $4 = Math_fround(0.0);
     $5 = $7_1 + 2177058 | 0;
     $12_1 = Math_fround(Math_fround(Math_fround($6_1 + Math_fround($9_1 + Math_fround($8_1 + $13))) * Math_fround(.25)) - $2_1);
     $14_1 = Math_fround(Math_fround(1.0) - Math_fround(($12_1 > Math_fround(0.0) ? Math_fround(.550000011920929) : Math_fround(.11999999731779099)) * $12_1));
     $14_1 = $14_1 < Math_fround(.2199999988079071) ? Math_fround(50.81999969482422) : Math_fround(Math_fround(Math_min($14_1, Math_fround(1.100000023841858))) * Math_fround(231.0));
     block8 : {
      if ($14_1 < Math_fround(4294967296.0) & $14_1 >= Math_fround(0.0)) {
       $3 = ~~$14_1 >>> 0;
       break block8;
      }
      $3 = 0;
     }
     HEAP8[$5 | 0] = $3;
     $5 = $7_1 + 2177057 | 0;
     $6_1 = Math_fround(Math_fround($9_1 - $6_1) * Math_fround(.20000000298023224));
     $9_1 = Math_fround(Math_fround($13 - $8_1) * Math_fround(.20000000298023224));
     $8_1 = Math_fround(Math_fround($6_1 * $6_1) + Math_fround($9_1 * $9_1));
     $13 = Math_fround(Math_fround(127.0) / Math_fround(Math_sqrt(Math_fround($8_1 + Math_fround(1.0)))));
     $6_1 = Math_fround(Math_fround($13 * $6_1) + Math_fround(127.5));
     block10 : {
      if ($6_1 < Math_fround(4294967296.0) & $6_1 >= Math_fround(0.0)) {
       $3 = ~~$6_1 >>> 0;
       break block10;
      }
      $3 = 0;
     }
     HEAP8[$5 | 0] = $3;
     $5 = $7_1 + 2177056 | 0;
     $6_1 = Math_fround(Math_fround($13 * $9_1) + Math_fround(127.5));
     block12 : {
      if ($6_1 < Math_fround(4294967296.0) & $6_1 >= Math_fround(0.0)) {
       $3 = ~~$6_1 >>> 0;
       break block12;
      }
      $3 = 0;
     }
     HEAP8[$5 | 0] = $3;
     HEAPF32[$7_1 + 1918816 >> 2] = $2_1;
     $2_1 = Math_fround(Math_sqrt($8_1));
     $6_1 = Math_fround(Math_fround(Math_fround(Math_fround($51 * Math_fround(.5)) + $29_1) + Math_fround($52 * Math_fround(.25))) + Math_fround($23_1 * Math_fround(.125)));
     if (!$42) {
      $4 = Math_fround($11_1 * Math_fround(.17000000178813934));
      $8_1 = Math_fround(Math_floor($4));
      $4 = Math_fround($4 - $8_1);
      $9_1 = Math_fround(Math_fround(Math_fround($4 * $4) * $4) * Math_fround(Math_fround(Math_fround(Math_fround($4 * Math_fround(6.0)) + Math_fround(-15.0)) * $4) + Math_fround(10.0)));
      if (Math_fround(Math_abs($8_1)) < Math_fround(2147483648.0)) {
       $3 = ~~$8_1
      } else {
       $3 = -2147483648
      }
      $3 = Math_imul($3, 374761393);
      $5 = $33_1 + $3 | 0;
      $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
      $5 = (($5 >>> 16 ^ $5) & 255) << 2;
      $8_1 = Math_fround(Math_fround(HEAPF32[$5 + 1091328 >> 2] * $30_1) + Math_fround(HEAPF32[$5 + 1090304 >> 2] * $4));
      $5 = $3 + 374761393 | 0;
      $10_1 = $27_1 + $5 | 0;
      $10_1 = Math_imul($10_1 >>> 13 ^ $10_1, 1274126177);
      $10_1 = (($10_1 >>> 16 ^ $10_1) & 255) << 2;
      $13 = Math_fround($4 + Math_fround(-1.0));
      $3 = $3 + $27_1 | 0;
      $3 = Math_imul($3 >>> 13 ^ $3, 1274126177);
      $3 = (($3 >>> 16 ^ $3) & 255) << 2;
      $4 = Math_fround(Math_fround(HEAPF32[$3 + 1091328 >> 2] * $17_1) + Math_fround(HEAPF32[$3 + 1090304 >> 2] * $4));
      $4 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$10_1 + 1090304 >> 2] * $13) - $4) + Math_fround(HEAPF32[$10_1 + 1091328 >> 2] * $17_1)) * $9_1) + $4);
      $3 = $5 + $33_1 | 0;
      $3 = Math_imul($3 >>> 13 ^ $3, 1274126177);
      $3 = (($3 >>> 16 ^ $3) & 255) << 2;
      $13 = Math_fround(Math_fround(Math_fround($44 * Math_fround(Math_fround($8_1 - $4) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$3 + 1090304 >> 2] * $13) - $8_1) + Math_fround(HEAPF32[$3 + 1091328 >> 2] * $30_1)) * $9_1))) + $4) * Math_fround(.07750000059604645));
      $4 = Math_fround($11_1 * Math_fround(.05000000074505806));
      $8_1 = Math_fround(Math_floor($4));
      $4 = Math_fround($4 - $8_1);
      $9_1 = Math_fround(Math_fround(Math_fround($4 * $4) * $4) * Math_fround(Math_fround(Math_fround(Math_fround($4 * Math_fround(6.0)) + Math_fround(-15.0)) * $4) + Math_fround(10.0)));
      $23_1 = Math_fround($2_1 + $37_1);
      if (Math_fround(Math_abs($8_1)) < Math_fround(2147483648.0)) {
       $3 = ~~$8_1
      } else {
       $3 = -2147483648
      }
      $3 = Math_imul($3, 374761393);
      $5 = $34_1 + $3 | 0;
      $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
      $5 = (($5 >>> 16 ^ $5) & 255) << 2;
      $8_1 = Math_fround(Math_fround(HEAPF32[$5 + 1091328 >> 2] * $31_1) + Math_fround(HEAPF32[$5 + 1090304 >> 2] * $4));
      $5 = $3 + 374761393 | 0;
      $10_1 = $28_1 + $5 | 0;
      $10_1 = Math_imul($10_1 >>> 13 ^ $10_1, 1274126177);
      $10_1 = (($10_1 >>> 16 ^ $10_1) & 255) << 2;
      $14_1 = Math_fround($4 + Math_fround(-1.0));
      $3 = $3 + $28_1 | 0;
      $3 = Math_imul($3 >>> 13 ^ $3, 1274126177);
      $3 = (($3 >>> 16 ^ $3) & 255) << 2;
      $4 = Math_fround(Math_fround(HEAPF32[$3 + 1091328 >> 2] * $18_1) + Math_fround(HEAPF32[$3 + 1090304 >> 2] * $4));
      $4 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$10_1 + 1090304 >> 2] * $14_1) - $4) + Math_fround(HEAPF32[$10_1 + 1091328 >> 2] * $18_1)) * $9_1) + $4);
      $3 = $5 + $34_1 | 0;
      $3 = Math_imul($3 >>> 13 ^ $3, 1274126177);
      $3 = (($3 >>> 16 ^ $3) & 255) << 2;
      $4 = Math_fround(Math_fround(Math_fround($23_1 + Math_fround(Math_fround(Math_fround($45 * Math_fround(Math_fround($8_1 - $4) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$3 + 1090304 >> 2] * $14_1) - $8_1) + Math_fround(HEAPF32[$3 + 1091328 >> 2] * $31_1)) * $9_1))) + $4) * Math_fround(.3100000023841858))) + $13) * Math_fround(2.3809523582458496));
      $4 = $4 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($4, Math_fround(1.0)));
      $4 = Math_fround(Math_fround($4 * $4) * Math_fround(Math_fround(3.0) - Math_fround($4 + $4)));
     }
     $9_1 = Math_fround(Math_fround($2_1 + $38) * Math_fround(2.857142925262451));
     $9_1 = $9_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($9_1, Math_fround(1.0)));
     $8_1 = Math_fround(Math_fround(Math_fround(Math_fround($6_1 * Math_fround(.07999999821186066)) + $2_1) * Math_fround(2.857142686843872)) + Math_fround(-.714285671710968));
     $8_1 = $8_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($8_1, Math_fround(1.0)));
     $13 = Math_fround($9_1 * $8_1);
     $2_1 = Math_fround(Math_fround(Math_fround(Math_fround($6_1 * Math_fround(.12000000476837158)) + $2_1) - $41) * Math_fround(2.857142925262451));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $2_1 = Math_fround(Math_fround(Math_fround(Math_fround($13 * $13) * Math_fround(Math_fround(Math_fround($8_1 * Math_fround(-.699999988079071)) + Math_fround(1.0499999523162842)) * Math_fround(Math_fround(1.0) - $4))) * Math_fround(Math_fround(3.0) - Math_fround($9_1 + $9_1))) + Math_fround(Math_fround($2_1 * $2_1) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_fround(Math_min($2_1, Math_fround(1.0))) * Math_fround(255.0));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(255.0)));
     block19 : {
      if ($2_1 < Math_fround(4294967296.0) & $2_1 >= Math_fround(0.0)) {
       $3 = ~~$2_1 >>> 0;
       break block19;
      }
      $3 = 0;
     }
     $8_1 = Math_fround($6_1 * Math_fround(.6666666865348816));
     HEAP8[$7_1 + 2693536 | 0] = $3;
     $2_1 = Math_fround($11_1 * Math_fround(.10000000149011612));
     $6_1 = Math_fround(Math_floor($2_1));
     $2_1 = Math_fround($2_1 - $6_1);
     $9_1 = Math_fround(Math_fround(Math_fround($2_1 * $2_1) * $2_1) * Math_fround(Math_fround(Math_fround(Math_fround($2_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $2_1) + Math_fround(10.0)));
     if (Math_fround(Math_abs($6_1)) < Math_fround(2147483648.0)) {
      $3 = ~~$6_1
     } else {
      $3 = -2147483648
     }
     $53 = $7_1 + 2693537 | 0;
     $6_1 = Math_fround(Math_fround($12_1 * Math_fround(-2.6666667461395264)) + Math_fround(-.06666667014360428));
     $6_1 = $6_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($6_1, Math_fround(1.0)));
     $12_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($6_1 * $6_1) * Math_fround(.30000001192092896)) * Math_fround(Math_fround(3.0) - Math_fround($6_1 + $6_1))) + $8_1) + $40_1);
     $3 = Math_imul($3, 374761393);
     $5 = $24_1 + $3 | 0;
     $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
     $5 = (($5 >>> 16 ^ $5) & 255) << 2;
     $6_1 = Math_fround(Math_fround(HEAPF32[$5 + 1091328 >> 2] * $32_1) + Math_fround(HEAPF32[$5 + 1090304 >> 2] * $2_1));
     $5 = $3 + 374761393 | 0;
     $10_1 = $22_1 + $5 | 0;
     $10_1 = Math_imul($10_1 >>> 13 ^ $10_1, 1274126177);
     $10_1 = (($10_1 >>> 16 ^ $10_1) & 255) << 2;
     $8_1 = Math_fround($2_1 + Math_fround(-1.0));
     $3 = $3 + $22_1 | 0;
     $3 = Math_imul($3 >>> 13 ^ $3, 1274126177);
     $3 = (($3 >>> 16 ^ $3) & 255) << 2;
     $2_1 = Math_fround(Math_fround(HEAPF32[$3 + 1091328 >> 2] * $19_1) + Math_fround(HEAPF32[$3 + 1090304 >> 2] * $2_1));
     $2_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$10_1 + 1090304 >> 2] * $8_1) - $2_1) + Math_fround(HEAPF32[$10_1 + 1091328 >> 2] * $19_1)) * $9_1) + $2_1);
     $3 = $5 + $24_1 | 0;
     $3 = Math_imul($3 >>> 13 ^ $3, 1274126177);
     $3 = (($3 >>> 16 ^ $3) & 255) << 2;
     $2_1 = Math_fround(Math_fround(Math_fround($12_1 + Math_fround(Math_fround(Math_fround($46_1 * Math_fround(Math_fround($6_1 - $2_1) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$3 + 1090304 >> 2] * $8_1) - $6_1) + Math_fround(HEAPF32[$3 + 1091328 >> 2] * $32_1)) * $9_1))) + $2_1) * Math_fround(.3409999907016754))) * Math_fround(1.8518519401550293)) + Math_fround(.2222222238779068));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $2_1 = Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(255.0)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1)));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(255.0)));
     block23 : {
      if ($2_1 < Math_fround(4294967296.0) & $2_1 >= Math_fround(0.0)) {
       $3 = ~~$2_1 >>> 0;
       break block23;
      }
      $3 = 0;
     }
     HEAP8[$53 | 0] = $3;
     $5 = $7_1 + 2693538 | 0;
     $3 = 0;
     block24 : {
      if ($43_1) {
       break block24
      }
      $2_1 = Math_fround(Math_fround($22($11_1, $16_1) * Math_fround(-.5)) + Math_fround(-.699999988079071));
      $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
      $11_1 = Math_fround(Math_fround(Math_fround(Math_sqrt(Math_fround(Math_fround($11_1 * $11_1) + $50))) * Math_fround(-2.0000000949949026e-03)) + Math_fround(1.8000000715255737));
      $11_1 = $11_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($11_1, Math_fround(1.0)));
      $6_1 = Math_fround($2_1 * $11_1);
      $2_1 = Math_fround(Math_fround(Math_fround($6_1 * $6_1) * Math_fround(Math_fround($11_1 * Math_fround(-510.0)) + Math_fround(765.0))) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1)));
      $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(255.0)));
      if ($2_1 < Math_fround(4294967296.0) & $2_1 >= Math_fround(0.0)) {
       $3 = ~~$2_1 >>> 0;
       break block24;
      }
      $3 = 0;
     }
     HEAP8[$5 | 0] = $3;
     HEAP8[$7_1 + 2435298 | 0] = 0;
     HEAP8[$7_1 + 2435296 | 0] = 0;
     HEAP8[$7_1 + 2435297 | 0] = 0;
     $5 = $7_1 + 2693539 | 0;
     $2_1 = Math_fround($4 * Math_fround(255.0));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(255.0)));
     block27 : {
      if ($2_1 < Math_fround(4294967296.0) & $2_1 >= Math_fround(0.0)) {
       $3 = ~~$2_1 >>> 0;
       break block27;
      }
      $3 = 0;
     }
     HEAP8[$5 | 0] = $3;
     $7_1 = $7_1 + 2435299 | 0;
     $2_1 = Math_fround(Math_fround($4 * Math_fround(4.0)) + Math_fround(-1.2000000476837158));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $4 = Math_fround($2_1 * $2_1);
     $2_1 = Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1));
     $2_1 = Math_fround(Math_fround($4 * Math_fround($2_1 + $2_1)) + Math_fround(-.20000000298023224));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $2_1 = Math_fround($39_1 * Math_fround(Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(255.0)) * Math_fround(Math_fround($2_1 + $2_1) + Math_fround(-3.0))) + Math_fround(255.0)));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(255.0)));
     block29 : {
      if ($2_1 < Math_fround(4294967296.0) & $2_1 >= Math_fround(0.0)) {
       $3 = ~~$2_1 >>> 0;
       break block29;
      }
      $3 = 0;
     }
     HEAP8[$7_1 | 0] = $3;
     $21_1 = $21_1 + 1 | 0;
     $15_1 = $15_1 + 4 | 0;
     if (($15_1 | 0) != 5380) {
      continue
     }
     break;
    };
    $25_1 = $25_1 + 5388 | 0;
    $35_1 = $35_1 + 5380 | 0;
    $26_1 = $26_1 + 1 | 0;
    if (($1_1 | 0) != ($26_1 | 0)) {
     continue
    }
    break;
   };
  }
  global$0 = $20_1 + 16 | 0;
 }
 
 function $21($0, $1_1) {
  var $2_1 = Math_fround(0), $3 = 0, $4 = Math_fround(0), $5 = 0, $6_1 = Math_fround(0), $7_1 = 0, $8_1 = 0, $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13 = Math_fround(0), $14_1 = 0, $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = 0, $19_1 = Math_fround(0), $20_1 = Math_fround(0), $21_1 = Math_fround(0), $22_1 = Math_fround(0), $23_1 = Math_fround(0), $24_1 = Math_fround(0), $25_1 = Math_fround(0), $26_1 = Math_fround(0), $27_1 = Math_fround(0);
  $14_1 = global$0 - 32 | 0;
  global$0 = $14_1;
  $12_1 = HEAPF32[273601];
  $13 = Math_fround(Math_fround($0 * Math_fround(.10000000149011612)) + Math_fround(160.0));
  $17_1 = Math_fround(Math_fround($1_1 * Math_fround(.10000000149011612)) + Math_fround(160.0));
  $6_1 = $23(265952, $13, $17_1);
  $4 = Math_fround(Math_sqrt(Math_fround(Math_fround($1_1 * $1_1) + Math_fround($0 * $0))));
  $2_1 = Math_fround(Math_fround($4 * Math_fround(1.5625000232830644e-03)) + Math_fround(-.40625));
  $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
  $2_1 = Math_fround($22($0, $1_1) * Math_fround(Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(-.8199999928474426)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))) + Math_fround(1.0)));
  $23_1 = HEAPF32[273602];
  $21_1 = Math_fround($6_1 + Math_fround($2_1 * $23_1));
  $2_1 = Math_fround(Math_fround($4 * Math_fround(.002222222276031971)) + Math_fround(-.3777777850627899));
  $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
  $24_1 = Math_fround(Math_fround($2_1 * $2_1) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1)));
  if (!($24_1 <= Math_fround(0.0))) {
   $6_1 = Math_fround($1_1 * Math_fround(.019999999552965164));
   $2_1 = Math_fround(Math_floor($6_1));
   block2 : {
    if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
     $3 = ~~$2_1;
     break block2;
    }
    $3 = -2147483648;
   }
   $3 = Math_imul($3, 668265263);
   $2_1 = Math_fround($6_1 - $2_1);
   $19_1 = Math_fround(Math_fround(Math_fround($2_1 * $2_1) * $2_1) * Math_fround(Math_fround(Math_fround(Math_fround($2_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $2_1) + Math_fround(10.0)));
   $11_1 = Math_fround($0 * Math_fround(.019999999552965164));
   $9_1 = Math_fround($12_1 + $11_1);
   $4 = Math_fround(Math_floor($9_1));
   block4 : {
    if (Math_fround(Math_abs($4)) < Math_fround(2147483648.0)) {
     $8_1 = ~~$4;
     break block4;
    }
    $8_1 = -2147483648;
   }
   $8_1 = Math_imul($8_1, 374761393);
   $18_1 = $3 + 668265263 | 0;
   $5 = $8_1 + $18_1 | 0;
   $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
   $5 = (($5 >>> 16 ^ $5) & 255) << 2;
   $10_1 = Math_fround($2_1 + Math_fround(-1.0));
   $4 = Math_fround($9_1 - $4);
   $9_1 = Math_fround(Math_fround(HEAPF32[$5 + 1091328 >> 2] * $10_1) + Math_fround(HEAPF32[$5 + 1090304 >> 2] * $4));
   $5 = $8_1 + 374761393 | 0;
   $7_1 = $3 + $5 | 0;
   $7_1 = Math_imul($7_1 >>> 13 ^ $7_1, 1274126177);
   $7_1 = (($7_1 >>> 16 ^ $7_1) & 255) << 2;
   $15_1 = Math_fround($4 + Math_fround(-1.0));
   $3 = $3 + $8_1 | 0;
   $3 = Math_imul($3 >>> 13 ^ $3, 1274126177);
   $3 = (($3 >>> 16 ^ $3) & 255) << 2;
   $16_1 = Math_fround(Math_fround(HEAPF32[$3 + 1091328 >> 2] * $2_1) + Math_fround(HEAPF32[$3 + 1090304 >> 2] * $4));
   $20_1 = Math_fround(Math_fround(Math_fround(HEAPF32[$7_1 + 1090304 >> 2] * $15_1) - $16_1) + Math_fround(HEAPF32[$7_1 + 1091328 >> 2] * $2_1));
   $2_1 = Math_fround(Math_fround(Math_fround($4 * $4) * $4) * Math_fround(Math_fround(Math_fround(Math_fround($4 * Math_fround(6.0)) + Math_fround(-15.0)) * $4) + Math_fround(10.0)));
   $4 = Math_fround(Math_fround($20_1 * $2_1) + $16_1);
   $3 = $5 + $18_1 | 0;
   $3 = Math_imul($3 >>> 13 ^ $3, 1274126177);
   $3 = (($3 >>> 16 ^ $3) & 255) << 2;
   $9_1 = Math_fround(Math_fround(Math_fround(Math_fround($19_1 * Math_fround(Math_fround($9_1 - $4) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$3 + 1090304 >> 2] * $15_1) - $9_1) + Math_fround(HEAPF32[$3 + 1091328 >> 2] * $10_1)) * $2_1))) + $4) * Math_fround(21.69999885559082)) + $1_1);
   $10_1 = Math_fround($9_1 * Math_fround(.014749999158084393));
   $4 = Math_fround(Math_floor($11_1));
   block6 : {
    if (Math_fround(Math_abs($4)) < Math_fround(2147483648.0)) {
     $3 = ~~$4;
     break block6;
    }
    $3 = -2147483648;
   }
   $3 = Math_imul($3, 374761393);
   $6_1 = Math_fround($12_1 + $6_1);
   $2_1 = Math_fround(Math_floor($6_1));
   block8 : {
    if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
     $8_1 = ~~$2_1;
     break block8;
    }
    $8_1 = -2147483648;
   }
   $2_1 = Math_fround($6_1 - $2_1);
   $19_1 = Math_fround(Math_fround(Math_fround($2_1 * $2_1) * $2_1) * Math_fround(Math_fround(Math_fround(Math_fround($2_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $2_1) + Math_fround(10.0)));
   $8_1 = Math_imul($8_1, 668265263);
   $18_1 = $8_1 + 668265263 | 0;
   $5 = $3 + $18_1 | 0;
   $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
   $5 = (($5 >>> 16 ^ $5) & 255) << 2;
   $6_1 = Math_fround($2_1 + Math_fround(-1.0));
   $4 = Math_fround($11_1 - $4);
   $11_1 = Math_fround(Math_fround(HEAPF32[$5 + 1091328 >> 2] * $6_1) + Math_fround(HEAPF32[$5 + 1090304 >> 2] * $4));
   $5 = $3 + 374761393 | 0;
   $7_1 = $5 + $8_1 | 0;
   $7_1 = Math_imul($7_1 >>> 13 ^ $7_1, 1274126177);
   $7_1 = (($7_1 >>> 16 ^ $7_1) & 255) << 2;
   $15_1 = Math_fround($4 + Math_fround(-1.0));
   $3 = $3 + $8_1 | 0;
   $3 = Math_imul($3 >>> 13 ^ $3, 1274126177);
   $3 = (($3 >>> 16 ^ $3) & 255) << 2;
   $16_1 = Math_fround(Math_fround(HEAPF32[$3 + 1091328 >> 2] * $2_1) + Math_fround(HEAPF32[$3 + 1090304 >> 2] * $4));
   $20_1 = Math_fround(Math_fround(Math_fround(HEAPF32[$7_1 + 1090304 >> 2] * $15_1) - $16_1) + Math_fround(HEAPF32[$7_1 + 1091328 >> 2] * $2_1));
   $2_1 = Math_fround(Math_fround(Math_fround($4 * $4) * $4) * Math_fround(Math_fround(Math_fround(Math_fround($4 * Math_fround(6.0)) + Math_fround(-15.0)) * $4) + Math_fround(10.0)));
   $4 = Math_fround(Math_fround($20_1 * $2_1) + $16_1);
   $3 = $5 + $18_1 | 0;
   $3 = Math_imul($3 >>> 13 ^ $3, 1274126177);
   $3 = (($3 >>> 16 ^ $3) & 255) << 2;
   $25_1 = Math_fround(Math_fround(Math_fround(Math_fround($19_1 * Math_fround(Math_fround($11_1 - $4) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$3 + 1090304 >> 2] * $15_1) - $11_1) + Math_fround(HEAPF32[$3 + 1091328 >> 2] * $6_1)) * $2_1))) + $4) * Math_fround(21.69999885559082)) + $0);
   $6_1 = Math_fround(Math_fround($25_1 * Math_fround(.012500000186264515)) + $12_1);
   $11_1 = Math_fround(Math_fround($9_1 * Math_fround(.020250000059604645)) + Math_fround(Math_fround($6_1 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)));
   $10_1 = Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.6200000047683716)) + Math_fround(3.0999999046325684)) + $10_1);
   $15_1 = Math_fround(Math_fround(Math_fround($11_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($10_1 * Math_fround(1.6200000047683716)));
   $4 = Math_fround($15_1 * Math_fround(-1.1799999475479126));
   $16_1 = Math_fround(Math_fround(Math_fround($11_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($10_1 * Math_fround(-1.1799999475479126)));
   $19_1 = Math_fround(Math_fround($16_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863));
   $20_1 = Math_fround($15_1 * Math_fround(1.6200000047683716));
   $22_1 = Math_fround(Math_fround($16_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684));
   $2_1 = $13 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($13, Math_fround(319.9989929199219)));
   block10 : {
    if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
     $3 = ~~$2_1;
     break block10;
    }
    $3 = -2147483648;
   }
   $13 = Math_fround($19_1 + $4);
   $19_1 = Math_fround($22_1 + $20_1);
   $20_1 = Math_fround($9_1 * Math_fround(.012500000186264515));
   $3 = $3 << 2;
   $4 = $17_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($17_1, Math_fround(319.9989929199219)));
   block12 : {
    if (Math_fround(Math_abs($4)) < Math_fround(2147483648.0)) {
     $8_1 = ~~$4;
     break block12;
    }
    $8_1 = -2147483648;
   }
   $3 = $3 + Math_imul($8_1, 1284) | 0;
   $17_1 = HEAPF32[$3 + 679416 >> 2];
   $22_1 = HEAPF32[$3 + 679412 >> 2];
   $26_1 = HEAPF32[$3 + 678132 >> 2];
   $27_1 = HEAPF32[$3 + 678128 >> 2];
   $12($14_1 + 16 | 0, $6_1, $10_1, $15_1, $19_1, $20_1, $11_1, $16_1, $13);
   $6_1 = Math_fround($25_1 * Math_fround(.05000000074505806));
   $13 = Math_fround(Math_floor($6_1));
   block14 : {
    if (Math_fround(Math_abs($13)) < Math_fround(2147483648.0)) {
     $3 = ~~$13;
     break block14;
    }
    $3 = -2147483648;
   }
   $3 = Math_imul($3, 374761393);
   $11_1 = Math_fround(Math_fround($9_1 * Math_fround(.05000000074505806)) + $12_1);
   $9_1 = Math_fround(Math_floor($11_1));
   block16 : {
    if (Math_fround(Math_abs($9_1)) < Math_fround(2147483648.0)) {
     $8_1 = ~~$9_1;
     break block16;
    }
    $8_1 = -2147483648;
   }
   $2_1 = Math_fround($2_1 - Math_fround(Math_trunc($2_1)));
   $10_1 = Math_fround(Math_fround(1.0) - $2_1);
   $15_1 = Math_fround($22_1 * $10_1);
   $10_1 = Math_fround(Math_fround($26_1 * $2_1) + Math_fround($27_1 * $10_1));
   $2_1 = Math_fround(Math_fround(Math_fround(Math_fround($15_1 - $10_1) + Math_fround($17_1 * $2_1)) * Math_fround($4 - Math_fround(Math_trunc($4)))) + $10_1);
   $17_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
   $2_1 = Math_fround($11_1 - $9_1);
   $10_1 = Math_fround(Math_fround(Math_fround($2_1 * $2_1) * $2_1) * Math_fround(Math_fround(Math_fround(Math_fround($2_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $2_1) + Math_fround(10.0)));
   $9_1 = Math_fround($2_1 + Math_fround(-1.0));
   $8_1 = Math_imul($8_1, 668265263);
   $18_1 = $8_1 + 668265263 | 0;
   $5 = $3 + $18_1 | 0;
   $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
   $5 = (($5 >>> 16 ^ $5) & 255) << 2;
   $4 = Math_fround($6_1 - $13);
   $13 = Math_fround(Math_fround($9_1 * HEAPF32[$5 + 1091328 >> 2]) + Math_fround(HEAPF32[$5 + 1090304 >> 2] * $4));
   $5 = $3 + 374761393 | 0;
   $7_1 = $5 + $8_1 | 0;
   $7_1 = Math_imul($7_1 >>> 13 ^ $7_1, 1274126177);
   $7_1 = (($7_1 >>> 16 ^ $7_1) & 255) << 2;
   $6_1 = Math_fround($4 + Math_fround(-1.0));
   $11_1 = Math_fround(Math_fround($2_1 * HEAPF32[$7_1 + 1091328 >> 2]) + Math_fround($6_1 * HEAPF32[$7_1 + 1090304 >> 2]));
   $3 = $3 + $8_1 | 0;
   $3 = Math_imul($3 >>> 13 ^ $3, 1274126177);
   $3 = (($3 >>> 16 ^ $3) & 255) << 2;
   $2_1 = Math_fround(Math_fround($2_1 * HEAPF32[$3 + 1091328 >> 2]) + Math_fround($4 * HEAPF32[$3 + 1090304 >> 2]));
   $4 = Math_fround(Math_fround(Math_fround($4 * $4) * $4) * Math_fround(Math_fround(Math_fround(Math_fround($4 * Math_fround(6.0)) + Math_fround(-15.0)) * $4) + Math_fround(10.0)));
   $2_1 = Math_fround(Math_fround(Math_fround($11_1 - $2_1) * $4) + $2_1);
   $3 = $5 + $18_1 | 0;
   $3 = Math_imul($3 >>> 13 ^ $3, 1274126177);
   $3 = (($3 >>> 16 ^ $3) & 255) << 2;
   $4 = Math_fround(Math_fround($17_1 * Math_fround(13.949999809265137)) * Math_fround(Math_fround($10_1 * Math_fround(Math_fround($13 - $2_1) + Math_fround(Math_fround(Math_fround(Math_fround($9_1 * HEAPF32[$3 + 1091328 >> 2]) + Math_fround(HEAPF32[$3 + 1090304 >> 2] * $6_1)) - $13) * $4))) + $2_1));
   $2_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$14_1 + 20 >> 2] * Math_fround(1.25))));
   $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
   $6_1 = Math_fround(Math_fround($2_1 * $2_1) * Math_fround(.5));
   $2_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$14_1 + 16 >> 2] * Math_fround(1.25))));
   $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
   $6_1 = Math_fround($6_1 + Math_fround($2_1 * $2_1));
   $2_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$14_1 + 24 >> 2] * Math_fround(1.25))));
   $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
   $6_1 = Math_fround($6_1 + Math_fround(Math_fround($2_1 * $2_1) * Math_fround(.25)));
   $2_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$14_1 + 28 >> 2] * Math_fround(1.25))));
   $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
   $21_1 = Math_fround(Math_fround(Math_fround($4 + Math_fround(Math_fround(Math_fround(Math_fround($17_1 * Math_fround(30.0)) + Math_fround(5.0)) * Math_fround(Math_min($23_1, Math_fround(1.2999999523162842)))) * Math_fround(Math_fround(Math_fround($6_1 + Math_fround(Math_fround($2_1 * $2_1) * Math_fround(.125))) * Math_fround(.5333333611488342)) + Math_fround(-.44999998807907104)))) * $24_1) + $21_1);
  }
  $0 = Math_fround($12_1 + Math_fround($0 * Math_fround(.1899999976158142)));
  $4 = $0;
  $12_1 = Math_fround(Math_fround(Math_fround($1_1 * Math_fround(.22419998049736023)) + Math_fround(3.0999999046325684)) + Math_fround($0 * Math_fround(1.6200000047683716)));
  $6_1 = $12_1;
  $0 = Math_fround(Math_fround(Math_fround($0 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($1_1 * Math_fround(.3077999949455261)));
  $2_1 = Math_fround(Math_fround(Math_fround($0 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($12_1 * Math_fround(1.6200000047683716)));
  $12_1 = Math_fround(Math_fround(Math_fround($0 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($12_1 * Math_fround(-1.1799999475479126)));
  $12($14_1, $4, $6_1, $2_1, Math_fround(Math_fround(Math_fround($12_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($2_1 * Math_fround(1.6200000047683716))), Math_fround($1_1 * Math_fround(.1899999976158142)), $0, $12_1, Math_fround(Math_fround(Math_fround($12_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($2_1 * Math_fround(-1.1799999475479126))));
  global$0 = $14_1 + 32 | 0;
  return Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$14_1 >> 2] + Math_fround(HEAPF32[$14_1 + 4 >> 2] * Math_fround(.5))) + Math_fround(HEAPF32[$14_1 + 8 >> 2] * Math_fround(.25))) * Math_fround(.11428571492433548)) + $21_1);
 }
 
 function $22($0, $1_1) {
  var $2_1 = Math_fround(0), $3 = Math_fround(0), $4 = Math_fround(0), $5 = Math_fround(0), $6_1 = Math_fround(0), $7_1 = 0, $8_1 = 0, $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = Math_fround(0), $13 = 0, $14_1 = Math_fround(0), $15_1 = 0, $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = Math_fround(0), $21_1 = Math_fround(0), $22_1 = Math_fround(0), $23_1 = Math_fround(0), $24_1 = Math_fround(0), $25_1 = Math_fround(0), $26_1 = Math_fround(0), $27_1 = 0, $28_1 = Math_fround(0), $29_1 = Math_fround(0), $30_1 = Math_fround(0), $31_1 = Math_fround(0), $32_1 = Math_fround(0), $33_1 = Math_fround(0), $34_1 = Math_fround(0), $35_1 = 0, $36_1 = 0, $37_1 = 0, $38 = 0, $39_1 = Math_fround(0), $40_1 = Math_fround(0), $41 = 0, $42 = 0, $43_1 = 0, $44 = 0, $45 = 0, $46_1 = 0;
  $8_1 = global$0 - 592 | 0;
  global$0 = $8_1;
  $2_1 = HEAPF32[273601];
  block10 : {
   block9 : {
    switch (HEAP32[273600]) {
    case 0:
     $9_1 = Math_fround($0 * Math_fround(.012000000104308128));
     $3 = Math_fround($2_1 + $9_1);
     $12_1 = $3;
     $4 = Math_fround(Math_fround(Math_fround($1_1 * Math_fround(.014159999787807465)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.6200000047683716)));
     $14_1 = $4;
     $3 = Math_fround(Math_fround(Math_fround($3 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($1_1 * Math_fround(.019440000876784325)));
     $5 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.1799999475479126)));
     $4 = Math_fround(Math_fround(Math_fround($4 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($3 * Math_fround(1.6200000047683716)));
     $6_1 = Math_fround($1_1 * Math_fround(.012000000104308128));
     $12($8_1 + 144 | 0, $12_1, $14_1, $5, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716))), $6_1, $3, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($5 * Math_fround(-1.1799999475479126))));
     $3 = Math_fround(Math_fround($6_1 + Math_fround(31.0)) + $2_1);
     $4 = Math_fround(Math_fround(Math_fround($0 * Math_fround(.019440000876784325)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.1799999475479126)));
     $12_1 = $4;
     $5 = Math_fround(Math_fround($3 * Math_fround(1.6200000047683716)) + Math_fround(Math_fround(7.300000190734863) - Math_fround($0 * Math_fround(.014159999787807465))));
     $6_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
     $4 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($4 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 128 | 0, $9_1, $12_1, $6_1, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716))), $3, $5, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126))));
     $4 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 148 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 144 >> 2]) + Math_fround(HEAPF32[$8_1 + 152 >> 2] * Math_fround(.25))) * Math_fround(11.428571701049805)) + $0);
     $5 = Math_fround(Math_fround($4 * Math_fround(.009499999694526196)) + $2_1);
     $14_1 = $5;
     $3 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 132 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 128 >> 2]) + Math_fround(HEAPF32[$8_1 + 136 >> 2] * Math_fround(.25))) * Math_fround(11.428571701049805)) + $1_1);
     $6_1 = Math_fround(Math_fround($3 * Math_fround(.009499999694526196)) - $2_1);
     $9_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.1799999475479126)));
     $19_1 = $9_1;
     $5 = Math_fround(Math_fround(Math_fround($5 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(1.6200000047683716)));
     $12_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($9_1 * Math_fround(1.6200000047683716)));
     $9_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($9_1 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 112 | 0, $14_1, $19_1, $12_1, Math_fround(Math_fround(Math_fround($9_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($12_1 * Math_fround(1.6200000047683716))), $6_1, $5, $9_1, Math_fround(Math_fround(Math_fround($9_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($12_1 * Math_fround(-1.1799999475479126))));
     $5 = Math_fround(Math_fround($4 * Math_fround(.010499999858438969)) + $2_1);
     $12_1 = $5;
     $6_1 = Math_fround(Math_fround(Math_fround($3 * Math_fround(.012389998883008957)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716)));
     $14_1 = $6_1;
     $5 = Math_fround(Math_fround(Math_fround($5 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($3 * Math_fround(.017009999603033066)));
     $9_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716)));
     $6_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 96 | 0, $12_1, $14_1, $9_1, Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($9_1 * Math_fround(1.6200000047683716))), Math_fround($3 * Math_fround(.010499999858438969)), $5, $6_1, Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($9_1 * Math_fround(-1.1799999475479126))));
     $2_1 = Math_fround(Math_fround($2_1 + Math_fround(9.0)) + Math_fround($4 * Math_fround(.013000000268220901)));
     $6_1 = $2_1;
     $4 = Math_fround(Math_fround(Math_fround($3 * Math_fround(.015339999459683895)) + Math_fround(3.0999999046325684)) + Math_fround($2_1 * Math_fround(1.6200000047683716)));
     $9_1 = $4;
     $2_1 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($3 * Math_fround(.021060001105070114)));
     $5 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
     $4 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($4 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 80 | 0, $6_1, $9_1, $5, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716))), Math_fround($3 * Math_fround(.013000000268220901)), $2_1, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($5 * Math_fround(-1.1799999475479126))));
     $2_1 = Math_fround($1_1 + Math_fround(26.0));
     $1_1 = Math_fround($2_1 * $2_1);
     $2_1 = Math_fround($0 + Math_fround(8.0));
     $3 = Math_fround(Math_sqrt(Math_fround($1_1 + Math_fround($2_1 * $2_1))));
     $2_1 = Math_fround(Math_fround($3 * Math_fround(-.02415459044277668)) + Math_fround(1.1111111640930176));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $0 = Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(9.0)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1)));
     $2_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$8_1 + 116 >> 2] * Math_fround(1.25))));
     $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
     $1_1 = Math_fround(Math_fround($2_1 * $2_1) * Math_fround(.5));
     $2_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$8_1 + 112 >> 2] * Math_fround(1.25))));
     $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
     $1_1 = Math_fround($1_1 + Math_fround($2_1 * $2_1));
     $2_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$8_1 + 120 >> 2] * Math_fround(1.25))));
     $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
     $2_1 = Math_fround($1_1 + Math_fround(Math_fround($2_1 * $2_1) * Math_fround(.25)));
     $0 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 100 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 96 >> 2]) + Math_fround(HEAPF32[$8_1 + 104 >> 2] * Math_fround(.25))) * Math_fround(7.142857551574707)) + Math_fround(-5.0)) + Math_fround($0 * Math_fround(Math_fround($2_1 * Math_fround(.3428571820259094)) + Math_fround(.550000011920929))));
     $2_1 = Math_fround(Math_fround($2_1 * Math_fround(.7142857313156128)) + Math_fround(-.25));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $3 = Math_fround(Math_fround($3 * Math_fround(.028985507786273956)) + Math_fround(-.20000001788139343));
     $3 = $3 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($3, Math_fround(1.0)));
     $4 = Math_fround($2_1 * $3);
     $0 = Math_fround($0 + Math_fround(Math_fround(Math_fround($4 * $4) * Math_fround(Math_fround($3 * Math_fround(-16.0)) + Math_fround(24.0))) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))));
     $2_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$8_1 + 84 >> 2] * Math_fround(1.25))));
     $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
     $1_1 = Math_fround(Math_fround($2_1 * $2_1) * Math_fround(.5));
     $2_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$8_1 + 80 >> 2] * Math_fround(1.25))));
     $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
     $1_1 = Math_fround($1_1 + Math_fround($2_1 * $2_1));
     $2_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$8_1 + 88 >> 2] * Math_fround(1.25))));
     $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
     $1_1 = Math_fround($1_1 + Math_fround(Math_fround($2_1 * $2_1) * Math_fround(.25)));
     $2_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$8_1 + 92 >> 2] * Math_fround(1.25))));
     $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
     $2_1 = Math_fround(Math_fround(Math_fround($1_1 + Math_fround(Math_fround($2_1 * $2_1) * Math_fround(.125))) * Math_fround(3.1372547149658203)) + Math_fround(-4.7058820724487305));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $6_1 = Math_fround($0 + Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(5.0)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))));
     break block10;
    case 1:
     $9_1 = Math_fround($0 * Math_fround(.014000000432133675));
     $3 = Math_fround($2_1 + $9_1);
     $12_1 = $3;
     $4 = Math_fround(Math_fround(Math_fround($1_1 * Math_fround(.016519999131560326)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.6200000047683716)));
     $14_1 = $4;
     $3 = Math_fround(Math_fround(Math_fround($3 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($1_1 * Math_fround(.022680001333355904)));
     $5 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.1799999475479126)));
     $4 = Math_fround(Math_fround(Math_fround($4 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($3 * Math_fround(1.6200000047683716)));
     $6_1 = Math_fround($1_1 * Math_fround(.014000000432133675));
     $12($8_1 + 224 | 0, $12_1, $14_1, $5, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716))), $6_1, $3, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($5 * Math_fround(-1.1799999475479126))));
     $3 = Math_fround(Math_fround($6_1 + Math_fround(31.0)) + $2_1);
     $4 = Math_fround(Math_fround(Math_fround($0 * Math_fround(.022680001333355904)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.1799999475479126)));
     $12_1 = $4;
     $5 = Math_fround(Math_fround($3 * Math_fround(1.6200000047683716)) + Math_fround(Math_fround(7.300000190734863) - Math_fround($0 * Math_fround(.016519999131560326))));
     $6_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
     $4 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($4 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 208 | 0, $9_1, $12_1, $6_1, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716))), $3, $5, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126))));
     $3 = Math_fround($2_1 + Math_fround($0 * Math_fround(.00800000037997961)));
     $6_1 = $3;
     $4 = Math_fround(Math_fround(Math_fround($1_1 * Math_fround(.009440000168979168)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.6200000047683716)));
     $9_1 = $4;
     $3 = Math_fround(Math_fround(Math_fround($3 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($1_1 * Math_fround(.012960000894963741)));
     $5 = Math_fround(Math_fround(Math_fround($3 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
     $4 = Math_fround(Math_fround(Math_fround($3 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($4 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 192 | 0, $6_1, $9_1, $5, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716))), Math_fround($1_1 * Math_fround(.00800000037997961)), $3, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($5 * Math_fround(-1.1799999475479126))));
     $9_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 228 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 224 >> 2]) + Math_fround(HEAPF32[$8_1 + 232 >> 2] * Math_fround(.25))) * Math_fround(10.0)) + $0);
     $4 = Math_fround(Math_fround($9_1 * Math_fround(.020999999716877937)) + $2_1);
     $12_1 = $4;
     $3 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 212 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 208 >> 2]) + Math_fround(HEAPF32[$8_1 + 216 >> 2] * Math_fround(.25))) * Math_fround(10.0)) + $1_1);
     $5 = Math_fround(Math_fround(Math_fround($3 * Math_fround(.024779997766017914)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
     $14_1 = $5;
     $4 = Math_fround(Math_fround(Math_fround($4 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($3 * Math_fround(.03401999920606613)));
     $6_1 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716)));
     $5 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($5 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 176 | 0, $12_1, $14_1, $6_1, Math_fround(Math_fround(Math_fround($5 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716))), Math_fround($3 * Math_fround(.020999999716877937)), $4, $5, Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126))));
     $2_1 = Math_fround(Math_fround($9_1 * Math_fround(.017000000923871994)) + $2_1);
     $6_1 = $2_1;
     $4 = Math_fround(Math_fround(Math_fround($3 * Math_fround(.02006000094115734)) + Math_fround(3.0999999046325684)) + Math_fround($2_1 * Math_fround(1.6200000047683716)));
     $9_1 = $4;
     $2_1 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($3 * Math_fround(.027540002018213272)));
     $5 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
     $4 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($4 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 160 | 0, $6_1, $9_1, $5, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716))), Math_fround($3 * Math_fround(.017000000923871994)), $2_1, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($5 * Math_fround(-1.1799999475479126))));
     $3 = Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 196 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 192 >> 2]) * Math_fround(16.66666603088379)) + Math_fround(Math_fround($1_1 * Math_fround(.8500000238418579)) + Math_fround($0 * Math_fround(-.30000001192092896))));
     $2_1 = Math_fround(Math_fround($3 * Math_fround(.016129031777381897)) + Math_fround(-.4838709533214569));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $0 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 180 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 176 >> 2]) + Math_fround(HEAPF32[$8_1 + 184 >> 2] * Math_fround(.25))) + Math_fround(HEAPF32[$8_1 + 188 >> 2] * Math_fround(.125))) * Math_fround(3.6666667461395264)) + Math_fround(-2.0)) + Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(9.0)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))));
     $2_1 = Math_fround(Math_fround($3 * Math_fround(-.01315789483487606)) + Math_fround(-.1315789520740509));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $0 = Math_fround($0 + Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(15.0)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))));
     $2_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$8_1 + 164 >> 2] * Math_fround(1.25))));
     $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
     $1_1 = Math_fround(Math_fround($2_1 * $2_1) * Math_fround(.5));
     $2_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$8_1 + 160 >> 2] * Math_fround(1.25))));
     $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
     $1_1 = Math_fround($1_1 + Math_fround($2_1 * $2_1));
     $2_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$8_1 + 168 >> 2] * Math_fround(1.25))));
     $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
     $1_1 = Math_fround($1_1 + Math_fround(Math_fround($2_1 * $2_1) * Math_fround(.25)));
     $2_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$8_1 + 172 >> 2] * Math_fround(1.25))));
     $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
     $2_1 = Math_fround(Math_fround(Math_fround($1_1 + Math_fround(Math_fround($2_1 * $2_1) * Math_fround(.125))) * Math_fround(1.523809790611267)) + Math_fround(-1.714285969734192));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $3 = Math_fround(Math_fround($3 * Math_fround(-.02222222276031971)) + Math_fround(.1111111119389534));
     $3 = $3 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($3, Math_fround(1.0)));
     $4 = Math_fround($2_1 * $3);
     $6_1 = Math_fround($0 + Math_fround(Math_fround(Math_fround($4 * $4) * Math_fround(Math_fround($3 * Math_fround(-12.0)) + Math_fround(18.0))) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))));
     break block10;
    case 2:
     $9_1 = Math_fround($0 * Math_fround(.02199999988079071));
     $3 = Math_fround($2_1 + $9_1);
     $12_1 = $3;
     $4 = Math_fround(Math_fround(Math_fround($1_1 * Math_fround(.02595999836921692)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.6200000047683716)));
     $14_1 = $4;
     $3 = Math_fround(Math_fround(Math_fround($3 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($1_1 * Math_fround(.03564000129699707)));
     $5 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.1799999475479126)));
     $4 = Math_fround(Math_fround(Math_fround($4 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($3 * Math_fround(1.6200000047683716)));
     $6_1 = Math_fround($1_1 * Math_fround(.02199999988079071));
     $12($8_1 + 320 | 0, $12_1, $14_1, $5, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716))), $6_1, $3, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($5 * Math_fround(-1.1799999475479126))));
     $3 = Math_fround(Math_fround($6_1 + Math_fround(31.0)) + $2_1);
     $4 = Math_fround(Math_fround(Math_fround($0 * Math_fround(.03564000129699707)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.1799999475479126)));
     $12_1 = $4;
     $5 = Math_fround(Math_fround($3 * Math_fround(1.6200000047683716)) + Math_fround(Math_fround(7.300000190734863) - Math_fround($0 * Math_fround(.02595999836921692))));
     $6_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
     $4 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($4 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 304 | 0, $9_1, $12_1, $6_1, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716))), $3, $5, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126))));
     $4 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 324 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 320 >> 2]) + Math_fround(HEAPF32[$8_1 + 328 >> 2] * Math_fround(.25))) * Math_fround(6.428571701049805)) + $0);
     $5 = Math_fround(Math_fround($4 * Math_fround(.05000000074505806)) + $2_1);
     $12_1 = $5;
     $3 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 308 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 304 >> 2]) + Math_fround(HEAPF32[$8_1 + 312 >> 2] * Math_fround(.25))) * Math_fround(6.428571701049805)) + $1_1);
     $6_1 = Math_fround(Math_fround(Math_fround($3 * Math_fround(.05899999663233757)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716)));
     $14_1 = $6_1;
     $5 = Math_fround(Math_fround(Math_fround($5 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($3 * Math_fround(.08100000023841858)));
     $9_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716)));
     $6_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 288 | 0, $12_1, $14_1, $9_1, Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($9_1 * Math_fround(1.6200000047683716))), Math_fround($3 * Math_fround(.05000000074505806)), $5, $6_1, Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($9_1 * Math_fround(-1.1799999475479126))));
     $17_1 = HEAPF32[$8_1 + 288 >> 2];
     $14_1 = HEAPF32[$8_1 + 292 >> 2];
     $21_1 = HEAPF32[$8_1 + 296 >> 2];
     $5 = Math_fround(Math_fround($4 * Math_fround(.020999999716877937)) + $2_1);
     $19_1 = $5;
     $16_1 = Math_fround($3 * Math_fround(.020999999716877937));
     $6_1 = Math_fround($16_1 + Math_fround(5.0));
     $9_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.1799999475479126)));
     $18_1 = $9_1;
     $5 = Math_fround(Math_fround(Math_fround($5 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(1.6200000047683716)));
     $12_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($9_1 * Math_fround(1.6200000047683716)));
     $9_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($9_1 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 272 | 0, $19_1, $18_1, $12_1, Math_fround(Math_fround(Math_fround($9_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($12_1 * Math_fround(1.6200000047683716))), $6_1, $5, $9_1, Math_fround(Math_fround(Math_fround($9_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($12_1 * Math_fround(-1.1799999475479126))));
     $5 = $40(Math_fround(Math_fround($3 * Math_fround(.04899999871850014)) + Math_fround($2_1 + $2_1)));
     $20_1 = Math_fround(Math_fround($40(Math_fround($16_1 + $2_1)) * Math_fround(22.0)) + Math_fround($5 * Math_fround(11.0)));
     $22_1 = $20_1 < $4 ? Math_fround(3.0) : Math_fround(8.0);
     $16_1 = Math_fround(Math_floor($22_1));
     block12 : {
      if (Math_fround(Math_abs($16_1)) < Math_fround(2147483648.0)) {
       $11_1 = ~~$16_1;
       break block12;
      }
      $11_1 = -2147483648;
     }
     $7_1 = Math_imul($11_1, 668265263);
     $25_1 = Math_fround(Math_fround($3 * Math_fround(.019999999552965164)) + $2_1);
     $18_1 = Math_fround(Math_floor($25_1));
     block14 : {
      if (Math_fround(Math_abs($18_1)) < Math_fround(2147483648.0)) {
       $11_1 = ~~$18_1;
       break block14;
      }
      $11_1 = -2147483648;
     }
     $15_1 = Math_imul($11_1, 374761393);
     $11_1 = $15_1 + 374761393 | 0;
     $10_1 = $7_1 + $11_1 | 0;
     $10_1 = Math_imul($10_1 >>> 13 ^ $10_1, 1274126177);
     $10_1 = (($10_1 >>> 16 ^ $10_1) & 255) << 2;
     $28_1 = HEAPF32[$10_1 + 1091328 >> 2];
     $29_1 = HEAPF32[$10_1 + 1090304 >> 2];
     $10_1 = $7_1 + $15_1 | 0;
     $10_1 = Math_imul($10_1 >>> 13 ^ $10_1, 1274126177);
     $10_1 = (($10_1 >>> 16 ^ $10_1) & 255) << 2;
     $30_1 = HEAPF32[$10_1 + 1091328 >> 2];
     $31_1 = HEAPF32[$10_1 + 1090304 >> 2];
     $7_1 = $7_1 + 668265263 | 0;
     $11_1 = $11_1 + $7_1 | 0;
     $11_1 = Math_imul($11_1 >>> 13 ^ $11_1, 1274126177);
     $11_1 = (($11_1 >>> 16 ^ $11_1) & 255) << 2;
     $32_1 = HEAPF32[$11_1 + 1091328 >> 2];
     $33_1 = HEAPF32[$11_1 + 1090304 >> 2];
     $7_1 = $7_1 + $15_1 | 0;
     $7_1 = Math_imul($7_1 >>> 13 ^ $7_1, 1274126177);
     $7_1 = (($7_1 >>> 16 ^ $7_1) & 255) << 2;
     $23_1 = HEAPF32[$7_1 + 1091328 >> 2];
     $24_1 = HEAPF32[$7_1 + 1090304 >> 2];
     $26_1 = HEAPF32[$8_1 + 272 >> 2];
     $34_1 = HEAPF32[$8_1 + 276 >> 2];
     $5 = Math_fround(Math_fround($3 * Math_fround(.02500000037252903)) + $2_1);
     $6_1 = Math_fround(Math_fround(Math_fround($4 * Math_fround(.04050000011920929)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.1799999475479126)));
     $19_1 = $6_1;
     $9_1 = Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(Math_fround($4 * Math_fround(-.029499998316168785)) + Math_fround(7.300000190734863)));
     $12_1 = Math_fround(Math_fround(Math_fround($9_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716)));
     $6_1 = Math_fround(Math_fround(Math_fround($9_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 256 | 0, Math_fround($4 * Math_fround(.02500000037252903)), $19_1, $12_1, Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($12_1 * Math_fround(1.6200000047683716))), $5, $9_1, $6_1, Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($12_1 * Math_fround(-1.1799999475479126))));
     $5 = Math_fround($2_1 + Math_fround($0 * Math_fround(.008999999612569809)));
     $0 = $5;
     $6_1 = Math_fround(Math_fround(Math_fround($1_1 * Math_fround(.010619998909533024)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716)));
     $12_1 = $6_1;
     $5 = Math_fround(Math_fround(Math_fround($5 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($1_1 * Math_fround(.014579999260604382)));
     $9_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716)));
     $6_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 240 | 0, $0, $12_1, $9_1, Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($9_1 * Math_fround(1.6200000047683716))), Math_fround($1_1 * Math_fround(.008999999612569809)), $5, $6_1, Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($9_1 * Math_fround(-1.1799999475479126))));
     $0 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 260 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 256 >> 2]) + Math_fround(HEAPF32[$8_1 + 264 >> 2] * Math_fround(.25))) + Math_fround(HEAPF32[$8_1 + 268 >> 2] * Math_fround(.125))) * Math_fround(1.4666666984558105)) + Math_fround(-24.0));
     $2_1 = Math_fround(Math_max($40(Math_fround(Math_fround($3 * Math_fround(.03400000184774399)) + Math_fround($2_1 * Math_fround(3.0)))), Math_fround(0.0)));
     $1_1 = Math_fround(Math_fround(Math_fround(Math_fround($2_1 * Math_fround($2_1 * $2_1)) * Math_fround(-10.5)) + Math_fround(-5.0)) + Math_fround(Math_abs(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($14_1 * Math_fround(.5)) + $17_1) + Math_fround($21_1 * Math_fround(.25))) * Math_fround(3.5714287757873535)) + $4) - $20_1))));
     $2_1 = Math_fround(Math_abs(Math_fround($34_1 * Math_fround(1.25))));
     $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
     $4 = Math_fround(Math_fround($2_1 * $2_1) * Math_fround(.5));
     $2_1 = Math_fround(Math_abs(Math_fround($26_1 * Math_fround(1.25))));
     $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
     $2_1 = Math_fround(Math_fround(Math_fround($4 + Math_fround($2_1 * $2_1)) * Math_fround(1.4814815521240234)) + Math_fround(-1.0));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $1_1 = Math_fround($1_1 + Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(-7.0)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))));
     $2_1 = Math_fround($22_1 - $16_1);
     $9_1 = Math_fround(Math_fround(Math_fround($2_1 * $2_1) * $2_1) * Math_fround(Math_fround(Math_fround(Math_fround($2_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $2_1) + Math_fround(10.0)));
     $4 = Math_fround($2_1 + Math_fround(-1.0));
     $3 = Math_fround($25_1 - $18_1);
     $5 = Math_fround(Math_fround($23_1 * $4) + Math_fround($24_1 * $3));
     $6_1 = Math_fround($3 + Math_fround(-1.0));
     $12_1 = Math_fround(Math_fround($2_1 * $28_1) + Math_fround($29_1 * $6_1));
     $2_1 = Math_fround(Math_fround($2_1 * $30_1) + Math_fround($3 * $31_1));
     $3 = Math_fround(Math_fround(Math_fround($3 * $3) * $3) * Math_fround(Math_fround(Math_fround(Math_fround($3 * Math_fround(6.0)) + Math_fround(-15.0)) * $3) + Math_fround(10.0)));
     $2_1 = Math_fround(Math_fround(Math_fround($12_1 - $2_1) * $3) + $2_1);
     $2_1 = Math_fround($1_1 / Math_fround(Math_fround(Math_fround(Math_fround($9_1 * Math_fround(Math_fround($5 - $2_1) + Math_fround(Math_fround(Math_fround(Math_fround($4 * $32_1) + Math_fround($6_1 * $33_1)) - $5) * $3))) + $2_1) * Math_fround(18.599998474121094)) + Math_fround(30.0)));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $3 = Math_fround(Math_fround($2_1 * Math_fround(3.3333332538604736)) + Math_fround(-2.3333332538604736));
     $3 = $3 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($3, Math_fround(1.0)));
     $4 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 244 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 240 >> 2]) + Math_fround(HEAPF32[$8_1 + 248 >> 2] * Math_fround(.25))) * Math_fround(1.4880951642990112)) + Math_fround(-.5));
     $4 = $4 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($4, Math_fround(1.0)));
     $5 = Math_fround($3 * $4);
     $0 = Math_fround($0 + Math_fround(Math_fround(Math_fround($5 * $5) * Math_fround(Math_fround($4 * Math_fround(-12.0)) + Math_fround(18.0))) * Math_fround(Math_fround(3.0) - Math_fround($3 + $3))));
     $3 = Math_fround(Math_fround($2_1 * Math_fround(8.333333015441895)) + Math_fround(-3.1666665077209473));
     $3 = $3 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($3, Math_fround(1.0)));
     $1_1 = Math_fround(Math_fround(Math_fround($3 * $3) * Math_fround(.2199999988079071)) * Math_fround(Math_fround(3.0) - Math_fround($3 + $3)));
     $3 = Math_fround($2_1 * Math_fround(8.333333969116211));
     $3 = $3 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($3, Math_fround(1.0)));
     $1_1 = Math_fround($1_1 + Math_fround(Math_fround(Math_fround($3 * $3) * Math_fround(.10000000149011612)) * Math_fround(Math_fround(3.0) - Math_fround($3 + $3))));
     $3 = Math_fround(Math_fround($2_1 * Math_fround(7.142858028411865)) + Math_fround(-4.428572177886963));
     $3 = $3 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($3, Math_fround(1.0)));
     $2_1 = Math_fround(Math_fround($2_1 * Math_fround(6.25)) + Math_fround(-.625));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $6_1 = Math_fround($0 + Math_fround(Math_fround($1_1 + Math_fround(Math_fround(Math_fround(Math_fround($3 * $3) * Math_fround(Math_fround(3.0) - Math_fround($3 + $3))) + Math_fround(Math_fround($2_1 * $2_1) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1)))) * Math_fround(.3400000035762787))) * Math_fround(30.0)));
     break block10;
    case 3:
     $9_1 = Math_fround($0 * Math_fround(.019999999552965164));
     $3 = Math_fround($2_1 + $9_1);
     $12_1 = $3;
     $4 = Math_fround(Math_fround(Math_fround($1_1 * Math_fround(.023599999025464058)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.6200000047683716)));
     $14_1 = $4;
     $3 = Math_fround(Math_fround(Math_fround($3 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($1_1 * Math_fround(.03240000084042549)));
     $5 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.1799999475479126)));
     $4 = Math_fround(Math_fround(Math_fround($4 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($3 * Math_fround(1.6200000047683716)));
     $6_1 = Math_fround($1_1 * Math_fround(.019999999552965164));
     $12($8_1 + 384 | 0, $12_1, $14_1, $5, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716))), $6_1, $3, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($5 * Math_fround(-1.1799999475479126))));
     $3 = Math_fround(Math_fround($6_1 + Math_fround(31.0)) + $2_1);
     $4 = Math_fround(Math_fround(Math_fround($0 * Math_fround(.03240000084042549)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.1799999475479126)));
     $12_1 = $4;
     $5 = Math_fround(Math_fround($3 * Math_fround(1.6200000047683716)) + Math_fround(Math_fround(7.300000190734863) - Math_fround($0 * Math_fround(.023599999025464058))));
     $6_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
     $4 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($4 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 368 | 0, $9_1, $12_1, $6_1, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716))), $3, $5, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126))));
     $3 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 388 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 384 >> 2]) + Math_fround(HEAPF32[$8_1 + 392 >> 2] * Math_fround(.25))) * Math_fround(10.714285850524902)) + $0);
     $4 = Math_fround(Math_fround($3 * Math_fround(.008200000040233135)) + $2_1);
     $9_1 = $4;
     $2_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 372 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 368 >> 2]) + Math_fround(HEAPF32[$8_1 + 376 >> 2] * Math_fround(.25))) * Math_fround(10.714285850524902)) + $1_1);
     $5 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(.00967599917203188)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
     $12_1 = $5;
     $4 = Math_fround(Math_fround(Math_fround($4 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($2_1 * Math_fround(.01328400056809187)));
     $6_1 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716)));
     $5 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($5 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 352 | 0, $9_1, $12_1, $6_1, Math_fround(Math_fround(Math_fround($5 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716))), Math_fround($2_1 * Math_fround(.008200000040233135)), $4, $5, Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126))));
     $9_1 = Math_fround($3 * Math_fround(.029999999329447746));
     $4 = Math_fround(Math_fround(Math_fround($3 * Math_fround(.04859999939799309)) + Math_fround(3.0999999046325684)) + Math_fround($2_1 * Math_fround(.03539999946951866)));
     $6_1 = $4;
     $3 = Math_fround(Math_fround(Math_fround(7.300000190734863) - Math_fround($3 * Math_fround(.03539999946951866))) + Math_fround($2_1 * Math_fround(.04859999939799309)));
     $5 = Math_fround(Math_fround(Math_fround($3 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
     $4 = Math_fround(Math_fround(Math_fround($3 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($4 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 336 | 0, $9_1, $6_1, $5, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716))), Math_fround($2_1 * Math_fround(.029999999329447746)), $3, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($5 * Math_fround(-1.1799999475479126))));
     $2_1 = Math_fround($1_1 + Math_fround(34.0));
     $1_1 = Math_fround($2_1 * $2_1);
     $2_1 = Math_fround($0 + Math_fround(-22.0));
     $2_1 = Math_fround(Math_fround(Math_fround(Math_sqrt(Math_fround($1_1 + Math_fround($2_1 * $2_1)))) * Math_fround(-.02500000037252903)) + Math_fround(1.5));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $3 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(.11999999731779099)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))) + Math_fround(.4699999988079071)) + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 356 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 352 >> 2]) + Math_fround(HEAPF32[$8_1 + 360 >> 2] * Math_fround(.25))) + Math_fround(HEAPF32[$8_1 + 364 >> 2] * Math_fround(.125))) * Math_fround(.41333335638046265)));
     $2_1 = Math_fround(Math_fround($3 * Math_fround(25.000024795532227)) + Math_fround(-16.500017166137695));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $0 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 340 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 336 >> 2]) + Math_fround(HEAPF32[$8_1 + 344 >> 2] * Math_fround(.25))) + Math_fround(HEAPF32[$8_1 + 348 >> 2] * Math_fround(.125))) * Math_fround(1.2000000476837158)) + Math_fround(-7.0)) + Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(10.0)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))));
     $2_1 = Math_fround(Math_fround($3 * Math_fround(19.999996185302734)) + Math_fround(-9.999998092651367));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $0 = Math_fround($0 + Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(17.0)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))));
     $2_1 = Math_fround(Math_fround($3 * Math_fround(4.0)) + Math_fround(-1.0399999618530273));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $6_1 = Math_fround($0 + Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(7.0)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))));
     break block10;
    case 4:
     $9_1 = Math_fround($0 * Math_fround(.026000000536441803));
     $3 = Math_fround($2_1 + $9_1);
     $12_1 = $3;
     $4 = Math_fround(Math_fround(Math_fround($1_1 * Math_fround(.03067999891936779)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.6200000047683716)));
     $14_1 = $4;
     $3 = Math_fround(Math_fround(Math_fround($3 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($1_1 * Math_fround(.04212000221014023)));
     $5 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.1799999475479126)));
     $4 = Math_fround(Math_fround(Math_fround($4 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($3 * Math_fround(1.6200000047683716)));
     $6_1 = Math_fround($1_1 * Math_fround(.026000000536441803));
     $12($8_1 + 448 | 0, $12_1, $14_1, $5, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716))), $6_1, $3, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($5 * Math_fround(-1.1799999475479126))));
     $3 = Math_fround(Math_fround($6_1 + Math_fround(31.0)) + $2_1);
     $4 = Math_fround(Math_fround(Math_fround($0 * Math_fround(.04212000221014023)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.1799999475479126)));
     $12_1 = $4;
     $5 = Math_fround(Math_fround($3 * Math_fround(1.6200000047683716)) + Math_fround(Math_fround(7.300000190734863) - Math_fround($0 * Math_fround(.03067999891936779))));
     $6_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
     $4 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($4 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 432 | 0, $9_1, $12_1, $6_1, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716))), $3, $5, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126))));
     $3 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 452 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 448 >> 2]) + Math_fround(HEAPF32[$8_1 + 456 >> 2] * Math_fround(.25))) * Math_fround(7.857142925262451)) + $0);
     $5 = Math_fround(Math_fround($3 * Math_fround(.017000000923871994)) + $2_1);
     $0 = $5;
     $4 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 436 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 432 >> 2]) + Math_fround(HEAPF32[$8_1 + 440 >> 2] * Math_fround(.25))) * Math_fround(7.857142925262451)) + $1_1);
     $6_1 = Math_fround(Math_fround(Math_fround($4 * Math_fround(.02006000094115734)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716)));
     $1_1 = $6_1;
     $5 = Math_fround(Math_fround(Math_fround($5 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($4 * Math_fround(.027540002018213272)));
     $9_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716)));
     $6_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 416 | 0, $0, $1_1, $9_1, Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($9_1 * Math_fround(1.6200000047683716))), Math_fround($4 * Math_fround(.017000000923871994)), $5, $6_1, Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($9_1 * Math_fround(-1.1799999475479126))));
     $0 = Math_fround(Math_fround($3 * Math_fround(.05999999865889549)) + $2_1);
     $12_1 = Math_fround(Math_floor($0));
     block16 : {
      if (Math_fround(Math_abs($12_1)) < Math_fround(2147483648.0)) {
       $11_1 = ~~$12_1;
       break block16;
      }
      $11_1 = -2147483648;
     }
     $7_1 = Math_imul($11_1, 374761393);
     $15_1 = $7_1 + 374761393 | 0;
     $16_1 = Math_fround($4 * Math_fround(.019999999552965164));
     $1_1 = Math_fround(Math_floor($16_1));
     block18 : {
      if (Math_fround(Math_abs($1_1)) < Math_fround(2147483648.0)) {
       $11_1 = ~~$1_1;
       break block18;
      }
      $11_1 = -2147483648;
     }
     $2_1 = Math_fround(Math_fround($4 * Math_fround(.02199999988079071)) + $2_1);
     $5 = Math_fround(Math_fround(Math_fround($3 * Math_fround(.03564000129699707)) + Math_fround(3.0999999046325684)) + Math_fround($2_1 * Math_fround(1.1799999475479126)));
     $14_1 = $5;
     $6_1 = Math_fround(Math_fround($2_1 * Math_fround(1.6200000047683716)) + Math_fround(Math_fround($3 * Math_fround(-.02595999836921692)) + Math_fround(7.300000190734863)));
     $9_1 = Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716)));
     $5 = Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($5 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 400 | 0, Math_fround($3 * Math_fround(.02199999988079071)), $14_1, $9_1, Math_fround(Math_fround(Math_fround($5 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($9_1 * Math_fround(1.6200000047683716))), $2_1, $6_1, $5, Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($9_1 * Math_fround(-1.1799999475479126))));
     $9_1 = Math_fround(Math_fround(Math_fround(Math_fround($3 * Math_fround(.3499999940395355)) + Math_fround(10.0)) + Math_fround($4 * Math_fround(.8999999761581421))) + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 420 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 416 >> 2]) + Math_fround(HEAPF32[$8_1 + 424 >> 2] * Math_fround(.25))) + Math_fround(HEAPF32[$8_1 + 428 >> 2] * Math_fround(.125))) * Math_fround(10.0)));
     $2_1 = Math_fround($16_1 - $1_1);
     $1_1 = Math_fround(Math_fround(Math_fround($2_1 * $2_1) * $2_1) * Math_fround(Math_fround(Math_fround(Math_fround($2_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $2_1) + Math_fround(10.0)));
     $4 = Math_fround($2_1 + Math_fround(-1.0));
     $11_1 = Math_imul($11_1, 668265263);
     $10_1 = $11_1 + 668265263 | 0;
     $13 = $15_1 + $10_1 | 0;
     $13 = Math_imul($13 >>> 13 ^ $13, 1274126177);
     $13 = (($13 >>> 16 ^ $13) & 255) << 2;
     $3 = Math_fround($0 - $12_1);
     $5 = Math_fround($3 + Math_fround(-1.0));
     $0 = Math_fround(Math_fround($4 * HEAPF32[$13 + 1091328 >> 2]) + Math_fround($5 * HEAPF32[$13 + 1090304 >> 2]));
     $10_1 = $7_1 + $10_1 | 0;
     $10_1 = Math_imul($10_1 >>> 13 ^ $10_1, 1274126177);
     $10_1 = (($10_1 >>> 16 ^ $10_1) & 255) << 2;
     $4 = Math_fround(Math_fround($4 * HEAPF32[$10_1 + 1091328 >> 2]) + Math_fround($3 * HEAPF32[$10_1 + 1090304 >> 2]));
     $6_1 = Math_fround(Math_fround(Math_fround($3 * $3) * $3) * Math_fround(Math_fround(Math_fround(Math_fround($3 * Math_fround(6.0)) + Math_fround(-15.0)) * $3) + Math_fround(10.0)));
     $15_1 = $15_1 + $11_1 | 0;
     $15_1 = Math_imul($15_1 >>> 13 ^ $15_1, 1274126177);
     $15_1 = (($15_1 >>> 16 ^ $15_1) & 255) << 2;
     $12_1 = Math_fround($2_1 * HEAPF32[$15_1 + 1091328 >> 2]);
     $7_1 = $7_1 + $11_1 | 0;
     $7_1 = Math_imul($7_1 >>> 13 ^ $7_1, 1274126177);
     $7_1 = (($7_1 >>> 16 ^ $7_1) & 255) << 2;
     $2_1 = Math_fround(Math_fround($2_1 * HEAPF32[$7_1 + 1091328 >> 2]) + Math_fround($3 * HEAPF32[$7_1 + 1090304 >> 2]));
     $2_1 = Math_fround(Math_fround($6_1 * Math_fround(Math_fround($12_1 - $2_1) + Math_fround($5 * HEAPF32[$15_1 + 1090304 >> 2]))) + $2_1);
     $3 = Math_fround($9_1 + Math_fround(Math_fround(Math_abs(Math_fround(Math_fround(Math_fround($1_1 * Math_fround(Math_fround(Math_fround(Math_fround($0 - $4) * $6_1) + $4) - $2_1)) + $2_1) * Math_fround(1.5499999523162842)))) * Math_fround(6.0)));
     $2_1 = Math_fround(Math_fround($3 * Math_fround(-.02631578966975212)) + Math_fround(.8947368264198303));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $0 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 404 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 400 >> 2]) + Math_fround(HEAPF32[$8_1 + 408 >> 2] * Math_fround(.25))) + Math_fround(HEAPF32[$8_1 + 412 >> 2] * Math_fround(.125))) * Math_fround(1.7333333492279053)) + Math_fround(-9.0)) + Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(7.0)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))));
     $2_1 = Math_fround(Math_fround($3 * Math_fround(-.13333334028720856)) + Math_fround(.5333333611488342));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $0 = Math_fround($0 + Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(25.0)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))));
     $2_1 = Math_fround(Math_fround($3 * Math_fround(-.014285714365541935)) + Math_fround(-.1428571492433548));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $6_1 = Math_fround($0 + Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(6.0)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))));
     break block10;
    case 5:
     $5 = $24($0, $1_1, Math_fround(52.0), Math_fround(10.5), Math_fround(.3499999940395355), $2_1);
     $6_1 = $24($0, $1_1, Math_fround(23.0), Math_fround(2.5999999046325684), Math_fround(.800000011920929), Math_fround($2_1 + Math_fround(5.0)));
     $2_1 = Math_fround($2_1 + Math_fround($0 * Math_fround(.010999999940395355)));
     $0 = $2_1;
     $3 = Math_fround(Math_fround(Math_fround($1_1 * Math_fround(.01297999918460846)) + Math_fround(3.0999999046325684)) + Math_fround($2_1 * Math_fround(1.6200000047683716)));
     $9_1 = $3;
     $2_1 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($1_1 * Math_fround(.017820000648498535)));
     $4 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.6200000047683716)));
     $3 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($3 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 464 | 0, $0, $9_1, $4, Math_fround(Math_fround(Math_fround($3 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716))), Math_fround($1_1 * Math_fround(.010999999940395355)), $2_1, $3, Math_fround(Math_fround(Math_fround($3 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($4 * Math_fround(-1.1799999475479126))));
     $6_1 = Math_fround(Math_fround(Math_fround($5 + Math_fround(-4.0)) + Math_fround($6_1 * Math_fround(.800000011920929))) + Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 468 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 464 >> 2]) * Math_fround(2.5)));
     break block10;
    case 6:
     $9_1 = Math_fround($0 * Math_fround(.03999999910593033));
     $3 = Math_fround($2_1 + $9_1);
     $12_1 = $3;
     $4 = Math_fround(Math_fround(Math_fround($1_1 * Math_fround(.047199998050928116)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.6200000047683716)));
     $14_1 = $4;
     $3 = Math_fround(Math_fround(Math_fround($3 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($1_1 * Math_fround(.06480000168085098)));
     $5 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.1799999475479126)));
     $4 = Math_fround(Math_fround(Math_fround($4 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($3 * Math_fround(1.6200000047683716)));
     $6_1 = Math_fround($1_1 * Math_fround(.03999999910593033));
     $12($8_1 + 528 | 0, $12_1, $14_1, $5, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716))), $6_1, $3, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($5 * Math_fround(-1.1799999475479126))));
     $3 = Math_fround(Math_fround($6_1 + Math_fround(31.0)) + $2_1);
     $4 = Math_fround(Math_fround(Math_fround($0 * Math_fround(.06480000168085098)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.1799999475479126)));
     $12_1 = $4;
     $5 = Math_fround(Math_fround($3 * Math_fround(1.6200000047683716)) + Math_fround(Math_fround(7.300000190734863) - Math_fround($0 * Math_fround(.047199998050928116))));
     $6_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
     $4 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($4 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 512 | 0, $9_1, $12_1, $6_1, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716))), $3, $5, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126))));
     $5 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 532 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 528 >> 2]) + Math_fround(HEAPF32[$8_1 + 536 >> 2] * Math_fround(.25))) * Math_fround(3.5714287757873535)) + $0);
     $21_1 = Math_fround($5 * Math_fround(.09000000357627869));
     $16_1 = Math_fround(Math_floor($21_1));
     block20 : {
      if (Math_fround(Math_abs($16_1)) < Math_fround(2147483648.0)) {
       $11_1 = ~~$16_1;
       break block20;
      }
      $11_1 = -2147483648;
     }
     $7_1 = Math_imul($11_1, 374761393);
     $15_1 = $7_1 + 374761393 | 0;
     $3 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 516 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 512 >> 2]) + Math_fround(HEAPF32[$8_1 + 520 >> 2] * Math_fround(.25))) * Math_fround(3.5714287757873535)) + $1_1);
     $20_1 = Math_fround($3 * Math_fround(.05000000074505806));
     $18_1 = Math_fround(Math_floor($20_1));
     block22 : {
      if (Math_fround(Math_abs($18_1)) < Math_fround(2147483648.0)) {
       $11_1 = ~~$18_1;
       break block22;
      }
      $11_1 = -2147483648;
     }
     $11_1 = Math_imul($11_1, 668265263);
     $10_1 = $11_1 + 668265263 | 0;
     $13 = $15_1 + $10_1 | 0;
     $13 = Math_imul($13 >>> 13 ^ $13, 1274126177);
     $13 = (($13 >>> 16 ^ $13) & 255) << 2;
     $22_1 = HEAPF32[$13 + 1091328 >> 2];
     $25_1 = HEAPF32[$13 + 1090304 >> 2];
     $10_1 = $7_1 + $10_1 | 0;
     $10_1 = Math_imul($10_1 >>> 13 ^ $10_1, 1274126177);
     $10_1 = (($10_1 >>> 16 ^ $10_1) & 255) << 2;
     $28_1 = HEAPF32[$10_1 + 1091328 >> 2];
     $29_1 = HEAPF32[$10_1 + 1090304 >> 2];
     $15_1 = $15_1 + $11_1 | 0;
     $15_1 = Math_imul($15_1 >>> 13 ^ $15_1, 1274126177);
     $15_1 = (($15_1 >>> 16 ^ $15_1) & 255) << 2;
     $30_1 = HEAPF32[$15_1 + 1091328 >> 2];
     $31_1 = HEAPF32[$15_1 + 1090304 >> 2];
     $7_1 = $7_1 + $11_1 | 0;
     $7_1 = Math_imul($7_1 >>> 13 ^ $7_1, 1274126177);
     $7_1 = (($7_1 >>> 16 ^ $7_1) & 255) << 2;
     $32_1 = HEAPF32[$7_1 + 1091328 >> 2];
     $33_1 = HEAPF32[$7_1 + 1090304 >> 2];
     $4 = Math_fround(Math_fround($5 * Math_fround(.017000000923871994)) + $2_1);
     $6_1 = Math_fround(Math_fround(Math_fround($4 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($3 * Math_fround(.027540002018213272)));
     $9_1 = Math_fround(Math_fround(Math_fround($3 * Math_fround(.02006000094115734)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
     $12_1 = Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($9_1 * Math_fround(1.6200000047683716)));
     $14_1 = Math_fround($12_1 * Math_fround(-1.1799999475479126));
     $0 = Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($9_1 * Math_fround(-1.1799999475479126)));
     $23_1 = Math_fround(Math_fround(Math_fround($0 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + $14_1);
     $24_1 = Math_fround(Math_fround(Math_fround($0 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($12_1 * Math_fround(1.6200000047683716)));
     $17_1 = Math_fround(Math_floor($2_1));
     block24 : {
      if (Math_fround(Math_abs($17_1)) < Math_fround(2147483648.0)) {
       $11_1 = ~~$17_1;
       break block24;
      }
      $11_1 = -2147483648;
     }
     $15_1 = Math_imul($11_1, 668265263);
     $11_1 = $15_1 + 668265263 | 0;
     $26_1 = Math_fround($1_1 * Math_fround(.029999999329447746));
     $14_1 = Math_fround(Math_floor($26_1));
     block26 : {
      if (Math_fround(Math_abs($14_1)) < Math_fround(2147483648.0)) {
       $7_1 = ~~$14_1;
       break block26;
      }
      $7_1 = -2147483648;
     }
     $7_1 = Math_imul($7_1, 374761393);
     $10_1 = $7_1 + 757650938 | 0;
     $10_1 = Math_imul($10_1 >>> 13 ^ $10_1, 1274126177);
     $34_1 = HEAPF32[((($10_1 >>> 16 ^ $10_1) & 255) << 2) + 1090304 >> 2];
     $10_1 = $7_1 + 382889545 | 0;
     $10_1 = Math_imul($10_1 >>> 13 ^ $10_1, 1274126177);
     $19_1 = HEAPF32[((($10_1 >>> 16 ^ $10_1) & 255) << 2) + 1090304 >> 2];
     $12($8_1 + 496 | 0, $4, $9_1, $12_1, $24_1, Math_fround($3 * Math_fround(.017000000923871994)), $6_1, $0, $23_1);
     $23_1 = HEAPF32[$8_1 + 504 >> 2];
     $24_1 = HEAPF32[$8_1 + 496 >> 2];
     $39_1 = HEAPF32[$8_1 + 500 >> 2];
     $4 = Math_fround(Math_fround(Math_fround($5 * Math_fround(.06480000168085098)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(.047199998050928116)));
     $0 = $4;
     $6_1 = Math_fround(Math_fround(Math_fround(7.300000190734863) - Math_fround($5 * Math_fround(.047199998050928116))) + Math_fround($3 * Math_fround(.06480000168085098)));
     $9_1 = Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
     $4 = Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($4 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 480 | 0, Math_fround($5 * Math_fround(.03999999910593033)), $0, $9_1, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($9_1 * Math_fround(1.6200000047683716))), Math_fround($3 * Math_fround(.03999999910593033)), $6_1, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($9_1 * Math_fround(-1.1799999475479126))));
     $4 = Math_fround($2_1 - $17_1);
     $40_1 = Math_fround(Math_fround(Math_fround($4 * $4) * $4) * Math_fround(Math_fround(Math_fround(Math_fround($4 * Math_fround(6.0)) + Math_fround(-15.0)) * $4) + Math_fround(10.0)));
     $10_1 = $7_1 + $11_1 | 0;
     $10_1 = Math_imul($10_1 >>> 13 ^ $10_1, 1274126177);
     $10_1 = (($10_1 >>> 16 ^ $10_1) & 255) << 2;
     $6_1 = Math_fround($4 + Math_fround(-1.0));
     $3 = Math_fround($26_1 - $14_1);
     $0 = Math_fround(Math_fround(HEAPF32[$10_1 + 1091328 >> 2] * $6_1) + Math_fround(HEAPF32[$10_1 + 1090304 >> 2] * $3));
     $10_1 = $7_1 + 374761393 | 0;
     $13 = $10_1 + $15_1 | 0;
     $13 = Math_imul($13 >>> 13 ^ $13, 1274126177);
     $13 = (($13 >>> 16 ^ $13) & 255) << 2;
     $9_1 = Math_fround($3 + Math_fround(-1.0));
     $7_1 = $7_1 + $15_1 | 0;
     $7_1 = Math_imul($7_1 >>> 13 ^ $7_1, 1274126177);
     $7_1 = (($7_1 >>> 16 ^ $7_1) & 255) << 2;
     $17_1 = Math_fround(Math_fround(HEAPF32[$7_1 + 1091328 >> 2] * $4) + Math_fround(HEAPF32[$7_1 + 1090304 >> 2] * $3));
     $12_1 = Math_fround(Math_fround(Math_fround($3 * $3) * $3) * Math_fround(Math_fround(Math_fround(Math_fround($3 * Math_fround(6.0)) + Math_fround(-15.0)) * $3) + Math_fround(10.0)));
     $4 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$13 + 1090304 >> 2] * $9_1) - $17_1) + Math_fround(HEAPF32[$13 + 1091328 >> 2] * $4)) * $12_1) + $17_1);
     $7_1 = $10_1 + $11_1 | 0;
     $7_1 = Math_imul($7_1 >>> 13 ^ $7_1, 1274126177);
     $7_1 = (($7_1 >>> 16 ^ $7_1) & 255) << 2;
     $0 = Math_fround(Math_fround(Math_fround($40_1 * Math_fround(Math_fround($0 - $4) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$7_1 + 1090304 >> 2] * $9_1) - $0) + Math_fround(HEAPF32[$7_1 + 1091328 >> 2] * $6_1)) * $12_1))) + $4) * Math_fround(4.649999618530273));
     $4 = Math_fround($0 + Math_fround(8.0));
     $1_1 = Math_fround(Math_fround($40(Math_fround(Math_fround($2_1 * Math_fround(1.7000000476837158)) + Math_fround($1_1 * Math_fround(.08299999684095383)))) * Math_fround(8.0)) + Math_fround($40(Math_fround($2_1 + Math_fround($1_1 * Math_fround(.03400000184774399)))) * Math_fround(27.0)));
     $6_1 = Math_fround(Math_abs(Math_fround($5 - $1_1)));
     $2_1 = Math_fround(Math_fround($4 - $6_1) / $4);
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $14_1 = Math_fround(Math_fround($2_1 * $2_1) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1)));
     $2_1 = Math_fround($20_1 - $18_1);
     $20_1 = Math_fround(Math_fround(Math_fround($2_1 * $2_1) * $2_1) * Math_fround(Math_fround(Math_fround(Math_fround($2_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $2_1) + Math_fround(10.0)));
     $4 = Math_fround($21_1 - $16_1);
     $16_1 = Math_fround($4 + Math_fround(-1.0));
     $18_1 = Math_fround(Math_fround($2_1 * $32_1) + Math_fround($4 * $33_1));
     $17_1 = Math_fround(Math_fround(Math_fround($4 * $4) * $4) * Math_fround(Math_fround(Math_fround(Math_fround($4 * Math_fround(6.0)) + Math_fround(-15.0)) * $4) + Math_fround(10.0)));
     $18_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($31_1 * $16_1) - $18_1) + Math_fround($30_1 * $2_1)) * $17_1) + $18_1);
     $2_1 = Math_fround($2_1 + Math_fround(-1.0));
     $4 = Math_fround(Math_fround($28_1 * $2_1) + Math_fround($29_1 * $4));
     $4 = Math_fround($14_1 * Math_fround(Math_fround(Math_fround(Math_fround($20_1 * Math_fround(Math_fround($18_1 - $4) + Math_fround(Math_fround(Math_fround($4 - Math_fround($25_1 * $16_1)) - Math_fround($22_1 * $2_1)) * $17_1))) - $18_1) * Math_fround(1.5499999523162842)) + Math_fround(-.6000000238418579)));
     $2_1 = Math_fround(Math_fround(Math_fround($6_1 + Math_fround(-13.5)) - $0) * Math_fround(-.1428571492433548));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $4 = Math_fround(Math_fround($4 + Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(-4.599999904632568)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1)))) + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 484 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 480 >> 2]) + Math_fround(HEAPF32[$8_1 + 488 >> 2] * Math_fround(.25))) + Math_fround(HEAPF32[$8_1 + 492 >> 2] * Math_fround(.125))) * Math_fround(.8666666746139526)));
     $7_1 = $1_1 < $5 ? 1792549442 : -1834152591;
     $7_1 = Math_imul($7_1 >>> 13 ^ $7_1, 1274126177);
     $2_1 = Math_fround($0 + Math_fround(Math_fround(($7_1 >>> 16 ^ $7_1) >>> 0) * Math_fround(3.259629011154175e-09)));
     $3 = Math_fround($19_1 * $3);
     $3 = Math_fround(Math_fround($2_1 + Math_fround(18.0)) + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($34_1 * $9_1) - $3) * $12_1) + $3) * Math_fround(7.75)));
     $2_1 = Math_fround(Math_fround($6_1 - $3) / Math_fround(Math_fround($2_1 + Math_fround(31.0)) - $3));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $0 = Math_fround($4 + Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(2.4000000953674316)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))));
     $2_1 = Math_fround(Math_fround($6_1 * Math_fround(.014285714365541935)) + Math_fround(-.48571428656578064));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $1_1 = Math_fround($6(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))), Math_fround(1.2999999523162842)) * Math_fround(15.0));
     $2_1 = Math_fround(Math_abs(Math_fround($39_1 * Math_fround(1.25))));
     $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
     $4 = Math_fround(Math_fround($2_1 * $2_1) * Math_fround(.5));
     $2_1 = Math_fround(Math_abs(Math_fround($24_1 * Math_fround(1.25))));
     $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
     $4 = Math_fround($4 + Math_fround($2_1 * $2_1));
     $2_1 = Math_fround(Math_abs(Math_fround($23_1 * Math_fround(1.25))));
     $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
     $6_1 = Math_fround($0 + Math_fround($1_1 * Math_fround(Math_fround(Math_fround($4 + Math_fround(Math_fround($2_1 * $2_1) * Math_fround(.25))) * Math_fround(.4000000059604645)) + Math_fround(.6000000238418579))));
     break block10;
    case 7:
     $4 = Math_fround($1_1 + Math_fround(14.0));
     $3 = Math_fround($0 + Math_fround(-4.0));
     $9_1 = Math_fround(Math_fround(Math_sqrt(Math_fround(Math_fround($4 * $4) + Math_fround($3 * $3)))) + Math_fround(9.999999747378752e-05));
     $5 = Math_fround($3 / $9_1);
     $16_1 = Math_fround($5 * Math_fround(6.0));
     $12_1 = Math_fround(Math_floor($16_1));
     block28 : {
      if (Math_fround(Math_abs($12_1)) < Math_fround(2147483648.0)) {
       $11_1 = ~~$12_1;
       break block28;
      }
      $11_1 = -2147483648;
     }
     $7_1 = Math_imul($11_1, 374761393);
     $6_1 = Math_fround($4 / $9_1);
     $4 = Math_fround($2_1 + Math_fround($6_1 * Math_fround(6.0)));
     $3 = Math_fround(Math_floor($4));
     block30 : {
      if (Math_fround(Math_abs($3)) < Math_fround(2147483648.0)) {
       $15_1 = ~~$3;
       break block30;
      }
      $15_1 = -2147483648;
     }
     $3 = Math_fround($4 - $3);
     $14_1 = Math_fround(Math_fround(Math_fround($3 * $3) * $3) * Math_fround(Math_fround(Math_fround(Math_fround($3 * Math_fround(6.0)) + Math_fround(-15.0)) * $3) + Math_fround(10.0)));
     $15_1 = Math_imul($15_1, 668265263);
     $11_1 = $15_1 + 668265263 | 0;
     $10_1 = $7_1 + $11_1 | 0;
     $10_1 = Math_imul($10_1 >>> 13 ^ $10_1, 1274126177);
     $10_1 = (($10_1 >>> 16 ^ $10_1) & 255) << 2;
     $18_1 = Math_fround($3 + Math_fround(-1.0));
     $4 = Math_fround($16_1 - $12_1);
     $12_1 = Math_fround(Math_fround(HEAPF32[$10_1 + 1091328 >> 2] * $18_1) + Math_fround(HEAPF32[$10_1 + 1090304 >> 2] * $4));
     $10_1 = $7_1 + 374761393 | 0;
     $13 = $10_1 + $15_1 | 0;
     $13 = Math_imul($13 >>> 13 ^ $13, 1274126177);
     $13 = (($13 >>> 16 ^ $13) & 255) << 2;
     $16_1 = Math_fround($4 + Math_fround(-1.0));
     $7_1 = $7_1 + $15_1 | 0;
     $7_1 = Math_imul($7_1 >>> 13 ^ $7_1, 1274126177);
     $7_1 = (($7_1 >>> 16 ^ $7_1) & 255) << 2;
     $17_1 = Math_fround(Math_fround(HEAPF32[$7_1 + 1091328 >> 2] * $3) + Math_fround(HEAPF32[$7_1 + 1090304 >> 2] * $4));
     $19_1 = Math_fround(Math_fround(Math_fround(HEAPF32[$13 + 1090304 >> 2] * $16_1) - $17_1) + Math_fround(HEAPF32[$13 + 1091328 >> 2] * $3));
     $3 = Math_fround(Math_fround(Math_fround($4 * $4) * $4) * Math_fround(Math_fround(Math_fround(Math_fround($4 * Math_fround(6.0)) + Math_fround(-15.0)) * $4) + Math_fround(10.0)));
     $4 = Math_fround(Math_fround($19_1 * $3) + $17_1);
     $7_1 = $10_1 + $11_1 | 0;
     $7_1 = Math_imul($7_1 >>> 13 ^ $7_1, 1274126177);
     $7_1 = (($7_1 >>> 16 ^ $7_1) & 255) << 2;
     $18_1 = Math_fround(Math_fround(Math_fround($14_1 * Math_fround(Math_fround($12_1 - $4) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$7_1 + 1090304 >> 2] * $16_1) - $12_1) + Math_fround(HEAPF32[$7_1 + 1091328 >> 2] * $18_1)) * $3))) + $4) * Math_fround(.07750000059604645));
     $16_1 = Math_fround($6_1 + $6_1);
     $3 = Math_fround(Math_floor($16_1));
     block32 : {
      if (Math_fround(Math_abs($3)) < Math_fround(2147483648.0)) {
       $11_1 = ~~$3;
       break block32;
      }
      $11_1 = -2147483648;
     }
     $7_1 = Math_imul($11_1, 668265263);
     $12_1 = Math_fround(0.0);
     $3 = Math_fround($16_1 - $3);
     $19_1 = Math_fround(Math_fround(Math_fround($3 * $3) * $3) * Math_fround(Math_fround(Math_fround(Math_fround($3 * Math_fround(6.0)) + Math_fround(-15.0)) * $3) + Math_fround(10.0)));
     $17_1 = Math_fround($2_1 + Math_fround($5 + $5));
     $4 = Math_fround(Math_floor($17_1));
     block34 : {
      if (Math_fround(Math_abs($4)) < Math_fround(2147483648.0)) {
       $11_1 = ~~$4;
       break block34;
      }
      $11_1 = -2147483648;
     }
     $15_1 = Math_imul($11_1, 374761393);
     $11_1 = $7_1 + 668265263 | 0;
     $10_1 = $15_1 + $11_1 | 0;
     $10_1 = Math_imul($10_1 >>> 13 ^ $10_1, 1274126177);
     $10_1 = (($10_1 >>> 16 ^ $10_1) & 255) << 2;
     $16_1 = Math_fround($3 + Math_fround(-1.0));
     $4 = Math_fround($17_1 - $4);
     $17_1 = Math_fround(Math_fround(HEAPF32[$10_1 + 1091328 >> 2] * $16_1) + Math_fround(HEAPF32[$10_1 + 1090304 >> 2] * $4));
     $10_1 = $15_1 + 374761393 | 0;
     $13 = $7_1 + $10_1 | 0;
     $13 = Math_imul($13 >>> 13 ^ $13, 1274126177);
     $13 = (($13 >>> 16 ^ $13) & 255) << 2;
     $14_1 = Math_fround($4 + Math_fround(-1.0));
     $7_1 = $7_1 + $15_1 | 0;
     $7_1 = Math_imul($7_1 >>> 13 ^ $7_1, 1274126177);
     $7_1 = (($7_1 >>> 16 ^ $7_1) & 255) << 2;
     $21_1 = Math_fround(Math_fround(HEAPF32[$7_1 + 1091328 >> 2] * $3) + Math_fround(HEAPF32[$7_1 + 1090304 >> 2] * $4));
     $20_1 = Math_fround(Math_fround(Math_fround(HEAPF32[$13 + 1090304 >> 2] * $14_1) - $21_1) + Math_fround(HEAPF32[$13 + 1091328 >> 2] * $3));
     $3 = Math_fround(Math_fround(Math_fround($4 * $4) * $4) * Math_fround(Math_fround(Math_fround(Math_fround($4 * Math_fround(6.0)) + Math_fround(-15.0)) * $4) + Math_fround(10.0)));
     $4 = Math_fround(Math_fround($20_1 * $3) + $21_1);
     $7_1 = $10_1 + $11_1 | 0;
     $7_1 = Math_imul($7_1 >>> 13 ^ $7_1, 1274126177);
     $7_1 = (($7_1 >>> 16 ^ $7_1) & 255) << 2;
     $3 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($19_1 * Math_fround(Math_fround($17_1 - $4) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$7_1 + 1090304 >> 2] * $14_1) - $17_1) + Math_fround(HEAPF32[$7_1 + 1091328 >> 2] * $16_1)) * $3))) + $4) * Math_fround(.1550000011920929)) + Math_fround(1.0)) + $18_1) * $9_1);
     $9_1 = Math_fround($3 + Math_fround(-15.0));
     $4 = $43(Math_fround(Math_fround(Math_max($9_1, Math_fround(0.0))) * Math_fround(-.03999999910593033)));
     if (!($3 >= Math_fround(15.0))) {
      $12_1 = Math_fround(Math_fround($6(Math_fround($3 * Math_fround(.06666667014360428)), Math_fround(2.4000000953674316)) * Math_fround(13.0)) + Math_fround(-13.0))
     }
     $18_1 = Math_fround($4 * Math_fround(31.0));
     $16_1 = Math_fround($6_1 * Math_fround(1.2999999523162842));
     $6_1 = Math_fround(Math_floor($16_1));
     block37 : {
      if (Math_fround(Math_abs($6_1)) < Math_fround(2147483648.0)) {
       $11_1 = ~~$6_1;
       break block37;
      }
      $11_1 = -2147483648;
     }
     $7_1 = Math_imul($11_1, 668265263);
     $15_1 = $7_1 + 668265263 | 0;
     $17_1 = Math_fround($2_1 + Math_fround($5 * Math_fround(1.2999999523162842)));
     $5 = Math_fround(Math_floor($17_1));
     block39 : {
      if (Math_fround(Math_abs($5)) < Math_fround(2147483648.0)) {
       $11_1 = ~~$5;
       break block39;
      }
      $11_1 = -2147483648;
     }
     $2_1 = Math_fround($2_1 + Math_fround($0 * Math_fround(.029999999329447746)));
     $0 = $2_1;
     $3 = Math_fround(Math_fround(Math_fround($1_1 * Math_fround(.03539999946951866)) + Math_fround(3.0999999046325684)) + Math_fround($2_1 * Math_fround(1.6200000047683716)));
     $14_1 = $3;
     $2_1 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($1_1 * Math_fround(.04859999939799309)));
     $4 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.6200000047683716)));
     $3 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($3 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 544 | 0, $0, $14_1, $4, Math_fround(Math_fround(Math_fround($3 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716))), Math_fround($1_1 * Math_fround(.029999999329447746)), $2_1, $3, Math_fround(Math_fround(Math_fround($3 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($4 * Math_fround(-1.1799999475479126))));
     $0 = Math_fround(Math_fround(Math_fround($18_1 + Math_fround(-7.0)) + $12_1) + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 548 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 544 >> 2]) + Math_fround(HEAPF32[$8_1 + 552 >> 2] * Math_fround(.25))) + Math_fround(HEAPF32[$8_1 + 556 >> 2] * Math_fround(.125))) * Math_fround(1.2000000476837158)));
     $2_1 = Math_fround($16_1 - $6_1);
     $1_1 = Math_fround(Math_fround(Math_fround($2_1 * $2_1) * $2_1) * Math_fround(Math_fround(Math_fround(Math_fround($2_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $2_1) + Math_fround(10.0)));
     $11_1 = Math_imul($11_1, 374761393);
     $10_1 = $15_1 + $11_1 | 0;
     $10_1 = Math_imul($10_1 >>> 13 ^ $10_1, 1274126177);
     $10_1 = (($10_1 >>> 16 ^ $10_1) & 255) << 2;
     $4 = Math_fround($2_1 + Math_fround(-1.0));
     $3 = Math_fround($17_1 - $5);
     $5 = Math_fround(Math_fround(HEAPF32[$10_1 + 1091328 >> 2] * $4) + Math_fround(HEAPF32[$10_1 + 1090304 >> 2] * $3));
     $10_1 = $11_1 + 374761393 | 0;
     $13 = $7_1 + $10_1 | 0;
     $13 = Math_imul($13 >>> 13 ^ $13, 1274126177);
     $13 = (($13 >>> 16 ^ $13) & 255) << 2;
     $6_1 = Math_fround($3 + Math_fround(-1.0));
     $7_1 = $7_1 + $11_1 | 0;
     $7_1 = Math_imul($7_1 >>> 13 ^ $7_1, 1274126177);
     $7_1 = (($7_1 >>> 16 ^ $7_1) & 255) << 2;
     $12_1 = Math_fround(Math_fround(HEAPF32[$7_1 + 1091328 >> 2] * $2_1) + Math_fround(HEAPF32[$7_1 + 1090304 >> 2] * $3));
     $14_1 = Math_fround(Math_fround(Math_fround(HEAPF32[$13 + 1090304 >> 2] * $6_1) - $12_1) + Math_fround(HEAPF32[$13 + 1091328 >> 2] * $2_1));
     $2_1 = Math_fround(Math_fround(Math_fround($3 * $3) * $3) * Math_fround(Math_fround(Math_fround(Math_fround($3 * Math_fround(6.0)) + Math_fround(-15.0)) * $3) + Math_fround(10.0)));
     $3 = Math_fround(Math_fround($14_1 * $2_1) + $12_1);
     $7_1 = $10_1 + $15_1 | 0;
     $7_1 = Math_imul($7_1 >>> 13 ^ $7_1, 1274126177);
     $7_1 = (($7_1 >>> 16 ^ $7_1) & 255) << 2;
     $2_1 = Math_fround(Math_fround(Math_fround(Math_fround($1_1 * Math_fround(Math_fround($5 - $3) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$7_1 + 1090304 >> 2] * $6_1) - $5) + Math_fround(HEAPF32[$7_1 + 1091328 >> 2] * $4)) * $2_1))) + $3) * Math_fround(2.2142856121063232)) + Math_fround(-.1428571492433548));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $3 = Math_fround(Math_fround(8.0) - Math_fround(Math_fround(Math_abs($9_1)) * Math_fround(.5)));
     $3 = $3 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($3, Math_fround(1.0)));
     $4 = Math_fround($2_1 * $3);
     $6_1 = Math_fround($0 + Math_fround(Math_fround(Math_fround($4 * $4) * Math_fround(Math_fround($3 * Math_fround(9.600000381469727)) + Math_fround(-14.40000057220459))) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))));
     break block10;
    case 8:
     $3 = Math_fround($2_1 + Math_fround($0 * Math_fround(.010999999940395355)));
     $6_1 = $3;
     $4 = Math_fround(Math_fround(Math_fround($1_1 * Math_fround(.01297999918460846)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.6200000047683716)));
     $9_1 = $4;
     $3 = Math_fround(Math_fround(Math_fround($3 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($1_1 * Math_fround(.017820000648498535)));
     $5 = Math_fround(Math_fround(Math_fround($3 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
     $4 = Math_fround(Math_fround(Math_fround($3 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($4 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 576 | 0, $6_1, $9_1, $5, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716))), Math_fround($1_1 * Math_fround(.010999999940395355)), $3, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($5 * Math_fround(-1.1799999475479126))));
     $3 = Math_fround($2_1 + Math_fround($1_1 * Math_fround(.05999999865889549)));
     $4 = Math_fround(Math_fround(Math_fround($0 * Math_fround(.09719999879598618)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.1799999475479126)));
     $9_1 = $4;
     $5 = Math_fround(Math_fround($3 * Math_fround(1.6200000047683716)) + Math_fround(Math_fround($0 * Math_fround(-.07079999893903732)) + Math_fround(7.300000190734863)));
     $6_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
     $4 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($4 * Math_fround(-1.1799999475479126)));
     $12($8_1 + 560 | 0, Math_fround($0 * Math_fround(.05999999865889549)), $9_1, $6_1, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716))), $3, $5, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126))));
     $6_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 564 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 560 >> 2]) + Math_fround(HEAPF32[$8_1 + 568 >> 2] * Math_fround(.25))) * Math_fround(.3571428656578064)) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 580 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 576 >> 2]) + Math_fround(HEAPF32[$8_1 + 584 >> 2] * Math_fround(.25))) * Math_fround(3.2142858505249023)));
     $22_1 = Math_fround($2_1 * Math_fround(57.0));
     $17_1 = Math_fround($2_1 * Math_fround(131.0));
     $20_1 = Math_fround($2_1 * Math_fround(23.0));
     while (1) {
      $15_1 = $35_1 << 4;
      $16_1 = HEAPF32[$15_1 + 262964 >> 2];
      $2_1 = HEAPF32[$15_1 + 262968 >> 2];
      $3 = HEAPF32[$15_1 + 262960 >> 2];
      $4 = Math_fround(Math_floor(Math_fround($0 / $3)));
      block41 : {
       if (Math_fround(Math_abs($4)) < Math_fround(2147483648.0)) {
        $7_1 = ~~$4;
        break block41;
       }
       $7_1 = -2147483648;
      }
      $11_1 = Math_imul($7_1, 374761393);
      $18_1 = Math_fround($2_1 - $16_1);
      $10_1 = $11_1;
      $4 = Math_fround(Math_floor(Math_fround($1_1 / $3)));
      block43 : {
       if (Math_fround(Math_abs($4)) < Math_fround(2147483648.0)) {
        $11_1 = ~~$4;
        break block43;
       }
       $11_1 = -2147483648;
      }
      $37_1 = $11_1;
      $36_1 = ($10_1 + Math_imul($37_1, 668265263) | 0) + 1032973726 | 0;
      $38 = Math_fround(Math_abs($3)) < Math_fround(2147483648.0) ? ~~$3 : -2147483648;
      $41 = Math_imul($38 + $7_1 | 0, 374761393) + 1701214992 | 0;
      $21_1 = Math_fround($3 + $22_1);
      $27_1 = -1;
      $42 = $7_1 - 1 | 0;
      $43_1 = Math_imul($7_1, 7) - 7 | 0;
      $44 = Math_imul($7_1, 1124284179) - 1380735784 | 0;
      $4 = HEAPF32[$15_1 + 262972 >> 2];
      while (1) {
       $7_1 = $27_1 + $37_1 | 0;
       $15_1 = Math_imul($7_1, 13);
       $12_1 = Math_fround(Math_fround($7_1 | 0) + Math_fround(.10000000149011612));
       $45 = Math_imul($15_1 + $38 | 0, 668265263);
       $2_1 = Math_fround($21_1 + Math_fround(Math_imul($7_1, 5) | 0));
       block47 : {
        if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
         $11_1 = ~~$2_1;
         break block47;
        }
        $11_1 = -2147483648;
       }
       $15_1 = Math_imul($11_1, 668265263) + $44 | 0;
       $5 = Math_fround($20_1 + Math_fround(Math_imul($7_1, 11) | 0));
       block49 : {
        if (Math_fround(Math_abs($5)) < Math_fround(2147483648.0)) {
         $11_1 = ~~$5;
         break block49;
        }
        $11_1 = -2147483648;
       }
       $46_1 = Math_imul($11_1, 668265263) + $41 | 0;
       $7_1 = 0;
       $11_1 = $42;
       $10_1 = $43_1;
       while (1) {
        $13 = $7_1 + $46_1 | 0;
        $13 = Math_imul($13 >>> 13 ^ $13, 1274126177);
        block50 : {
         if ($4 < Math_fround(Math_fround(($13 >>> 16 ^ $13) >>> 0) * Math_fround(2.3283064365386963e-10))) {
          break block50
         }
         $2_1 = Math_fround($17_1 + Math_fround($10_1 | 0));
         block52 : {
          if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
           $13 = ~~$2_1;
           break block52;
          }
          $13 = -2147483648;
         }
         $13 = $45 + Math_imul($13, 374761393) | 0;
         $13 = Math_imul($13 >>> 13 ^ $13, 1274126177);
         $2_1 = Math_fround(($13 >>> 16 ^ $13) >>> 0);
         $5 = Math_fround($1_1 - Math_fround(Math_fround($12_1 + Math_fround($2_1 * Math_fround(1.8626451769865326e-10))) * $3));
         $9_1 = Math_fround($5 * $5);
         $13 = Math_imul($15_1 ^ $15_1 >>> 13, 1274126177);
         $5 = Math_fround($0 + Math_fround(Math_fround(Math_fround(Math_fround(-.10000000149011612) - Math_fround($11_1 | 0)) - Math_fround(Math_fround(($13 >>> 16 ^ $13) >>> 0) * Math_fround(1.8626451769865326e-10))) * $3));
         $9_1 = Math_fround(Math_sqrt(Math_fround($9_1 + Math_fround($5 * $5))));
         $5 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(5.421010862427522e-20)) * Math_fround($18_1 * $2_1)) + $16_1);
         $2_1 = Math_fround($9_1 / $5);
         if ($2_1 > Math_fround(2.5999999046325684)) {
          break block50
         }
         $13 = $7_1 + $36_1 | 0;
         $13 = Math_imul($13 >>> 13 ^ $13, 1274126177);
         $9_1 = Math_fround(Math_fround(Math_fround(($13 >>> 16 ^ $13) >>> 0) * Math_fround(1.5133991282390014e-10)) + Math_fround(.3499999940395355));
         block54 : {
          if (!($2_1 >= Math_fround(1.0))) {
           $6_1 = Math_fround(Math_fround(Math_fround(Math_fround($9_1 * Math_fround(-.30000001192092896)) * $5) * Math_fround(Math_min(Math_fround(Math_fround(1.0) - Math_fround($2_1 * $2_1)), Math_fround(.8600000143051147)))) + $6_1);
           $14_1 = Math_fround(Math_fround($2_1 * Math_fround(2.500000238418579)) + Math_fround(-1.500000238418579));
           $14_1 = $14_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($14_1, Math_fround(1.0)));
           $14_1 = Math_fround(Math_fround($14_1 * $14_1) * Math_fround(Math_fround(3.0) - Math_fround($14_1 + $14_1)));
           break block54;
          }
          $14_1 = Math_fround(Math_fround($2_1 * Math_fround(-1.2500001192092896)) + Math_fround(3.250000238418579));
          $14_1 = $14_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($14_1, Math_fround(1.0)));
          $14_1 = Math_fround(Math_fround(Math_fround($14_1 * $14_1) * $6($2_1, Math_fround(-3.4000000953674316))) * Math_fround(Math_fround(3.0) - Math_fround($14_1 + $14_1)));
         }
         $6_1 = Math_fround($6_1 + Math_fround(Math_fround(Math_fround($9_1 * Math_fround(.06499999761581421)) * $5) * $14_1));
        }
        $11_1 = $11_1 + 1 | 0;
        $10_1 = $10_1 + 7 | 0;
        $15_1 = $15_1 + 1124284179 | 0;
        $7_1 = $7_1 + 374761393 | 0;
        if (($7_1 | 0) != 1124284179) {
         continue
        }
        break;
       };
       $36_1 = $36_1 + 668265263 | 0;
       $27_1 = $27_1 + 1 | 0;
       if (($27_1 | 0) != 2) {
        continue
       }
       break;
      };
      $35_1 = $35_1 + 1 | 0;
      if (($35_1 | 0) != 4) {
       continue
      }
      break;
     };
     break block10;
    default:
     break block9;
    };
   }
   $9_1 = Math_fround($0 * Math_fround(.019999999552965164));
   $3 = Math_fround($2_1 + $9_1);
   $12_1 = $3;
   $4 = Math_fround(Math_fround(Math_fround($1_1 * Math_fround(.023599999025464058)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.6200000047683716)));
   $14_1 = $4;
   $3 = Math_fround(Math_fround(Math_fround($3 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($1_1 * Math_fround(.03240000084042549)));
   $5 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.1799999475479126)));
   $4 = Math_fround(Math_fround(Math_fround($4 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($3 * Math_fround(1.6200000047683716)));
   $6_1 = Math_fround($1_1 * Math_fround(.019999999552965164));
   $12($8_1 - -64 | 0, $12_1, $14_1, $5, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716))), $6_1, $3, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($5 * Math_fround(-1.1799999475479126))));
   $3 = Math_fround(Math_fround($6_1 + Math_fround(31.0)) + $2_1);
   $4 = Math_fround(Math_fround(Math_fround($0 * Math_fround(.03240000084042549)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(1.1799999475479126)));
   $12_1 = $4;
   $5 = Math_fround(Math_fround($3 * Math_fround(1.6200000047683716)) + Math_fround(Math_fround(7.300000190734863) - Math_fround($0 * Math_fround(.023599999025464058))));
   $6_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
   $4 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($4 * Math_fround(-1.1799999475479126)));
   $12($8_1 + 48 | 0, $9_1, $12_1, $6_1, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716))), $3, $5, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126))));
   $4 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 68 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 64 >> 2]) + Math_fround(HEAPF32[$8_1 + 72 >> 2] * Math_fround(.25))) * Math_fround(7.142857551574707)) + $0);
   $5 = Math_fround(Math_fround($4 * Math_fround(.013000000268220901)) + $2_1);
   $0 = $5;
   $3 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 52 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 48 >> 2]) + Math_fround(HEAPF32[$8_1 + 56 >> 2] * Math_fround(.25))) * Math_fround(7.142857551574707)) + $1_1);
   $6_1 = Math_fround(Math_fround(Math_fround($3 * Math_fround(.015339999459683895)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716)));
   $1_1 = $6_1;
   $5 = Math_fround(Math_fround(Math_fround($5 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($3 * Math_fround(.021060001105070114)));
   $9_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716)));
   $6_1 = Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126)));
   $12($8_1 + 32 | 0, $0, $1_1, $9_1, Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($9_1 * Math_fround(1.6200000047683716))), Math_fround($3 * Math_fround(.013000000268220901)), $5, $6_1, Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($9_1 * Math_fround(-1.1799999475479126))));
   $2_1 = Math_fround(Math_fround($4 * Math_fround(.012000000104308128)) + $2_1);
   $0 = $2_1;
   $5 = Math_fround(Math_fround(Math_fround($3 * Math_fround(.014159999787807465)) + Math_fround(3.0999999046325684)) + Math_fround($2_1 * Math_fround(1.6200000047683716)));
   $1_1 = $5;
   $2_1 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($3 * Math_fround(.019440000876784325)));
   $6_1 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716)));
   $5 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($5 * Math_fround(-1.1799999475479126)));
   $12($8_1 + 16 | 0, $0, $1_1, $6_1, Math_fround(Math_fround(Math_fround($5 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716))), Math_fround($3 * Math_fround(.012000000104308128)), $2_1, $5, Math_fround(Math_fround(Math_fround($5 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126))));
   $1_1 = Math_fround($4 * Math_fround(.07999999821186066));
   $2_1 = Math_fround(Math_fround(Math_fround($4 * Math_fround(.12960000336170197)) + Math_fround(3.0999999046325684)) + Math_fround($3 * Math_fround(.09439999610185623)));
   $0 = $2_1;
   $4 = Math_fround(Math_fround(Math_fround(7.300000190734863) - Math_fround($4 * Math_fround(.09439999610185623))) + Math_fround($3 * Math_fround(.12960000336170197)));
   $5 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($2_1 * Math_fround(1.6200000047683716)));
   $2_1 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($2_1 * Math_fround(-1.1799999475479126)));
   $12($8_1, $1_1, $0, $5, Math_fround(Math_fround(Math_fround($2_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($5 * Math_fround(1.6200000047683716))), Math_fround($3 * Math_fround(.07999999821186066)), $4, $2_1, Math_fround(Math_fround(Math_fround($2_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($5 * Math_fround(-1.1799999475479126))));
   $2_1 = Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 36 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 + 32 >> 2]) + Math_fround(HEAPF32[$8_1 + 40 >> 2] * Math_fround(.25))) + Math_fround(HEAPF32[$8_1 + 44 >> 2] * Math_fround(.125)));
   $0 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 4 >> 2] * Math_fround(.5)) + HEAPF32[$8_1 >> 2]) + Math_fround(HEAPF32[$8_1 + 8 >> 2] * Math_fround(.25))) * Math_fround(.25)) + Math_fround($2_1 + $2_1));
   $2_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$8_1 + 20 >> 2] * Math_fround(1.25))));
   $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
   $1_1 = Math_fround(Math_fround($2_1 * $2_1) * Math_fround(.5));
   $2_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$8_1 + 16 >> 2] * Math_fround(1.25))));
   $2_1 = Math_fround(Math_fround(1.0) - ($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1));
   $2_1 = Math_fround(Math_fround(Math_fround($1_1 + Math_fround($2_1 * $2_1)) * Math_fround(2.5641026496887207)) + Math_fround(-2.769231081008911));
   $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
   $6_1 = Math_fround($0 + Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(-1.600000023841858)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))));
  }
  global$0 = $8_1 + 592 | 0;
  return $6_1;
 }
 
 function $23($0, $1_1, $2_1) {
  var $3 = Math_fround(0), $4 = Math_fround(0), $5 = Math_fround(0), $6_1 = Math_fround(0), $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0, $11_1 = Math_fround(0), $12_1 = Math_fround(0);
  $4 = $1_1 < Math_fround(1.0) ? Math_fround(1.0) : Math_fround(Math_min($1_1, Math_fround(318.9989929199219)));
  $1_1 = Math_fround($4 - Math_fround(Math_trunc($4)));
  $3 = Math_fround($1_1 * $1_1);
  $5 = Math_fround(Math_fround($1_1 * Math_fround(1.5)) * $3);
  $8_1 = Math_fround($1_1 * Math_fround(.5));
  $6_1 = Math_fround(Math_fround($3 + $3) + $8_1);
  if (Math_fround(Math_abs($4)) < Math_fround(2147483648.0)) {
   $7_1 = ~~$4
  } else {
   $7_1 = -2147483648
  }
  $4 = Math_fround($6_1 - $5);
  $7_1 = $7_1 << 2;
  $6_1 = $2_1 < Math_fround(1.0) ? Math_fround(1.0) : Math_fround(Math_min($2_1, Math_fround(318.9989929199219)));
  block3 : {
   if (Math_fround(Math_abs($6_1)) < Math_fround(2147483648.0)) {
    $10_1 = ~~$6_1;
    break block3;
   }
   $10_1 = -2147483648;
  }
  $0 = $7_1 + (Math_imul($10_1, 1284) + $0 | 0) | 0;
  $2_1 = Math_fround(Math_fround(Math_fround($3 * Math_fround(-2.5)) + Math_fround(1.0)) + $5);
  $9_1 = Math_fround($1_1 * Math_fround(-.5));
  $5 = Math_fround($9_1 + $3);
  $3 = Math_fround($3 * $8_1);
  $5 = Math_fround($5 - $3);
  $8_1 = Math_fround(Math_fround($9_1 * $1_1) + $3);
  $1_1 = Math_fround($6_1 - Math_fround(Math_trunc($6_1)));
  $6_1 = Math_fround($1_1 * Math_fround(-.5));
  $3 = Math_fround($1_1 * $1_1);
  $9_1 = Math_fround($1_1 * Math_fround(.5));
  $11_1 = Math_fround($3 * $9_1);
  $12_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$0 + 2568 >> 2] * $2_1) + Math_fround(HEAPF32[$0 + 2564 >> 2] * $5)) + Math_fround(HEAPF32[$0 + 2572 >> 2] * $4)) + Math_fround(HEAPF32[$0 + 2576 >> 2] * $8_1)) * Math_fround(Math_fround($6_1 * $1_1) + $11_1));
  $1_1 = Math_fround(Math_fround($1_1 * Math_fround(1.5)) * $3);
  $7_1 = $0 - 1284 | 0;
  return Math_fround($12_1 + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$0 + 1284 >> 2] * $2_1) + Math_fround(HEAPF32[$0 + 1280 >> 2] * $5)) + Math_fround(HEAPF32[$0 + 1288 >> 2] * $4)) + Math_fround(HEAPF32[$0 + 1292 >> 2] * $8_1)) * Math_fround(Math_fround(Math_fround($3 + $3) + $9_1) - $1_1)) + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$0 >> 2] * $2_1) + Math_fround(HEAPF32[$0 - 4 >> 2] * $5)) + Math_fround(HEAPF32[$0 + 4 >> 2] * $4)) + Math_fround(HEAPF32[$0 + 8 >> 2] * $8_1)) * Math_fround(Math_fround(Math_fround($3 * Math_fround(-2.5)) + Math_fround(1.0)) + $1_1)) + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$7_1 >> 2] * $2_1) + Math_fround(HEAPF32[$0 - 1288 >> 2] * $5)) + Math_fround(HEAPF32[$7_1 + 4 >> 2] * $4)) + Math_fround(HEAPF32[$7_1 + 8 >> 2] * $8_1)) * Math_fround(Math_fround($6_1 + $3) - $11_1)))));
 }
 
 function $24($0, $1_1, $2_1, $3, $4, $5) {
  var $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = Math_fround(0), $10_1 = 0, $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = Math_fround(0), $21_1 = Math_fround(0);
  $10_1 = global$0 - 16 | 0;
  global$0 = $10_1;
  $9_1 = $40($4);
  $12_1 = $46($4);
  $13 = Math_fround(Math_fround(Math_fround($12_1 * $1_1) - Math_fround($9_1 * $0)) / $2_1);
  $4 = Math_fround(Math_fround($13 * Math_fround(.41999998688697815)) + $5);
  $14_1 = $4;
  $1_1 = Math_fround(Math_fround(Math_fround($12_1 * $0) + Math_fround($9_1 * $1_1)) / $2_1);
  $0 = Math_fround(Math_fround(Math_fround($1_1 * Math_fround(.23599998652935028)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
  $11_1 = $0;
  $4 = Math_fround(Math_fround(Math_fround($4 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + Math_fround($1_1 * Math_fround(.3240000009536743)));
  $2_1 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($0 * Math_fround(1.6200000047683716)));
  $0 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($0 * Math_fround(-1.1799999475479126)));
  $12($10_1, $14_1, $11_1, $2_1, Math_fround(Math_fround(Math_fround($0 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($2_1 * Math_fround(1.6200000047683716))), Math_fround($1_1 * Math_fround(.20000000298023224)), $4, $0, Math_fround(Math_fround(Math_fround($0 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($2_1 * Math_fround(-1.1799999475479126))));
  $1_1 = Math_fround(Math_fround($1_1 + $5) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$10_1 + 4 >> 2] * Math_fround(.5)) + HEAPF32[$10_1 >> 2]) + Math_fround(HEAPF32[$10_1 + 8 >> 2] * Math_fround(.25))) * Math_fround(.8214285969734192)));
  $4 = Math_fround(Math_floor($1_1));
  $0 = Math_fround($4 * Math_fround(3.700000047683716));
  $2_1 = Math_fround(Math_floor($0));
  block1 : {
   if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
    $15_1 = ~~$2_1;
    break block1;
   }
   $15_1 = -2147483648;
  }
  $7_1 = Math_imul($15_1, 668265263);
  $2_1 = Math_fround(Math_fround($13 * Math_fround(.800000011920929)) + $5);
  $5 = Math_fround(Math_floor($2_1));
  block3 : {
   if (Math_fround(Math_abs($5)) < Math_fround(2147483648.0)) {
    $16_1 = ~~$5;
    break block3;
   }
   $16_1 = -2147483648;
  }
  $17_1 = Math_imul($16_1, 374761393);
  $8_1 = $17_1 + 374761393 | 0;
  $6_1 = $7_1 + $8_1 | 0;
  $6_1 = Math_imul($6_1 >>> 13 ^ $6_1, 1274126177);
  $6_1 = (($6_1 >>> 16 ^ $6_1) & 255) << 2;
  $9_1 = HEAPF32[$6_1 + 1091328 >> 2];
  $12_1 = HEAPF32[$6_1 + 1090304 >> 2];
  $6_1 = $7_1 + $17_1 | 0;
  $6_1 = Math_imul($6_1 >>> 13 ^ $6_1, 1274126177);
  $6_1 = (($6_1 >>> 16 ^ $6_1) & 255) << 2;
  $13 = HEAPF32[$6_1 + 1091328 >> 2];
  $18_1 = HEAPF32[$6_1 + 1090304 >> 2];
  $7_1 = $7_1 + 668265263 | 0;
  $8_1 = $8_1 + $7_1 | 0;
  $8_1 = Math_imul($8_1 >>> 13 ^ $8_1, 1274126177);
  $8_1 = (($8_1 >>> 16 ^ $8_1) & 255) << 2;
  $19_1 = HEAPF32[$8_1 + 1091328 >> 2];
  $20_1 = HEAPF32[$8_1 + 1090304 >> 2];
  $7_1 = $7_1 + $17_1 | 0;
  $7_1 = Math_imul($7_1 >>> 13 ^ $7_1, 1274126177);
  $7_1 = (($7_1 >>> 16 ^ $7_1) & 255) << 2;
  $21_1 = HEAPF32[$7_1 + 1091328 >> 2];
  $11_1 = HEAPF32[$7_1 + 1090304 >> 2];
  $5 = Math_fround($1_1 - $4);
  block5 : {
   if (!($5 >= Math_fround(.7400000095367432))) {
    $4 = $6($40(Math_fround($5 * Math_fround(2.1227025985717773))), Math_fround(1.7000000476837158));
    break block5;
   }
   $5 = Math_fround(Math_fround($5 * Math_fround(3.846153974533081)) + Math_fround(-2.846153974533081));
   $5 = $5 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($5, Math_fround(1.0)));
   $4 = $6(Math_fround(Math_fround(Math_fround($5 * $5) * Math_fround(Math_fround($5 + $5) + Math_fround(-3.0))) + Math_fround(1.0)), Math_fround(1.0499999523162842));
  }
  global$0 = $10_1 + 16 | 0;
  $5 = Math_fround($0 - Math_fround($15_1 | 0));
  $14_1 = Math_fround(Math_fround(Math_fround($5 * $5) * $5) * Math_fround(Math_fround(Math_fround(Math_fround($5 * Math_fround(6.0)) + Math_fround(-15.0)) * $5) + Math_fround(10.0)));
  $0 = Math_fround($5 + Math_fround(-1.0));
  $1_1 = Math_fround($2_1 - Math_fround($16_1 | 0));
  $2_1 = Math_fround(Math_fround($0 * $21_1) + Math_fround($11_1 * $1_1));
  $11_1 = Math_fround($5 * $9_1);
  $9_1 = Math_fround($1_1 + Math_fround(-1.0));
  $5 = Math_fround(Math_fround($5 * $13) + Math_fround($18_1 * $1_1));
  $1_1 = Math_fround(Math_fround(Math_fround($1_1 * $1_1) * $1_1) * Math_fround(Math_fround(Math_fround(Math_fround($1_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $1_1) + Math_fround(10.0)));
  $5 = Math_fround(Math_fround(Math_fround(Math_fround($11_1 + Math_fround($12_1 * $9_1)) - $5) * $1_1) + $5);
  $5 = Math_fround(Math_fround(Math_fround(Math_fround($14_1 * Math_fround(Math_fround($2_1 - $5) + Math_fround(Math_fround(Math_fround(Math_fround($0 * $19_1) + Math_fround($20_1 * $9_1)) - $2_1) * $1_1))) + $5) * Math_fround(1.4761905670166016)) + Math_fround(.523809552192688));
  $5 = $5 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($5, Math_fround(1.0)));
  return Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($5 * $5) * Math_fround(.6499999761581421)) * Math_fround(Math_fround(3.0) - Math_fround($5 + $5))) + Math_fround(.3499999940395355)) * $3) * $4);
 }
 
 function $25() {
  return 3221184;
 }
 
 function $26() {
  return 4273872;
 }
 
 function $27() {
  return 5326560;
 }
 
 function $28() {
  return 6379248;
 }
 
 function $29() {
  return 7431936;
 }
 
 function $30() {
  return 7695120;
 }
 
 function $31($0, $1_1) {
  $0 = $0 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = Math_fround(0), $3 = 0, $4 = Math_fround(0), $5 = 0, $6_1 = Math_fround(0), $7_1 = 0, $8_1 = Math_fround(0), $9_1 = 0, $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = 0, $13 = 0, $14_1 = 0, $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = 0, $19_1 = 0, $20_1 = Math_fround(0), $21_1 = Math_fround(0), $22_1 = 0, $23_1 = 0, $24_1 = Math_fround(0), $25_1 = Math_fround(0), $26_1 = Math_fround(0), $27_1 = 0, $28_1 = Math_fround(0), $29_1 = Math_fround(0), $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = Math_fround(0), $34_1 = Math_fround(0), $35_1 = Math_fround(0), $36_1 = Math_fround(0), $37_1 = Math_fround(0), $38 = Math_fround(0), $39_1 = Math_fround(0), $40_1 = Math_fround(0), $41 = Math_fround(0), $42 = Math_fround(0), $43_1 = Math_fround(0), $44 = 0, $45 = Math_fround(0), $46_1 = Math_fround(0), $47 = 0, $48 = Math_fround(0), $49 = Math_fround(0), $50 = Math_fround(0), $51 = Math_fround(0), wasm2js_i32$0 = 0, wasm2js_f32$0 = Math_fround(0);
  $14_1 = global$0 - 144 | 0;
  global$0 = $14_1;
  $37_1 = Math_fround($1_1 | 0);
  $8_1 = Math_fround($37_1 * Math_fround(160.0));
  $4 = Math_fround($8_1 + Math_fround(-100.0));
  $35_1 = Math_fround($0 | 0);
  $24_1 = Math_fround($35_1 * Math_fround(160.0));
  $40_1 = Math_fround($24_1 + Math_fround(-100.0));
  $31_1 = HEAP32[273600];
  $41 = HEAPF32[273603];
  $29_1 = HEAPF32[273601];
  $9_1 = 7697408;
  while (1) {
   $2_1 = Math_fround($4 + Math_fround(Math_fround($5 >>> 0) * Math_fround(.625)));
   $3 = $9_1;
   $7_1 = 0;
   while (1) {
    (wasm2js_i32$0 = $3, wasm2js_f32$0 = $21(Math_fround($40_1 + Math_fround(Math_fround($7_1 >>> 0) * Math_fround(.625))), $2_1)), HEAPF32[wasm2js_i32$0 >> 2] = wasm2js_f32$0;
    $3 = $3 + 4 | 0;
    $7_1 = $7_1 + 1 | 0;
    if (($7_1 | 0) != 321) {
     continue
    }
    break;
   };
   $9_1 = $9_1 + 1284 | 0;
   $5 = $5 + 1 | 0;
   if (($5 | 0) != 321) {
    continue
   }
   break;
  };
  $9_1 = 0;
  $23_1 = 8109584;
  while (1) {
   $3 = 512;
   $12_1 = 512 - $9_1 | 0;
   $5 = $23_1;
   $7_1 = 0;
   while (1) {
    $19_1 = ($7_1 | 0) < ($9_1 | 0) ? $7_1 : $9_1;
    $18_1 = $3 >>> 0 < $12_1 >>> 0 ? $3 : $12_1;
    $2_1 = Math_fround(Math_fround(Math_fround((($19_1 | 0) < ($18_1 | 0) ? $19_1 : $18_1) >>> 0) * Math_fround(.019999999552965164)) + Math_fround(-.03999999910593033));
    $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
    HEAPF32[$5 >> 2] = Math_fround($2_1 * $2_1) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1));
    $5 = $5 + 4 | 0;
    $3 = $3 - 1 | 0;
    $7_1 = $7_1 + 1 | 0;
    if (($7_1 | 0) != 513) {
     continue
    }
    break;
   };
   $23_1 = $23_1 + 2052 | 0;
   $9_1 = $9_1 + 1 | 0;
   if (($9_1 | 0) != 513) {
    continue
   }
   break;
  };
  $45 = Math_fround($8_1 + Math_fround(-80.0));
  $40_1 = Math_fround($24_1 + Math_fround(-80.0));
  $23_1 = 0;
  $27_1 = 9162272;
  while (1) {
   $7_1 = 520;
   $9_1 = 520 - $23_1 | 0;
   $3 = -8;
   $12_1 = $23_1 - 8 | 0;
   $4 = Math_fround($45 + Math_fround(Math_fround($12_1 | 0) * Math_fround(.3125)));
   $5 = $27_1;
   while (1) {
    $19_1 = ($3 | 0) < ($12_1 | 0) ? $3 : $12_1;
    $18_1 = ($7_1 | 0) < ($9_1 | 0) ? $7_1 : $9_1;
    if (((($19_1 | 0) < ($18_1 | 0) ? $19_1 : $18_1) | 0) <= 8) {
     $6_1 = $21(Math_fround($40_1 + Math_fround(Math_fround($3 | 0) * Math_fround(.3125))), $4)
    } else {
     $6_1 = Math_fround(0.0)
    }
    HEAPF32[$5 >> 2] = $6_1;
    $5 = $5 + 4 | 0;
    $7_1 = $7_1 - 1 | 0;
    $3 = $3 + 1 | 0;
    if (($3 | 0) != 521) {
     continue
    }
    break;
   };
   $27_1 = $27_1 + 2116 | 0;
   $23_1 = $23_1 + 1 | 0;
   if (($23_1 | 0) != 529) {
    continue
   }
   break;
  };
  $30_1 = 9179232;
  $12_1 = 0;
  while (1) {
   $7_1 = 512;
   $19_1 = 512 - $12_1 | 0;
   $6_1 = Math_fround(Math_fround(Math_fround($12_1 >>> 0) * Math_fround(.5)) + Math_fround(32.0));
   $9_1 = $30_1;
   $5 = $32_1;
   $3 = 0;
   while (1) {
    $2_1 = Math_fround(0.0);
    if (!(HEAPF32[$5 + 8109584 >> 2] >= Math_fround(1.0))) {
     $2_1 = $23(7697408, Math_fround(Math_fround(Math_fround($3 >>> 0) * Math_fround(.5)) + Math_fround(32.0)), $6_1)
    }
    $27_1 = $5 + 10281648 | 0;
    HEAPF32[$27_1 >> 2] = $2_1;
    $18_1 = ($3 | 0) < ($12_1 | 0) ? $3 : $12_1;
    $23_1 = ($7_1 | 0) < ($19_1 | 0) ? $7_1 : $19_1;
    $18_1 = ($18_1 | 0) < ($23_1 | 0) ? $18_1 : $23_1;
    if ($18_1 >>> 0 <= 8) {
     $4 = Math_fround(Math_fround(Math_fround($18_1 >>> 0) * Math_fround(.20000000298023224)) + Math_fround(-.6000000238418579));
     $4 = $4 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($4, Math_fround(1.0)));
     $16_1 = Math_fround(Math_fround($4 * $4) * Math_fround(Math_fround(3.0) - Math_fround($4 + $4)));
     $4 = HEAPF32[$9_1 >> 2];
     HEAPF32[$27_1 >> 2] = Math_fround($16_1 * Math_fround($2_1 - $4)) + $4;
    }
    $9_1 = $9_1 + 4 | 0;
    $5 = $5 + 4 | 0;
    $7_1 = $7_1 - 1 | 0;
    $3 = $3 + 1 | 0;
    if (($3 | 0) != 513) {
     continue
    }
    break;
   };
   $30_1 = $30_1 + 2116 | 0;
   $32_1 = $32_1 + 2052 | 0;
   $12_1 = $12_1 + 1 | 0;
   if (($12_1 | 0) != 513) {
    continue
   }
   break;
  };
  if ($41 > Math_fround(0.0)) {
   $20_1 = Math_fround($37_1 * Math_fround(256.0));
   $21_1 = Math_fround($35_1 * Math_fround(256.0));
   $5 = 0;
   $9_1 = 11334336;
   while (1) {
    $2_1 = Math_fround($20_1 + Math_fround($5 >>> 0));
    $11_1 = Math_fround($2_1 * Math_fround(.029999999329447746));
    $15_1 = Math_fround($2_1 * Math_fround(.04859999939799309));
    $10_1 = Math_fround(Math_fround($2_1 * Math_fround(.03539999946951866)) + Math_fround(3.0999999046325684));
    $3 = $9_1;
    $7_1 = 0;
    while (1) {
     $2_1 = Math_fround(Math_fround(Math_fround($21_1 + Math_fround($7_1 >>> 0)) * Math_fround(.029999999329447746)) + $29_1);
     $16_1 = $2_1;
     $4 = Math_fround($10_1 + Math_fround($2_1 * Math_fround(1.6200000047683716)));
     $26_1 = $4;
     $2_1 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + $15_1);
     $6_1 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
     $4 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($4 * Math_fround(-1.1799999475479126)));
     $12($14_1 + 96 | 0, $16_1, $26_1, $6_1, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716))), $11_1, $2_1, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126))));
     $2_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$14_1 + 100 >> 2] * Math_fround(.5)) + HEAPF32[$14_1 + 96 >> 2]) + Math_fround(HEAPF32[$14_1 + 104 >> 2] * Math_fround(.25))) * Math_fround(.7936508655548096)) + Math_fround(.444444477558136));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     HEAPF32[$3 >> 2] = Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(.8999999761581421)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))) + Math_fround(.550000011920929);
     $3 = $3 + 4 | 0;
     $7_1 = $7_1 + 1 | 0;
     if (($7_1 | 0) != 321) {
      continue
     }
     break;
    };
    $9_1 = $9_1 + 1284 | 0;
    $5 = $5 + 1 | 0;
    if (($5 | 0) != 321) {
     continue
    }
    break;
   };
   HEAP32[$14_1 + 132 >> 2] = 0;
   HEAP32[$14_1 + 128 >> 2] = 11334336;
   HEAP32[$14_1 + 112 >> 2] = 14;
   HEAPF32[$14_1 + 116 >> 2] = $41 * Math_fround(.005200000014156103);
   HEAP32[$14_1 + 124 >> 2] = 0;
   HEAPF32[$14_1 + 120 >> 2] = $41 * Math_fround(.03500000014901161);
   HEAP32[$14_1 + 136 >> 2] = 5;
   HEAP32[$14_1 + 140 >> 2] = 1042536202;
   HEAP32[$14_1 + 88 >> 2] = 5;
   HEAP32[$14_1 + 92 >> 2] = 1042536202;
   $9_1 = HEAP32[$14_1 + 132 >> 2];
   HEAP32[$14_1 + 80 >> 2] = HEAP32[$14_1 + 128 >> 2];
   HEAP32[$14_1 + 84 >> 2] = $9_1;
   $9_1 = HEAP32[$14_1 + 116 >> 2];
   HEAP32[$14_1 + 64 >> 2] = HEAP32[$14_1 + 112 >> 2];
   HEAP32[$14_1 + 68 >> 2] = $9_1;
   $9_1 = HEAP32[$14_1 + 124 >> 2];
   HEAP32[$14_1 + 72 >> 2] = HEAP32[$14_1 + 120 >> 2];
   HEAP32[$14_1 + 76 >> 2] = $9_1;
   $14(7697408, Math_fround(.625), $14_1 - -64 | 0);
   $36(11746512, 22115504, 412164);
  }
  $18_1 = $31_1 - 2 | 0;
  $5 = 0;
  $9_1 = 3221184;
  while (1) {
   $2_1 = Math_fround(Math_fround(Math_fround($5 >>> 0) * Math_fround(.5)) + Math_fround(32.0));
   $3 = $9_1;
   $7_1 = 0;
   while (1) {
    (wasm2js_i32$0 = $3, wasm2js_f32$0 = $23(7697408, Math_fround(Math_fround(Math_fround($7_1 >>> 0) * Math_fround(.5)) + Math_fround(32.0)), $2_1)), HEAPF32[wasm2js_i32$0 >> 2] = wasm2js_f32$0;
    $3 = $3 + 4 | 0;
    $7_1 = $7_1 + 1 | 0;
    if (($7_1 | 0) != 513) {
     continue
    }
    break;
   };
   $9_1 = $9_1 + 2052 | 0;
   $5 = $5 + 1 | 0;
   if (($5 | 0) != 513) {
    continue
   }
   break;
  };
  $3 = HEAP32[273600];
  if ($3 - 2 >>> 0 < 3) {
   $26_1 = Math_fround($29_1 + Math_fround(-1.5999999046325684));
   $2_1 = HEAPF32[($3 << 2) + 262912 >> 2];
   $15_1 = Math_fround(Math_fround(1.0) / $2_1);
   $25_1 = Math_fround($2_1 * Math_fround(.5));
   $9_1 = 3221184;
   $12_1 = 1;
   while (1) {
    $10_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($12_1 >>> 0) * Math_fround(.3125)) + $8_1) * Math_fround(.019999999552965164)) + Math_fround(-1.5999999046325684));
    $21_1 = Math_fround($10_1 * Math_fround(1.6200000047683716));
    $20_1 = Math_fround(Math_fround($10_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684));
    $7_1 = 0;
    $5 = 1;
    while (1) {
     $3 = $7_1 + $9_1 | 0;
     $2_1 = Math_fround(HEAPF32[$3 + 4108 >> 2] - HEAPF32[$3 + 4 >> 2]);
     $4 = Math_fround($2_1 * $2_1);
     $2_1 = Math_fround(HEAPF32[$3 + 2060 >> 2] - HEAPF32[$3 + 2052 >> 2]);
     $2_1 = Math_fround(Math_sqrt(Math_fround($4 + Math_fround($2_1 * $2_1))));
     if (!(Math_fround($2_1 * Math_fround(1.600000023841858)) < Math_fround(.3499999940395355))) {
      $4 = Math_fround($26_1 + Math_fround(Math_fround(Math_fround(Math_fround($5 >>> 0) * Math_fround(.3125)) + $24_1) * Math_fround(.019999999552965164)));
      $16_1 = $4;
      $6_1 = Math_fround($20_1 + Math_fround($4 * Math_fround(1.6200000047683716)));
      $28_1 = $6_1;
      $4 = Math_fround(Math_fround(Math_fround($4 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + $21_1);
      $11_1 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716)));
      $6_1 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126)));
      $12($14_1 + 48 | 0, $16_1, $28_1, $11_1, Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($11_1 * Math_fround(1.6200000047683716))), $10_1, $4, $6_1, Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($11_1 * Math_fround(-1.1799999475479126))));
      $2_1 = Math_fround(Math_fround($2_1 * Math_fround(2.6666667461395264)) + Math_fround(-.5833333134651184));
      $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
      $17_1 = Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(.7200000286102295)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1)));
      $3 = $3 + 2056 | 0;
      $4 = HEAPF32[$3 >> 2];
      $6_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$14_1 + 52 >> 2] * Math_fround(.5)) + HEAPF32[$14_1 + 48 >> 2]) + Math_fround(HEAPF32[$14_1 + 56 >> 2] * Math_fround(.25))) * Math_fround(.785714328289032)) + $4);
      $2_1 = Math_fround($6_1 * Math_fround($15_1 + $15_1));
      $11_1 = Math_fround(Math_floor($2_1));
      $2_1 = Math_fround(Math_fround(Math_fround($2_1 + Math_fround(-.30000001192092896)) - $11_1) * Math_fround(2.777777671813965));
      $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
      HEAPF32[$3 >> 2] = Math_fround($17_1 * Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))) + $11_1) * $25_1) - $6_1)) + $4;
     }
     $5 = $5 + 1 | 0;
     $7_1 = $7_1 + 4 | 0;
     if (($7_1 | 0) != 2044) {
      continue
     }
     break;
    };
    $9_1 = $9_1 + 2052 | 0;
    $12_1 = $12_1 + 1 | 0;
    if (($12_1 | 0) != 512) {
     continue
    }
    break;
   };
  }
  $35(12158688, 1052676);
  if (!($41 <= Math_fround(0.0))) {
   $2_1 = Math_fround(HEAPF32[273603] * (HEAP32[273604] ? Math_fround(26.0e3) : Math_fround(42.0e3)));
   block8 : {
    if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
     $23_1 = ~~$2_1;
     break block8;
    }
    $23_1 = -2147483648;
   }
   if (($23_1 | 0) > 0) {
    $2_1 = Math_fround(Math_fround(Math_fround(Math_fround($37_1 * Math_fround(3.7699999809265137)) + Math_fround($35_1 * Math_fround(7.309999942779541))) + $29_1) * Math_fround(1.0e5));
    block11 : {
     if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
      $3 = ~~$2_1;
      break block11;
     }
     $3 = -2147483648;
    }
    $19_1 = $3 ? $3 : 7;
    $33_1 = $18_1 >>> 0 < 3 ? Math_fround(.3100000023841858) : Math_fround(.5499999523162842);
    $18_1 = 0;
    while (1) {
     $3 = $19_1 ^ $19_1 << 13;
     $3 = $3 >>> 17 ^ $3;
     $3 = $3 << 5 ^ $3;
     $7_1 = $3 << 13 ^ $3;
     $7_1 = $7_1 >>> 17 ^ $7_1;
     $19_1 = $7_1 << 5 ^ $7_1;
     $2_1 = Math_fround(Math_fround(Math_fround($3 >>> 0) * Math_fround(1.1734664440155029e-07)) + Math_fround(4.0));
     block12 : {
      if ($2_1 > Math_fround(507.989990234375)) {
       break block12
      }
      $4 = Math_fround(Math_fround(Math_fround($19_1 >>> 0) * Math_fround(1.1734664440155029e-07)) + Math_fround(4.0));
      if ($4 > Math_fround(507.989990234375)) {
       break block12
      }
      $38 = Math_fround(1.0);
      $24_1 = Math_fround(.20000000298023224);
      $39_1 = Math_fround(0.0);
      $9_1 = 64;
      $16_1 = Math_fround(0.0);
      $26_1 = Math_fround(0.0);
      while (1) {
       $6_1 = Math_fround($2_1 - Math_fround(Math_trunc($2_1)));
       $8_1 = Math_fround(Math_fround(1.0) - $6_1);
       $20_1 = Math_fround($4 - Math_fround(Math_trunc($4)));
       $36_1 = Math_fround(Math_fround(1.0) - $20_1);
       $7_1 = Math_imul(Math_fround(Math_abs($4)) < Math_fround(2147483648.0) ? ~~$4 : -2147483648, 513) + (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0) ? ~~$2_1 : -2147483648) << 2;
       $11_1 = HEAPF32[$7_1 + 3221188 >> 2];
       $15_1 = HEAPF32[$7_1 + 3223240 >> 2];
       $3 = $7_1 + 3221184 | 0;
       $10_1 = HEAPF32[$3 >> 2];
       $21_1 = HEAPF32[$7_1 + 3223236 >> 2];
       $17_1 = Math_fround(Math_fround($16_1 * Math_fround(.25)) + Math_fround(Math_fround(Math_fround(Math_fround($11_1 - $15_1) * $6_1) + Math_fround(Math_fround($10_1 - $21_1) * $8_1)) * Math_fround(.75)));
       $25_1 = Math_fround(Math_fround($39_1 * Math_fround(.25)) + Math_fround(Math_fround(Math_fround(Math_fround($21_1 - $15_1) * $20_1) + Math_fround(Math_fround($10_1 - $11_1) * $36_1)) * Math_fround(.75)));
       $16_1 = Math_fround(Math_sqrt(Math_fround(Math_fround($17_1 * $17_1) + Math_fround($25_1 * $25_1))));
       if ($16_1 < Math_fround(9.999999974752427e-07)) {
        break block12
       }
       $39_1 = Math_fround($25_1 / $16_1);
       $2_1 = Math_fround($39_1 + $2_1);
       if ($2_1 < Math_fround(3.0)) {
        break block12
       }
       $16_1 = Math_fround($17_1 / $16_1);
       $4 = Math_fround($16_1 + $4);
       if ($4 < Math_fround(3.0)) {
        break block12
       }
       if ($2_1 > Math_fround(508.0)) {
        break block12
       }
       if ($4 > Math_fround(508.0)) {
        break block12
       }
       $5 = Math_imul(Math_fround(Math_abs($4)) < Math_fround(2147483648.0) ? ~~$4 : -2147483648, 2052) + ((Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0) ? ~~$2_1 : -2147483648) << 2) | 0;
       $25_1 = Math_fround($2_1 - Math_fround(Math_trunc($2_1)));
       $34_1 = Math_fround(Math_fround(1.0) - $25_1);
       $28_1 = Math_fround(HEAPF32[$5 + 3223236 >> 2] * $34_1);
       $34_1 = Math_fround(Math_fround(HEAPF32[$5 + 3221188 >> 2] * $25_1) + Math_fround(HEAPF32[$5 + 3221184 >> 2] * $34_1));
       $25_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($28_1 - $34_1) + Math_fround(HEAPF32[$5 + 3223240 >> 2] * $25_1)) * Math_fround($4 - Math_fround(Math_trunc($4)))) + $34_1) - Math_fround(Math_fround(Math_fround(Math_fround($15_1 * $6_1) + Math_fround($21_1 * $8_1)) * $20_1) + Math_fround(Math_fround(Math_fround($11_1 * $6_1) + Math_fround($10_1 * $8_1)) * $36_1)));
       $42 = Math_fround(-$25_1);
       $17_1 = Math_fround(Math_fround(Math_fround($24_1 * Math_fround(3.4000000953674316)) * $38) * Math_fround(Math_max($42, Math_fround(.001500000013038516))));
       block25 : {
        if (!(!($17_1 < $26_1) & $25_1 <= Math_fround(0.0))) {
         $17_1 = $25_1 <= Math_fround(0.0) ? Math_fround(Math_fround($26_1 - $17_1) * Math_fround(.2199999988079071)) : Math_fround(Math_min($25_1, $26_1));
         $6_1 = Math_fround($17_1 * $6_1);
         HEAPF32[$3 + 2056 >> 2] = Math_fround($6_1 * $20_1) + $15_1;
         $15_1 = Math_fround($17_1 * $8_1);
         HEAPF32[$3 + 2052 >> 2] = Math_fround($15_1 * $20_1) + $21_1;
         HEAPF32[$3 + 4 >> 2] = Math_fround($6_1 * $36_1) + $11_1;
         HEAPF32[$3 >> 2] = Math_fround($15_1 * $36_1) + $10_1;
         $3 = $7_1 + 12158688 | 0;
         HEAPF32[$3 >> 2] = HEAPF32[$3 >> 2] + $17_1;
         $26_1 = Math_fround($26_1 - $17_1);
         break block25;
        }
        $6_1 = Math_fround(Math_fround(Math_min($42, Math_fround(Math_fround($17_1 - $26_1) * Math_fround(.30000001192092896)))) * ($25_1 < Math_fround(-.34375) ? $33_1 : Math_fround(1.0)));
        HEAPF32[$3 >> 2] = $10_1 + Math_fround($6_1 * Math_fround(-.25));
        $5 = $3 - 4 | 0;
        $10_1 = Math_fround($6_1 * Math_fround(.125));
        HEAPF32[$5 >> 2] = HEAPF32[$5 >> 2] - $10_1;
        HEAPF32[$3 + 4 >> 2] = $11_1 - $10_1;
        $5 = $3 - 2052 | 0;
        HEAPF32[$5 >> 2] = HEAPF32[$5 >> 2] - $10_1;
        HEAPF32[$3 + 2052 >> 2] = $21_1 - $10_1;
        $5 = $3 - 2056 | 0;
        $11_1 = Math_fround($6_1 * Math_fround(.0625));
        HEAPF32[$5 >> 2] = HEAPF32[$5 >> 2] - $11_1;
        $5 = $3 - 2048 | 0;
        HEAPF32[$5 >> 2] = HEAPF32[$5 >> 2] - $11_1;
        HEAPF32[$3 + 2048 >> 2] = HEAPF32[$3 + 2048 >> 2] - $11_1;
        HEAPF32[$3 + 2056 >> 2] = $15_1 - $11_1;
        $3 = $7_1 + 12158688 | 0;
        HEAPF32[$3 >> 2] = Math_max(Math_fround(HEAPF32[$3 >> 2] - $6_1), Math_fround(0.0));
        $26_1 = Math_fround($6_1 + $26_1);
       }
       $24_1 = Math_fround(Math_sqrt(Math_fround(Math_max(Math_fround(Math_fround(Math_fround($24_1 * $24_1) * Math_fround(.800000011920929)) + Math_fround($25_1 * Math_fround(-3.0))), Math_fround(0.0)))));
       $38 = Math_fround($38 * Math_fround(.9819999933242798));
       $9_1 = $9_1 - 1 | 0;
       if ($9_1) {
        continue
       }
       break;
      };
     }
     $18_1 = $18_1 + 1 | 0;
     if (($23_1 | 0) != ($18_1 | 0)) {
      continue
     }
     break;
    };
   }
   $12_1 = 0;
   while (1) {
    $9_1 = 1;
    $5 = 3221184;
    while (1) {
     $7_1 = 0;
     while (1) {
      $3 = $5 + $7_1 | 0;
      $4 = HEAPF32[$3 + 2052 >> 2];
      $6_1 = HEAPF32[$3 + 2060 >> 2];
      $11_1 = HEAPF32[$3 + 4 >> 2];
      $15_1 = HEAPF32[$3 + 4108 >> 2];
      $10_1 = HEAPF32[$3 >> 2];
      $21_1 = HEAPF32[$3 + 8 >> 2];
      $20_1 = HEAPF32[$3 + 4104 >> 2];
      $24_1 = HEAPF32[$3 + 4112 >> 2];
      $2_1 = Math_fround(Math_max(Math_fround(Math_max(Math_fround(Math_max(Math_fround(Math_max(Math_fround(Math_max(Math_fround(Math_max(Math_fround(Math_max($4, $6_1)), $11_1)), $15_1)), $10_1)), $21_1)), $20_1)), $24_1));
      $3 = $3 + 2056 | 0;
      $26_1 = HEAPF32[$3 >> 2];
      $4 = Math_fround(Math_min($24_1, Math_fround(Math_min($20_1, Math_fround(Math_min($21_1, Math_fround(Math_min($10_1, Math_fround(Math_min($15_1, Math_fround(Math_min($11_1, Math_fround(Math_min($4, $6_1))))))))))))));
      block28 : {
       block27 : {
        if (!($26_1 >= Math_fround($4 + Math_fround(.009999999776482582)))) {
         $2_1 = Math_fround(Math_fround(Math_fround($2_1 - $4) * Math_fround(.30000001192092896)) + $4);
         break block27;
        }
        if (Math_fround($2_1 + Math_fround(-.009999999776482582)) >= $26_1) {
         break block28
        }
        $2_1 = Math_fround($2_1 + Math_fround(Math_fround($4 - $2_1) * Math_fround(.30000001192092896)));
       }
       HEAPF32[$3 >> 2] = $2_1;
      }
      $7_1 = $7_1 + 4 | 0;
      if (($7_1 | 0) != 2044) {
       continue
      }
      break;
     };
     $5 = $5 + 2052 | 0;
     $9_1 = $9_1 + 1 | 0;
     if (($9_1 | 0) != 512) {
      continue
     }
     break;
    };
    $12_1 = $12_1 + 1 | 0;
    if (($12_1 | 0) != 4) {
     continue
    }
    break;
   };
   $15($36(13211376, 3221184, 1052676), 513);
   $3 = -1052676;
   while (1) {
    $7_1 = $3 + 4273860 | 0;
    $6_1 = HEAPF32[$7_1 >> 2];
    $2_1 = Math_fround(HEAPF32[$3 + 14264052 >> 2] - $6_1);
    if (!($2_1 <= Math_fround(0.0))) {
     $4 = Math_fround(Math_fround($2_1 * Math_fround(-1.3333333730697632)) + Math_fround(1.4666666984558105));
     $4 = $4 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($4, Math_fround(1.0)));
     HEAPF32[$7_1 >> 2] = Math_fround(Math_fround(Math_fround($4 * $4) * Math_fround($2_1 * Math_fround(.9200000166893005))) * Math_fround(Math_fround(3.0) - Math_fround($4 + $4))) + $6_1;
    }
    $3 = $3 + 4 | 0;
    if ($3) {
     continue
    }
    break;
   };
   $32();
   $32();
  }
  block31 : {
   if (($31_1 | 0) == 5) {
    $33(Math_fround(.6200000047683716), 6);
    break block31;
   }
   $33(HEAP32[273600] == 8 ? Math_fround(.8999999761581421) : Math_fround(2.5999999046325684), 3);
  }
  $3 = -1052676;
  while (1) {
   $9_1 = $3 + 4273860 | 0;
   $2_1 = HEAPF32[$3 + 9162260 >> 2];
   if ($2_1 < Math_fround(1.0)) {
    $4 = HEAPF32[$3 + 11334324 >> 2];
    $4 = Math_fround(Math_fround(Math_fround(HEAPF32[$3 + 4273860 >> 2] - $4) * $2_1) + $4);
   } else {
    $4 = HEAPF32[$3 + 4273860 >> 2]
   }
   HEAPF32[$9_1 >> 2] = $4;
   $3 = $3 + 4 | 0;
   if ($3) {
    continue
   }
   break;
  };
  $3 = 0;
  $7_1 = 9183464;
  while (1) {
   $36($7_1 - 4232 | 0, $3 + 3221184 | 0, 2052);
   $36($7_1 - 2116 | 0, $3 + 3223236 | 0, 2052);
   $7_1 = $36($7_1, $3 + 3225288 | 0, 2052) + 6348 | 0;
   $3 = $3 + 6156 | 0;
   if (($3 | 0) != 1052676) {
    continue
   }
   break;
  };
  $9_1 = 0;
  while (1) {
   $2_1 = Math_fround($45 + Math_fround(Math_fround($44 << 2 >>> 0) * Math_fround(.3125)));
   $4 = Math_fround($2_1 * Math_fround(.5));
   $11_1 = Math_fround(Math_floor($4));
   $6_1 = Math_fround($2_1 * Math_fround(.17000000178813934));
   $15_1 = Math_fround(Math_floor($6_1));
   $3 = Math_fround(Math_abs($11_1)) < Math_fround(2147483648.0) ? ~~$11_1 : -2147483648;
   $10_1 = Math_fround($4 - $11_1);
   $11_1 = Math_fround(Math_fround($10_1 * Math_fround(6.0)) + Math_fround(-15.0));
   $21_1 = Math_fround($6_1 - $15_1);
   $26_1 = Math_fround(Math_fround($21_1 * Math_fround(6.0)) + Math_fround(-15.0));
   $6_1 = Math_fround($6_1 + $29_1);
   $8_1 = $6_1;
   $6_1 = Math_fround(Math_floor($6_1));
   $20_1 = Math_fround($8_1 - $6_1);
   $25_1 = Math_fround(Math_fround($20_1 * Math_fround(6.0)) + Math_fround(-15.0));
   $4 = Math_fround($4 + $29_1);
   $8_1 = $4;
   $4 = Math_fround(Math_floor($4));
   $24_1 = Math_fround($8_1 - $4);
   $8_1 = Math_fround(Math_fround($24_1 * Math_fround(6.0)) + Math_fround(-15.0));
   $43_1 = Math_fround(Math_fround(Math_fround($10_1 * $10_1) * $10_1) * Math_fround(Math_fround($11_1 * $10_1) + Math_fround(10.0)));
   $46_1 = Math_fround(Math_fround(Math_fround($21_1 * $21_1) * $21_1) * Math_fround(Math_fround($26_1 * $21_1) + Math_fround(10.0)));
   $50 = Math_fround(Math_fround(Math_fround($20_1 * $20_1) * $20_1) * Math_fround(Math_fround($25_1 * $20_1) + Math_fround(10.0)));
   $51 = Math_fround(Math_fround(Math_fround($24_1 * $24_1) * $24_1) * Math_fround(Math_fround($8_1 * $24_1) + Math_fround(10.0)));
   $25_1 = Math_fround($10_1 + Math_fround(-1.0));
   $8_1 = Math_fround($21_1 + Math_fround(-1.0));
   $17_1 = Math_fround($20_1 + Math_fround(-1.0));
   $16_1 = Math_fround($24_1 + Math_fround(-1.0));
   $38 = Math_fround($2_1 * Math_fround(.03500000014901161));
   $36_1 = Math_fround($2_1 * Math_fround(.056699998676776886));
   $39_1 = Math_fround(Math_fround($2_1 * Math_fround(.04129999876022339)) + Math_fround(3.0999999046325684));
   $26_1 = Math_fround(Math_fround($2_1 * Math_fround(.10999999940395355)) + $29_1);
   $42 = Math_fround($26_1 * Math_fround(1.6200000047683716));
   $34_1 = Math_fround(Math_fround($26_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684));
   $12_1 = Math_imul($3, 668265263);
   $23_1 = $12_1 + 668265263 | 0;
   $19_1 = Math_imul(Math_fround(Math_abs($15_1)) < Math_fround(2147483648.0) ? ~~$15_1 : -2147483648, 668265263);
   $27_1 = $19_1 + 668265263 | 0;
   $18_1 = Math_imul(Math_fround(Math_abs($6_1)) < Math_fround(2147483648.0) ? ~~$6_1 : -2147483648, 668265263);
   $32_1 = $18_1 + 668265263 | 0;
   $30_1 = Math_imul(Math_fround(Math_abs($4)) < Math_fround(2147483648.0) ? ~~$4 : -2147483648, 668265263);
   $47 = $30_1 + 668265263 | 0;
   $3 = 0;
   while (1) {
    $2_1 = Math_fround($40_1 + Math_fround(Math_fround($3 >>> 0) * Math_fround(.3125)));
    $4 = Math_fround(Math_fround($2_1 * Math_fround(.03500000014901161)) + $29_1);
    $28_1 = $4;
    $6_1 = Math_fround($39_1 + Math_fround($4 * Math_fround(1.6200000047683716)));
    $49 = $6_1;
    $4 = Math_fround(Math_fround(Math_fround($4 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + $36_1);
    $11_1 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716)));
    $6_1 = Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126)));
    $12($14_1 + 32 | 0, $28_1, $49, $11_1, Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($11_1 * Math_fround(1.6200000047683716))), $38, $4, $6_1, Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($11_1 * Math_fround(-1.1799999475479126))));
    $7_1 = $3 + $9_1 | 0;
    HEAPF32[$7_1 + 14264064 >> 2] = Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$14_1 + 36 >> 2] * Math_fround(.5)) + HEAPF32[$14_1 + 32 >> 2]) + Math_fround(HEAPF32[$14_1 + 40 >> 2] * Math_fround(.25))) + Math_fround(HEAPF32[$14_1 + 44 >> 2] * Math_fround(.125))) * Math_fround(.6666666865348816);
    $4 = Math_fround($34_1 + Math_fround($2_1 * Math_fround(.17820000648498535)));
    $28_1 = $4;
    $6_1 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(-.1297999918460846)) + Math_fround(7.300000190734863)) + $42);
    $11_1 = Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($4 * Math_fround(1.6200000047683716)));
    $4 = Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($4 * Math_fround(-1.1799999475479126)));
    $12($14_1 + 16 | 0, Math_fround($2_1 * Math_fround(.10999999940395355)), $28_1, $11_1, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($11_1 * Math_fround(1.6200000047683716))), $26_1, $6_1, $4, Math_fround(Math_fround(Math_fround($4 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($11_1 * Math_fround(-1.1799999475479126))));
    HEAPF32[$7_1 + 14470032 >> 2] = Math_fround(Math_fround(HEAPF32[$14_1 + 20 >> 2] * Math_fround(.5)) + HEAPF32[$14_1 + 16 >> 2]) * Math_fround(.8333333134651184);
    if (!($41 <= Math_fround(0.0))) {
     $6_1 = Math_fround($2_1 * Math_fround(.5));
     $15_1 = Math_fround(Math_floor($6_1));
     $4 = Math_fround($6_1 - $15_1);
     $11_1 = Math_fround(Math_fround(Math_fround($4 * $4) * $4) * Math_fround(Math_fround(Math_fround(Math_fround($4 * Math_fround(6.0)) + Math_fround(-15.0)) * $4) + Math_fround(10.0)));
     $5 = Math_imul(Math_fround(Math_abs($15_1)) < Math_fround(2147483648.0) ? ~~$15_1 : -2147483648, 374761393);
     $13 = $47 + $5 | 0;
     $13 = Math_imul($13 >>> 13 ^ $13, 1274126177);
     $13 = (($13 >>> 16 ^ $13) & 255) << 2;
     $15_1 = Math_fround(Math_fround(HEAPF32[$13 + 1091328 >> 2] * $16_1) + Math_fround(HEAPF32[$13 + 1090304 >> 2] * $4));
     $13 = $5 + 374761393 | 0;
     $22_1 = $30_1 + $13 | 0;
     $22_1 = Math_imul($22_1 >>> 13 ^ $22_1, 1274126177);
     $22_1 = (($22_1 >>> 16 ^ $22_1) & 255) << 2;
     $33_1 = Math_fround($4 + Math_fround(-1.0));
     $5 = $5 + $30_1 | 0;
     $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
     $5 = (($5 >>> 16 ^ $5) & 255) << 2;
     $4 = Math_fround(Math_fround(HEAPF32[$5 + 1091328 >> 2] * $24_1) + Math_fround(HEAPF32[$5 + 1090304 >> 2] * $4));
     $4 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$22_1 + 1090304 >> 2] * $33_1) - $4) + Math_fround(HEAPF32[$22_1 + 1091328 >> 2] * $24_1)) * $11_1) + $4);
     $5 = $13 + $47 | 0;
     $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
     $5 = (($5 >>> 16 ^ $5) & 255) << 2;
     $15_1 = Math_fround(Math_fround(Math_fround($51 * Math_fround(Math_fround($15_1 - $4) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$5 + 1090304 >> 2] * $33_1) - $15_1) + Math_fround(HEAPF32[$5 + 1091328 >> 2] * $16_1)) * $11_1))) + $4) * Math_fround(2.169999837875366));
     $33_1 = Math_fround($2_1 * Math_fround(.17000000178813934));
     $2_1 = Math_fround($33_1 + $29_1);
     $11_1 = Math_fround(Math_floor($2_1));
     $2_1 = Math_fround($2_1 - $11_1);
     $4 = Math_fround(Math_fround(Math_fround($2_1 * $2_1) * $2_1) * Math_fround(Math_fround(Math_fround(Math_fround($2_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $2_1) + Math_fround(10.0)));
     $5 = Math_imul(Math_fround(Math_abs($11_1)) < Math_fround(2147483648.0) ? ~~$11_1 : -2147483648, 374761393);
     $13 = $27_1 + $5 | 0;
     $13 = Math_imul($13 >>> 13 ^ $13, 1274126177);
     $13 = (($13 >>> 16 ^ $13) & 255) << 2;
     $11_1 = Math_fround(Math_fround(HEAPF32[$13 + 1091328 >> 2] * $8_1) + Math_fround(HEAPF32[$13 + 1090304 >> 2] * $2_1));
     $13 = $5 + 374761393 | 0;
     $22_1 = $19_1 + $13 | 0;
     $22_1 = Math_imul($22_1 >>> 13 ^ $22_1, 1274126177);
     $22_1 = (($22_1 >>> 16 ^ $22_1) & 255) << 2;
     $48 = Math_fround($2_1 + Math_fround(-1.0));
     $5 = $5 + $19_1 | 0;
     $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
     $5 = (($5 >>> 16 ^ $5) & 255) << 2;
     $2_1 = Math_fround(Math_fround(HEAPF32[$5 + 1091328 >> 2] * $21_1) + Math_fround(HEAPF32[$5 + 1090304 >> 2] * $2_1));
     $2_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$22_1 + 1090304 >> 2] * $48) - $2_1) + Math_fround(HEAPF32[$22_1 + 1091328 >> 2] * $21_1)) * $4) + $2_1);
     $5 = $13 + $27_1 | 0;
     $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
     $5 = (($5 >>> 16 ^ $5) & 255) << 2;
     HEAPF32[$7_1 + 14332720 >> 2] = $15_1 + Math_fround(Math_fround(Math_fround($46_1 * Math_fround(Math_fround($11_1 - $2_1) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$5 + 1090304 >> 2] * $48) - $11_1) + Math_fround(HEAPF32[$5 + 1091328 >> 2] * $8_1)) * $4))) + $2_1) * Math_fround(4.960000038146973));
     $2_1 = Math_fround($33_1 + Math_fround(40.0));
     $11_1 = Math_fround(Math_floor($2_1));
     $2_1 = Math_fround($2_1 - $11_1);
     $4 = Math_fround(Math_fround(Math_fround($2_1 * $2_1) * $2_1) * Math_fround(Math_fround(Math_fround(Math_fround($2_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $2_1) + Math_fround(10.0)));
     $5 = Math_imul(Math_fround(Math_abs($11_1)) < Math_fround(2147483648.0) ? ~~$11_1 : -2147483648, 374761393);
     $13 = $32_1 + $5 | 0;
     $13 = Math_imul($13 >>> 13 ^ $13, 1274126177);
     $13 = (($13 >>> 16 ^ $13) & 255) << 2;
     $11_1 = Math_fround(Math_fround(HEAPF32[$13 + 1091328 >> 2] * $17_1) + Math_fround(HEAPF32[$13 + 1090304 >> 2] * $2_1));
     $13 = $5 + 374761393 | 0;
     $22_1 = $18_1 + $13 | 0;
     $22_1 = Math_imul($22_1 >>> 13 ^ $22_1, 1274126177);
     $22_1 = (($22_1 >>> 16 ^ $22_1) & 255) << 2;
     $15_1 = Math_fround($2_1 + Math_fround(-1.0));
     $5 = $5 + $18_1 | 0;
     $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
     $5 = (($5 >>> 16 ^ $5) & 255) << 2;
     $2_1 = Math_fround(Math_fround(HEAPF32[$5 + 1091328 >> 2] * $20_1) + Math_fround(HEAPF32[$5 + 1090304 >> 2] * $2_1));
     $2_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$22_1 + 1090304 >> 2] * $15_1) - $2_1) + Math_fround(HEAPF32[$22_1 + 1091328 >> 2] * $20_1)) * $4) + $2_1);
     $5 = $13 + $32_1 | 0;
     $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
     $5 = (($5 >>> 16 ^ $5) & 255) << 2;
     $11_1 = Math_fround(Math_fround(Math_fround($50 * Math_fround(Math_fround($11_1 - $2_1) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$5 + 1090304 >> 2] * $15_1) - $11_1) + Math_fround(HEAPF32[$5 + 1091328 >> 2] * $17_1)) * $4))) + $2_1) * Math_fround(4.960000038146973));
     $2_1 = Math_fround($6_1 + Math_fround(9.0));
     $6_1 = Math_fround(Math_floor($2_1));
     $2_1 = Math_fround($2_1 - $6_1);
     $4 = Math_fround(Math_fround(Math_fround($2_1 * $2_1) * $2_1) * Math_fround(Math_fround(Math_fround(Math_fround($2_1 * Math_fround(6.0)) + Math_fround(-15.0)) * $2_1) + Math_fround(10.0)));
     $22_1 = $7_1 + 14401376 | 0;
     $7_1 = Math_imul(Math_fround(Math_abs($6_1)) < Math_fround(2147483648.0) ? ~~$6_1 : -2147483648, 374761393);
     $5 = $23_1 + $7_1 | 0;
     $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
     $5 = (($5 >>> 16 ^ $5) & 255) << 2;
     $6_1 = Math_fround(Math_fround(HEAPF32[$5 + 1091328 >> 2] * $25_1) + Math_fround(HEAPF32[$5 + 1090304 >> 2] * $2_1));
     $5 = $7_1 + 374761393 | 0;
     $13 = $12_1 + $5 | 0;
     $13 = Math_imul($13 >>> 13 ^ $13, 1274126177);
     $13 = (($13 >>> 16 ^ $13) & 255) << 2;
     $15_1 = Math_fround($2_1 + Math_fround(-1.0));
     $7_1 = $7_1 + $12_1 | 0;
     $7_1 = Math_imul($7_1 >>> 13 ^ $7_1, 1274126177);
     $7_1 = (($7_1 >>> 16 ^ $7_1) & 255) << 2;
     $2_1 = Math_fround(Math_fround(HEAPF32[$7_1 + 1091328 >> 2] * $10_1) + Math_fround(HEAPF32[$7_1 + 1090304 >> 2] * $2_1));
     $2_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$13 + 1090304 >> 2] * $15_1) - $2_1) + Math_fround(HEAPF32[$13 + 1091328 >> 2] * $10_1)) * $4) + $2_1);
     $7_1 = $5 + $23_1 | 0;
     $7_1 = Math_imul($7_1 >>> 13 ^ $7_1, 1274126177);
     $7_1 = (($7_1 >>> 16 ^ $7_1) & 255) << 2;
     HEAPF32[$22_1 >> 2] = Math_fround(Math_fround(Math_fround($43_1 * Math_fround(Math_fround($6_1 - $2_1) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$7_1 + 1090304 >> 2] * $15_1) - $6_1) + Math_fround(HEAPF32[$7_1 + 1091328 >> 2] * $25_1)) * $4))) + $2_1) * Math_fround(2.169999837875366)) + $11_1;
    }
    $3 = $3 + 4 | 0;
    if (($3 | 0) != 524) {
     continue
    }
    break;
   };
   $9_1 = $9_1 + 524 | 0;
   $44 = $44 + 1 | 0;
   if (($44 | 0) != 131) {
    continue
   }
   break;
  };
  $25_1 = Math_fround($37_1 * Math_fround(512.0));
  $24_1 = Math_fround($35_1 * Math_fround(512.0));
  $12_1 = 0;
  $26_1 = HEAPF32[273605];
  $15_1 = Math_fround($26_1 + Math_fround(-.25));
  $19_1 = 9162272;
  $18_1 = ($31_1 | 0) == 5;
  $23_1 = 0;
  while (1) {
   $2_1 = Math_fround($25_1 + Math_fround($23_1 >>> 0));
   $10_1 = Math_fround($2_1 * Math_fround(.07000000029802322));
   $21_1 = Math_fround($2_1 * Math_fround(.11339999735355377));
   $20_1 = Math_fround(Math_fround($2_1 * Math_fround(.08259999752044678)) + Math_fround(3.0999999046325684));
   $7_1 = 0;
   $9_1 = 0;
   while (1) {
    $5 = $7_1 + $12_1 | 0;
    $3 = $7_1 + $19_1 | 0;
    $2_1 = Math_fround(HEAPF32[$3 + 21192 >> 2] - HEAPF32[$3 + 12728 >> 2]);
    $4 = Math_fround($2_1 * $2_1);
    $2_1 = Math_fround(HEAPF32[$3 + 16968 >> 2] - HEAPF32[$3 + 16952 >> 2]);
    $4 = Math_fround(Math_fround(Math_sqrt(Math_fround($4 + Math_fround($2_1 * $2_1)))) * Math_fround(.800000011920929));
    HEAPF32[$5 + 14538688 >> 2] = $4;
    HEAPF32[$5 + 15591376 >> 2] = HEAPF32[$5 + 3221184 >> 2] + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$3 + 16988 >> 2] + HEAPF32[$3 + 16932 >> 2]) + HEAPF32[$3 + 2148 >> 2]) + HEAPF32[$3 + 31772 >> 2]) * Math_fround(-.25));
    $2_1 = Math_fround(0.0);
    block51 : {
     if ($18_1) {
      break block51
     }
     if ($4 < $15_1) {
      break block51
     }
     $2_1 = Math_fround(Math_fround(Math_fround($24_1 + Math_fround($9_1 >>> 0)) * Math_fround(.07000000029802322)) + $29_1);
     $8_1 = $2_1;
     $6_1 = Math_fround($20_1 + Math_fround($2_1 * Math_fround(1.6200000047683716)));
     $16_1 = $6_1;
     $2_1 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(-1.1799999475479126)) + Math_fround(7.300000190734863)) + $21_1);
     $11_1 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($6_1 * Math_fround(1.6200000047683716)));
     $6_1 = Math_fround(Math_fround(Math_fround($2_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($6_1 * Math_fround(-1.1799999475479126)));
     $12($14_1, $8_1, $16_1, $11_1, Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.1799999475479126)) + Math_fround(3.0999999046325684)) + Math_fround($11_1 * Math_fround(1.6200000047683716))), $10_1, $2_1, $6_1, Math_fround(Math_fround(Math_fround($6_1 * Math_fround(1.6200000047683716)) + Math_fround(7.300000190734863)) + Math_fround($11_1 * Math_fround(-1.1799999475479126))));
     $2_1 = Math_fround(Math_fround(Math_fround($4 - $26_1) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$14_1 + 4 >> 2] * Math_fround(.5)) + HEAPF32[$14_1 >> 2]) + Math_fround(HEAPF32[$14_1 + 8 >> 2] * Math_fround(.25))) * Math_fround(.11428571492433548))) * Math_fround(2.3809523582458496));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $2_1 = Math_fround(Math_fround($2_1 * $2_1) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1)));
    }
    HEAPF32[$5 + 16644064 >> 2] = $2_1;
    $9_1 = $9_1 + 1 | 0;
    $7_1 = $7_1 + 4 | 0;
    if (($7_1 | 0) != 2052) {
     continue
    }
    break;
   };
   $19_1 = $19_1 + 2116 | 0;
   $12_1 = $12_1 + 2052 | 0;
   $23_1 = $23_1 + 1 | 0;
   if (($23_1 | 0) != 513) {
    continue
   }
   break;
  };
  $3 = $36(17696752, 16644064, 1052676);
  $34($3, 10);
  $34($3, 10);
  $38 = Math_fround(HEAPF32[273611] * Math_fround(1.2254902685526758e-04));
  $46_1 = HEAPF32[273607];
  $48 = Math_fround($46_1 * Math_fround(.800000011920929));
  $36_1 = HEAPF32[273612];
  $39_1 = HEAPF32[273609];
  $42 = HEAPF32[273608];
  $34_1 = HEAPF32[273606];
  $47 = HEAP32[273600] != 6;
  $31_1 = 0;
  while (1) {
   $4 = Math_fround($31_1 >>> 0);
   $2_1 = Math_fround(Math_min(Math_fround($4 * Math_fround(.25)), Math_fround(129.99899291992188)));
   $6_1 = Math_fround(Math_trunc($2_1));
   $24_1 = Math_fround($2_1 - $6_1);
   $23_1 = Math_imul($31_1, 513);
   $27_1 = Math_imul($31_1, 2116) + 9179200 | 0;
   $33_1 = Math_fround(Math_fround($4 * Math_fround(.5)) + Math_fround(32.0));
   $3 = Math_imul(Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0) ? ~~$2_1 : -2147483648, 524);
   $13 = $3 + 18749440 | 0;
   $22_1 = $3 + 14401376 | 0;
   $44 = $3 + 14332720 | 0;
   $32_1 = $3 + 14470032 | 0;
   $30_1 = $3 + 14264064 | 0;
   $12_1 = 0;
   while (1) {
    $8_1 = Math_fround($12_1 >>> 0);
    $2_1 = Math_fround(Math_min(Math_fround($8_1 * Math_fround(.25)), Math_fround(129.99899291992188)));
    $4 = Math_fround($2_1 - Math_fround(Math_trunc($2_1)));
    $6_1 = Math_fround(Math_fround(1.0) - $4);
    $19_1 = (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0) ? ~~$2_1 : -2147483648) << 2;
    $3 = $19_1 + $32_1 | 0;
    $2_1 = Math_fround(Math_fround(HEAPF32[$3 + 4 >> 2] * $4) + Math_fround(HEAPF32[$3 >> 2] * $6_1));
    $11_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$3 + 524 >> 2] * $6_1) - $2_1) + Math_fround(HEAPF32[$3 + 528 >> 2] * $4)) * $24_1) + $2_1);
    $3 = $19_1 + $30_1 | 0;
    $2_1 = Math_fround(Math_fround(HEAPF32[$3 + 4 >> 2] * $4) + Math_fround(HEAPF32[$3 >> 2] * $6_1));
    $21_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$3 + 524 >> 2] * $6_1) - $2_1) + Math_fround(HEAPF32[$3 + 528 >> 2] * $4)) * $24_1) + $2_1);
    $18_1 = $12_1 + $23_1 | 0;
    $9_1 = $18_1 << 2;
    $20_1 = HEAPF32[$9_1 + 15591376 >> 2];
    $2_1 = Math_fround($20_1 + $20_1);
    $26_1 = HEAPF32[$9_1 + 3221184 >> 2];
    $25_1 = HEAPF32[$9_1 + 16644064 >> 2];
    $15_1 = HEAPF32[$9_1 + 14538688 >> 2];
    $10_1 = Math_fround(0.0);
    if (!($41 <= Math_fround(0.0))) {
     $17_1 = Math_fround(0.0);
     $3 = $19_1 + $44 | 0;
     $10_1 = Math_fround(Math_fround(HEAPF32[$3 + 4 >> 2] * $4) + Math_fround(HEAPF32[$3 >> 2] * $6_1));
     $10_1 = Math_fround(Math_fround(Math_fround(Math_fround($8_1 * Math_fround(.5)) + Math_fround(32.0)) + $10_1) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$3 + 524 >> 2] * $6_1) - $10_1) + Math_fround(HEAPF32[$3 + 528 >> 2] * $4)) * $24_1));
     $10_1 = $10_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($10_1, Math_fround(319.9989929199219)));
     $8_1 = Math_fround(Math_trunc($10_1));
     $7_1 = (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0) ? ~~$10_1 : -2147483648) << 2;
     __inlined_func$42$19 : {
      block2 : {
       $10_1 = Math_fround($10_1 - $8_1);
       $16_1 = Math_fround(Math_fround(1.0) - $10_1);
       $3 = $19_1 + $22_1 | 0;
       $8_1 = Math_fround(Math_fround(HEAPF32[$3 + 4 >> 2] * $4) + Math_fround(HEAPF32[$3 >> 2] * $6_1));
       $8_1 = Math_fround(Math_fround($33_1 + $8_1) + Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$3 + 524 >> 2] * $6_1) - $8_1) + Math_fround(HEAPF32[$3 + 528 >> 2] * $4)) * $24_1));
       $8_1 = $8_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($8_1, Math_fround(319.9989929199219)));
       block60 : {
        if (Math_fround(Math_abs($8_1)) < Math_fround(2147483648.0)) {
         $3 = ~~$8_1;
         break block60;
        }
        $3 = -2147483648;
       }
       $3 = $7_1 + Math_imul($3, 1284) | 0;
       $28_1 = Math_fround(Math_fround($16_1 * HEAPF32[$3 + 11747796 >> 2]) + Math_fround($10_1 * HEAPF32[$3 + 11747800 >> 2]));
       $10_1 = Math_fround(Math_fround($16_1 * HEAPF32[$3 + 11746512 >> 2]) + Math_fround($10_1 * HEAPF32[$3 + 11746516 >> 2]));
       $8_1 = Math_fround(Math_fround(Math_fround($28_1 - $10_1) * Math_fround($8_1 - Math_fround(Math_trunc($8_1)))) + $10_1);
       $10_1 = HEAPF32[$9_1 + 8109584 >> 2];
       $8_1 = Math_fround(Math_fround($8_1 * $10_1) + Math_fround(1.0));
       $3 = (wasm2js_scratch_store_f32($8_1), wasm2js_scratch_load_i32(2));
       block1 : {
        if (($3 | 0) < 8388608) {
         $5 = $8_1 == Math_fround(0.0);
         $16_1 = $5 ? Math_fround(-Infinity) : Math_fround(NaN);
         if ($5) {
          break block1
         }
         if (($3 | 0) < 0) {
          break block1
         }
         $3 = (wasm2js_scratch_store_f32(Math_fround($8_1 * Math_fround(33554432.0))), wasm2js_scratch_load_i32(2));
         $5 = -152;
         break block2;
        }
        $16_1 = $8_1;
        if ($3 >>> 0 > 2139095039) {
         break block1
        }
        $5 = -127;
        $16_1 = Math_fround(0.0);
        if (($3 | 0) != 1065353216) {
         break block2
        }
       }
       break __inlined_func$42$19;
      }
      $3 = $3 + 4913933 | 0;
      $37_1 = Math_fround($5 + ($3 >>> 23 | 0) | 0);
      $8_1 = Math_fround((wasm2js_scratch_store_i32(2, ($3 & 8388607) + 1060439283 | 0), wasm2js_scratch_load_f32()) + Math_fround(-1.0));
      $16_1 = Math_fround($8_1 * Math_fround($8_1 * Math_fround(.5)));
      $35_1 = (wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32(Math_fround($8_1 - $16_1)), wasm2js_scratch_load_i32(2)) & -4096), wasm2js_scratch_load_f32());
      $43_1 = Math_fround(Math_fround($8_1 - $35_1) - $16_1);
      $8_1 = Math_fround($8_1 / Math_fround($8_1 + Math_fround(2.0)));
      $28_1 = $8_1;
      $8_1 = Math_fround($8_1 * $8_1);
      $49 = $8_1;
      $8_1 = Math_fround($8_1 * $8_1);
      $8_1 = Math_fround($43_1 + Math_fround($28_1 * Math_fround($16_1 + Math_fround(Math_fround($49 * Math_fround(Math_fround($8_1 * Math_fround(.2849878668785095)) + Math_fround(.6666666269302368))) + Math_fround($8_1 * Math_fround(Math_fround($8_1 * Math_fround(.24279078841209412)) + Math_fround(.40000972151756287)))))));
      $16_1 = Math_fround(Math_fround($37_1 * Math_fround(.3010292053222656)) + Math_fround(Math_fround($35_1 * Math_fround(.434326171875)) + Math_fround(Math_fround($8_1 * Math_fround(.434326171875)) + Math_fround(Math_fround($37_1 * Math_fround(7.903415166765626e-07)) + Math_fround(Math_fround($8_1 + $35_1) * Math_fround(-3.168997136526741e-05))))));
     }
     $8_1 = Math_fround($16_1 + Math_fround($11_1 * Math_fround(.4000000059604645)));
     if (!($8_1 <= Math_fround(2.299999952316284))) {
      $17_1 = Math_fround(Math_fround(Math_fround($15_1 + Math_fround($21_1 * Math_fround(.029999999329447746))) * Math_fround(14.285714149475098)) + Math_fround(-.4285714030265808));
      $17_1 = $17_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($17_1, Math_fround(1.0)));
      $16_1 = Math_fround(Math_fround($15_1 * Math_fround(-1.6666666269302368)) + Math_fround(1.8333333730697632));
      $16_1 = $16_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($16_1, Math_fround(1.0)));
      $8_1 = Math_fround(Math_fround($8_1 * Math_fround(.8333333134651184)) + Math_fround(-1.9166666269302368));
      $8_1 = $8_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($8_1, Math_fround(1.0)));
      $43_1 = Math_fround(Math_fround($17_1 * $16_1) * $8_1);
      $17_1 = Math_fround(Math_fround(Math_fround(Math_fround($43_1 * $43_1) * Math_fround(Math_fround(Math_fround(3.0) - Math_fround($17_1 + $17_1)) * Math_fround(Math_fround(3.0) - Math_fround($16_1 + $16_1)))) * Math_fround(Math_fround(3.0) - Math_fround($8_1 + $8_1))) * $46_1);
     }
     $10_1 = Math_fround(Math_fround(Math_fround($10_1 * Math_fround(2.222222328186035)) * HEAPF32[$9_1 + 12158688 >> 2]) + Math_fround(-.111111119389534));
     $10_1 = $10_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($10_1, Math_fround(1.0)));
     $10_1 = Math_fround(Math_fround(Math_fround(Math_fround($10_1 * $10_1) * $48) * Math_fround(Math_fround(3.0) - Math_fround($10_1 + $10_1))) + $17_1);
    }
    $8_1 = Math_fround(Math_fround(-.10000000149011612) - $2_1);
    if (!$47) {
     if (!$18_1) {
      $5 = 0;
      $7_1 = 18749440;
      while (1) {
       $2_1 = Math_fround($45 + Math_fround(Math_fround($5 << 2 >>> 0) * Math_fround(.3125)));
       $3 = 0;
       while (1) {
        (wasm2js_i32$0 = $3 + $7_1 | 0, wasm2js_f32$0 = $22(Math_fround($40_1 + Math_fround(Math_fround($3 >>> 0) * Math_fround(.3125))), $2_1)), HEAPF32[wasm2js_i32$0 >> 2] = wasm2js_f32$0;
        $3 = $3 + 4 | 0;
        if (($3 | 0) != 524) {
         continue
        }
        break;
       };
       $7_1 = $7_1 + 524 | 0;
       $5 = $5 + 1 | 0;
       if (($5 | 0) != 131) {
        continue
       }
       break;
      };
     }
     $3 = $13 + $19_1 | 0;
     $2_1 = Math_fround(Math_fround(HEAPF32[$3 + 4 >> 2] * $4) + Math_fround(HEAPF32[$3 >> 2] * $6_1));
     $2_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($2_1 - Math_fround(HEAPF32[$3 + 524 >> 2] * $6_1)) - Math_fround(HEAPF32[$3 + 528 >> 2] * $4)) * $24_1) - $2_1) * Math_fround(.5)) + Math_fround(-.699999988079071));
     $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
     $10_1 = Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))) + $10_1);
    }
    HEAP8[$9_1 + 5326562 | 0] = 0;
    HEAP8[$9_1 + 5326561 | 0] = 0;
    $2_1 = $8_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($8_1, Math_fround(1.0)));
    $5 = $9_1 + 6379251 | 0;
    $4 = Math_fround($25_1 * Math_fround(255.0));
    $6_1 = $4 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($4, Math_fround(255.0)));
    block65 : {
     if ($6_1 < Math_fround(4294967296.0) & $6_1 >= Math_fround(0.0)) {
      $3 = ~~$6_1 >>> 0;
      break block65;
     }
     $3 = 0;
    }
    HEAP8[$5 | 0] = $3;
    $8_1 = Math_fround($2_1 + $2_1);
    $5 = $9_1 + 6379250 | 0;
    $4 = $10_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_fround(Math_min($10_1, Math_fround(1.0))) * Math_fround(255.0));
    $4 = $4 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($4, Math_fround(255.0)));
    block67 : {
     if ($4 < Math_fround(4294967296.0) & $4 >= Math_fround(0.0)) {
      $3 = ~~$4 >>> 0;
      break block67;
     }
     $3 = 0;
    }
    HEAP8[$5 | 0] = $3;
    $4 = Math_fround(Math_fround(Math_fround(Math_fround($11_1 * Math_fround(.30000001192092896)) + $21_1) * Math_fround(3.5714285373687744)) + Math_fround(-1.4999998807907104));
    $4 = $4 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($4, Math_fround(1.0)));
    $16_1 = Math_fround(Math_fround(Math_fround(Math_fround($4 * $4) * Math_fround(.5)) * Math_fround(Math_fround(3.0) - Math_fround($4 + $4))) * $39_1);
    $4 = Math_fround(Math_fround($20_1 * Math_fround(1.0526316165924072)) + Math_fround(-.3684210479259491));
    $4 = $4 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($4, Math_fround(1.0)));
    $10_1 = Math_fround(Math_fround($15_1 * Math_fround(2.6315789222717285)) + Math_fround(-.31578946113586426));
    $10_1 = $10_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($10_1, Math_fround(1.0)));
    $17_1 = Math_fround($4 * $10_1);
    $4 = Math_fround($16_1 + Math_fround(Math_fround(Math_fround(Math_fround($17_1 * $17_1) * Math_fround(.800000011920929)) * Math_fround(Math_fround(3.0) - Math_fround($10_1 + $10_1))) * Math_fround(Math_fround(3.0) - Math_fround($4 + $4))));
    $4 = $4 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_fround(Math_min($4, Math_fround(1.0))) * Math_fround(255.0));
    $10_1 = $4 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($4, Math_fround(255.0)));
    block69 : {
     if ($10_1 < Math_fround(4294967296.0) & $10_1 >= Math_fround(0.0)) {
      $3 = ~~$10_1 >>> 0;
      break block69;
     }
     $3 = 0;
    }
    $17_1 = Math_fround(Math_fround(3.0) - $8_1);
    HEAP8[$18_1 + 7431936 | 0] = $3;
    $5 = $9_1 + 6379248 | 0;
    $4 = Math_fround(Math_fround(HEAPF32[$9_1 + 17696752 >> 2] * Math_fround(3.4482760429382324)) + Math_fround(-.17241381108760834));
    $4 = $4 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($4, Math_fround(1.0)));
    $8_1 = Math_fround(Math_fround(Math_fround(Math_fround($11_1 * Math_fround(.20000000298023224)) + $15_1) * Math_fround(2.6315789222717285)) + Math_fround(-.31578946113586426));
    $8_1 = $8_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($8_1, Math_fround(1.0)));
    $16_1 = Math_fround($4 * $8_1);
    $8_1 = Math_fround(Math_fround(Math_fround($16_1 * $16_1) * Math_fround(Math_fround(Math_fround(1.5) - Math_fround($25_1 * Math_fround(1.5))) * Math_fround(Math_fround(3.0) - Math_fround($8_1 + $8_1)))) * Math_fround(Math_fround(3.0) - Math_fround($4 + $4)));
    $4 = Math_fround(Math_fround(Math_fround($15_1 + Math_fround($21_1 * Math_fround(.18000000715255737))) - $34_1) * Math_fround(2.857142925262451));
    $4 = $4 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($4, Math_fround(1.0)));
    $4 = Math_fround($8_1 + Math_fround(Math_fround($4 * $4) * Math_fround(Math_fround(3.0) - Math_fround($4 + $4))));
    $4 = $4 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_fround(Math_min($4, Math_fround(1.0))) * Math_fround(255.0));
    $4 = $4 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($4, Math_fround(255.0)));
    block71 : {
     if ($4 < Math_fround(4294967296.0) & $4 >= Math_fround(0.0)) {
      $3 = ~~$4 >>> 0;
      break block71;
     }
     $3 = 0;
    }
    HEAP8[$5 | 0] = $3;
    $5 = $9_1 + 6379249 | 0;
    $4 = Math_fround(Math_fround($20_1 * Math_fround(1.3333333730697632)) + Math_fround(-.06666667014360428));
    $4 = $4 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($4, Math_fround(1.0)));
    $2_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($11_1 * Math_fround(.2199999988079071)) + $21_1) + Math_fround(Math_fround(Math_fround($4 * $4) * Math_fround(.550000011920929)) * Math_fround(Math_fround(3.0) - Math_fround($4 + $4)))) + Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(-.699999988079071)) * $17_1)) + $42) * Math_fround(1.8518519401550293)) + Math_fround(.2222222238779068));
    $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
    $2_1 = Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(255.0)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1)));
    $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(255.0)));
    block73 : {
     if ($2_1 < Math_fround(4294967296.0) & $2_1 >= Math_fround(0.0)) {
      $3 = ~~$2_1 >>> 0;
      break block73;
     }
     $3 = 0;
    }
    HEAP8[$5 | 0] = $3;
    $2_1 = Math_fround(Math_fround(Math_fround(Math_trunc($6_1)) * Math_fround(.01568627543747425)) + Math_fround(-1.2000000476837158));
    $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
    $2_1 = Math_fround(Math_fround($2_1 * $2_1) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1)));
    $6_1 = Math_fround(Math_trunc($10_1));
    $4 = Math_fround(Math_min(Math_fround(Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround(1.0) - $2_1) * $38) * $6_1))) * Math_fround(255.0)), Math_fround(255.0)));
    block75 : {
     if ($4 < Math_fround(4294967296.0) & $4 >= Math_fround(0.0)) {
      $3 = ~~$4 >>> 0;
      break block75;
     }
     $3 = 0;
    }
    HEAP8[$9_1 + 5326560 | 0] = $3;
    $2_1 = Math_fround(Math_fround($2_1 + $2_1) + Math_fround(-.20000000298023224));
    $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
    $4 = Math_fround($36_1 * Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(Math_fround($2_1 + $2_1) + Math_fround(-3.0))) + Math_fround(1.0)));
    $2_1 = Math_fround(Math_fround($6_1 * Math_fround(.007843137718737125)) + Math_fround(-.8999999761581421));
    $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
    $2_1 = Math_fround($4 * Math_fround(Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(-216.75)) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1))) + Math_fround(255.0)));
    $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(255.0)));
    block77 : {
     if ($2_1 < Math_fround(4294967296.0) & $2_1 >= Math_fround(0.0)) {
      $3 = ~~$2_1 >>> 0;
      break block77;
     }
     $3 = 0;
    }
    HEAP8[$9_1 + 5326563 | 0] = $3;
    $3 = ($12_1 << 2) + $27_1 | 0;
    $4 = HEAPF32[$3 + 2148 >> 2];
    $6_1 = HEAPF32[$3 - 2084 >> 2];
    $11_1 = HEAPF32[$3 + 28 >> 2];
    $15_1 = HEAPF32[$3 + 36 >> 2];
    $2_1 = HEAPF32[$3 + 6380 >> 2];
    $10_1 = HEAPF32[$3 - 6316 >> 2];
    $21_1 = HEAPF32[$3 + 20 >> 2];
    $20_1 = HEAPF32[$3 + 44 >> 2];
    $25_1 = HEAPF32[$3 + 16960 >> 2];
    $8_1 = HEAPF32[$3 - 16896 >> 2];
    $17_1 = HEAPF32[$3 >> 2];
    $16_1 = HEAPF32[$3 + 64 >> 2];
    HEAP8[$9_1 + 4273875 | 0] = 76;
    $5 = $9_1 + 4273874 | 0;
    $2_1 = Math_fround(Math_fround(Math_fround($2_1 + Math_fround($10_1 + Math_fround($20_1 + $21_1))) * Math_fround(.25)) - $26_1);
    $28_1 = Math_fround(($2_1 > Math_fround(0.0) ? Math_fround(.550000011920929) : Math_fround(.11999999731779099)) * $2_1);
    $2_1 = Math_fround(Math_fround(Math_fround($25_1 + Math_fround($8_1 + Math_fround($16_1 + $17_1))) * Math_fround(.25)) - $26_1);
    $2_1 = Math_fround(Math_fround(1.0) - Math_fround($28_1 + Math_fround($2_1 * ($2_1 > Math_fround(0.0) ? Math_fround(.17000000178813934) : Math_fround(.019999999552965164)))));
    $2_1 = $2_1 < Math_fround(.2199999988079071) ? Math_fround(50.81999969482422) : Math_fround(Math_fround(Math_min($2_1, Math_fround(1.100000023841858))) * Math_fround(231.0));
    block79 : {
     if ($2_1 < Math_fround(4294967296.0) & $2_1 >= Math_fround(0.0)) {
      $3 = ~~$2_1 >>> 0;
      break block79;
     }
     $3 = 0;
    }
    HEAP8[$5 | 0] = $3;
    $5 = $9_1 + 4273873 | 0;
    $2_1 = Math_fround(Math_fround($11_1 - $15_1) * Math_fround(1.600000023841858));
    $4 = Math_fround(Math_fround($6_1 - $4) * Math_fround(1.600000023841858));
    $6_1 = Math_fround(Math_fround(127.0) / Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround($2_1 * $2_1) + Math_fround(1.0)) + Math_fround($4 * $4)))));
    $4 = Math_fround(Math_fround($6_1 * $4) + Math_fround(127.5));
    block81 : {
     if ($4 < Math_fround(4294967296.0) & $4 >= Math_fround(0.0)) {
      $3 = ~~$4 >>> 0;
      break block81;
     }
     $3 = 0;
    }
    HEAP8[$5 | 0] = $3;
    $3 = $9_1 + 4273872 | 0;
    $2_1 = Math_fround(Math_fround($6_1 * $2_1) + Math_fround(127.5));
    block83 : {
     if ($2_1 < Math_fround(4294967296.0) & $2_1 >= Math_fround(0.0)) {
      $9_1 = ~~$2_1 >>> 0;
      break block83;
     }
     $9_1 = 0;
    }
    HEAP8[$3 | 0] = $9_1;
    $12_1 = $12_1 + 1 | 0;
    if (($12_1 | 0) != 513) {
     continue
    }
    break;
   };
   $31_1 = $31_1 + 1 | 0;
   if (($31_1 | 0) != 513) {
    continue
   }
   break;
  };
  $3 = 0;
  $9_1 = Math_imul($1_1, 1976132737);
  $30_1 = HEAP32[273604] ? 110 : 190;
  $2_1 = Math_fround($29_1 * Math_fround(91.0));
  block85 : {
   if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
    $1_1 = ~~$2_1;
    break block85;
   }
   $1_1 = -2147483648;
  }
  $27_1 = Math_imul($1_1 + Math_imul($0, 131) | 0, 668265263);
  $2_1 = Math_fround($29_1 * Math_fround(53.0));
  block87 : {
   if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
    $0 = ~~$2_1;
    break block87;
   }
   $0 = -2147483648;
  }
  $32_1 = (Math_imul($0, 668265263) - $9_1 | 0) - 1763440623 | 0;
  $4 = Math_fround(HEAPF32[273610] * Math_fround(.05000000074505806));
  $7_1 = 0;
  $18_1 = 0;
  while (1) {
   $5 = $3 + $27_1 | 0;
   $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
   $2_1 = Math_fround(Math_fround(($5 >>> 16 ^ $5) >>> 0) * Math_fround(1.157168298959732e-07));
   block89 : {
    if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
     $12_1 = ~~$2_1;
     break block89;
    }
    $12_1 = -2147483648;
   }
   $19_1 = $12_1 + 8 | 0;
   $5 = $3 + $32_1 | 0;
   $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
   $2_1 = Math_fround(Math_fround(($5 >>> 16 ^ $5) >>> 0) * Math_fround(1.157168298959732e-07));
   block91 : {
    if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
     $5 = ~~$2_1;
     break block91;
    }
    $5 = -2147483648;
   }
   $23_1 = $5 + 8 | 0;
   $9_1 = $19_1 + Math_imul($23_1, 513) << 2;
   block92 : {
    if (HEAPF32[$9_1 + 16644064 >> 2] > Math_fround(.5)) {
     break block92
    }
    if (HEAPF32[$9_1 + 14538688 >> 2] > Math_fround(.8999999761581421)) {
     break block92
    }
    $2_1 = Math_fround(Math_fround(HEAPF32[$9_1 + 17696752 >> 2] * Math_fround(3.846153497695923)) + Math_fround(-.1538461297750473));
    $2_1 = $2_1 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($2_1, Math_fround(1.0)));
    $5 = (Math_imul($5, 668265263) + $3 | 0) - 502172949 | 0;
    $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
    if (Math_fround(Math_fround($4 + Math_fround(Math_fround(HEAPU8[$9_1 + 6379250 | 0]) * Math_fround(1.0980393271893263e-03))) + Math_fround(Math_fround(Math_fround($2_1 * $2_1) * Math_fround(Math_fround(HEAPU8[$9_1 + 6379248 | 0]) * Math_fround(.002941176760941744))) * Math_fround(Math_fround(3.0) - Math_fround($2_1 + $2_1)))) < Math_fround(Math_fround(($5 >>> 16 ^ $5) >>> 0) * Math_fround(2.3283064365386963e-10))) {
     break block92
    }
    $5 = Math_imul($18_1, 12);
    HEAPF32[$5 + 7695124 >> 2] = $45 + Math_fround(Math_fround($23_1 | 0) * Math_fround(.3125));
    HEAPF32[$5 + 7695120 >> 2] = $40_1 + Math_fround(Math_fround($19_1 | 0) * Math_fround(.3125));
    $0 = $5 + 7695128 | 0;
    $5 = (Math_imul($12_1, 668265263) + $3 | 0) - 1370005523 | 0;
    $5 = Math_imul($5 >>> 13 ^ $5, 1274126177);
    $2_1 = Math_fround(Math_fround(($5 >>> 16 ^ $5) >>> 0) * Math_fround(2.3283064365386963e-10));
    $5 = $2_1 > Math_fround(.7200000286102295);
    $9_1 = $2_1 > Math_fround(.9300000071525574);
    $12_1 = $3 + ($9_1 ? 1719420071 : $5 ? -1239016699 : 97513827) | 0;
    $12_1 = Math_imul($12_1 >>> 13 ^ $12_1, 1274126177);
    HEAPF32[$0 >> 2] = Math_fround(($9_1 ? Math_fround(2.0954757373736754e-10) : $5 ? Math_fround(1.1641532182693481e-10) : Math_fround(5.587935322792781e-11)) * Math_fround(($12_1 ^ $12_1 >>> 16) >>> 0)) + ($9_1 ? Math_fround(1.0) : $5 ? Math_fround(.4000000059604645) : Math_fround(.11999999731779099));
    $18_1 = $18_1 + 1 | 0;
   }
   if ($7_1 >>> 0 <= 5998) {
    $3 = $3 + 374761393 | 0;
    $7_1 = $7_1 + 1 | 0;
    if (($18_1 | 0) < ($30_1 | 0)) {
     continue
    }
   }
   break;
  };
  global$0 = $14_1 + 144 | 0;
  return $18_1 | 0;
 }
 
 function $32() {
  var $0 = Math_fround(0), $1_1 = 0, $2_1 = Math_fround(0), $3 = 0, $4 = Math_fround(0), $5 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0);
  $34($36(13211376, 3221184, 1052676), 2);
  $5 = 3;
  while (1) {
   $3 = 0;
   while (1) {
    $1_1 = $6_1 + $3 | 0;
    $7_1 = $1_1 + 3227352 | 0;
    $0 = Math_fround(HEAPF32[$1_1 + 13221648 >> 2] - HEAPF32[$1_1 + 13213440 >> 2]);
    $2_1 = Math_fround($0 * $0);
    $0 = Math_fround(HEAPF32[$1_1 + 13217552 >> 2] - HEAPF32[$1_1 + 13217536 >> 2]);
    $0 = Math_fround($2_1 + Math_fround($0 * $0));
    $2_1 = Math_fround(Math_fround($0 * Math_fround(.14079999923706055)) + Math_fround(.03500000014901161));
    $0 = Math_fround(Math_fround(Math_fround(Math_sqrt($0)) * Math_fround(1.9999998807907104)) + Math_fround(-1.749999761581421));
    $0 = $0 < Math_fround(0.0) ? Math_fround(0.0) : Math_fround(Math_min($0, Math_fround(1.0)));
    $4 = Math_fround($0 * $0);
    $0 = Math_fround(Math_fround(3.0) - Math_fround($0 + $0));
    $0 = Math_fround($2_1 + Math_fround($4 * Math_fround($0 + $0)));
    $2_1 = Math_fround(-$0);
    $4 = HEAPF32[$1_1 + 13217544 >> 2];
    $8_1 = Math_fround(HEAPF32[$7_1 >> 2] - $4);
    HEAPF32[$7_1 >> 2] = ($2_1 > $8_1 ? $2_1 : Math_fround(Math_min($0, $8_1))) + $4;
    $3 = $3 + 4 | 0;
    if (($3 | 0) != 2028) {
     continue
    }
    break;
   };
   $6_1 = $6_1 + 2052 | 0;
   $5 = $5 + 1 | 0;
   if (($5 | 0) != 510) {
    continue
   }
   break;
  };
 }
 
 function $33($0, $1_1) {
  var $2_1 = Math_fround(0), $3 = Math_fround(0), $4 = Math_fround(0), $5 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = 0, $13 = 0;
  $8_1 = Math_fround($0 * Math_fround(.44187501072883606));
  $9_1 = Math_fround($0 * Math_fround(.3125));
  while (1) {
   $11_1 = 3221184;
   $12_1 = 1;
   while (1) {
    $10_1 = 0;
    while (1) {
     $5 = $11_1 + $10_1 | 0;
     $7_1 = $5 + 2056 | 0;
     $0 = HEAPF32[$7_1 >> 2];
     $6_1 = $5 + 2060 | 0;
     $3 = HEAPF32[$6_1 >> 2];
     $2_1 = Math_fround($0 - $3);
     $4 = Math_fround(Math_abs($2_1));
     if ($4 > $9_1) {
      $2_1 = Math_fround(Math_fround($4 - $9_1) * ($2_1 > Math_fround(0.0) ? Math_fround(.25) : Math_fround(-.25)));
      HEAPF32[$6_1 >> 2] = $3 + $2_1;
      $0 = Math_fround($0 - $2_1);
      HEAPF32[$7_1 >> 2] = $0;
     }
     $6_1 = $5 + 4108 | 0;
     $3 = HEAPF32[$6_1 >> 2];
     $2_1 = Math_fround($0 - $3);
     $4 = Math_fround(Math_abs($2_1));
     if (!($9_1 >= $4)) {
      $2_1 = Math_fround(Math_fround($4 - $9_1) * ($2_1 > Math_fround(0.0) ? Math_fround(.25) : Math_fround(-.25)));
      HEAPF32[$6_1 >> 2] = $3 + $2_1;
      $0 = Math_fround($0 - $2_1);
      HEAPF32[$7_1 >> 2] = $0;
     }
     $6_1 = $5 + 4112 | 0;
     $3 = HEAPF32[$6_1 >> 2];
     $2_1 = Math_fround($0 - $3);
     $4 = Math_fround(Math_abs($2_1));
     if (!($8_1 >= $4)) {
      $2_1 = Math_fround(Math_fround($4 - $8_1) * ($2_1 > Math_fround(0.0) ? Math_fround(.25) : Math_fround(-.25)));
      HEAPF32[$6_1 >> 2] = $3 + $2_1;
      $0 = Math_fround($0 - $2_1);
      HEAPF32[$7_1 >> 2] = $0;
     }
     $5 = $5 + 4104 | 0;
     $3 = HEAPF32[$5 >> 2];
     $2_1 = Math_fround($0 - $3);
     $4 = Math_fround(Math_abs($2_1));
     if (!($8_1 >= $4)) {
      $2_1 = Math_fround(Math_fround($4 - $8_1) * ($2_1 > Math_fround(0.0) ? Math_fround(.25) : Math_fround(-.25)));
      HEAPF32[$5 >> 2] = $3 + $2_1;
      HEAPF32[$7_1 >> 2] = $0 - $2_1;
     }
     $10_1 = $10_1 + 4 | 0;
     if (($10_1 | 0) != 2044) {
      continue
     }
     break;
    };
    $11_1 = $11_1 + 2052 | 0;
    $12_1 = $12_1 + 1 | 0;
    if (($12_1 | 0) != 512) {
     continue
    }
    break;
   };
   $13 = $13 + 1 | 0;
   if (($1_1 | 0) != ($13 | 0)) {
    continue
   }
   break;
  };
 }
 
 function $34($0, $1_1) {
  var $2_1 = 0, $3 = 0, $4 = 0, $5 = Math_fround(0), $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13 = Math_fround(0), $14_1 = 0;
  $7_1 = 0 - $1_1 | 0;
  $12_1 = $1_1 << 1;
  $14_1 = $12_1 & 2 | 1;
  $13 = Math_fround(Math_fround(1.0) / Math_fround(($12_1 | 1) >>> 0));
  $8_1 = 26361104;
  while (1) {
   $3 = Math_imul($9_1, 2052) + $0 | 0;
   $5 = Math_fround(0.0);
   $10_1 = $12_1;
   $11_1 = $14_1;
   $2_1 = $7_1;
   while (1) {
    $4 = $10_1;
    $10_1 = $4 - 1 | 0;
    $6_1 = $2_1;
    $2_1 = $2_1 + 1 | 0;
    $5 = Math_fround(HEAPF32[((($6_1 | 0) > 0 ? $6_1 : 0) << 2) + $3 >> 2] + $5);
    $11_1 = $11_1 - 1 | 0;
    if ($11_1) {
     continue
    }
    break;
   };
   while (1) {
    $6_1 = $2_1 + 3 | 0;
    $5 = Math_fround(HEAPF32[((($6_1 | 0) > 0 ? $6_1 : 0) << 2) + $3 >> 2] + Math_fround(HEAPF32[(((($2_1 | 0) <= -2 ? -2 : $2_1) << 2) + $3 | 0) + 8 >> 2] + Math_fround(HEAPF32[(((($2_1 | 0) < 0 ? -1 : $2_1) << 2) + $3 | 0) + 4 >> 2] + Math_fround(HEAPF32[((($2_1 | 0) > 0 ? $2_1 : 0) << 2) + $3 >> 2] + $5))));
    $2_1 = $2_1 + 4 | 0;
    $4 = $4 - 4 | 0;
    if ($4) {
     continue
    }
    break;
   };
   $2_1 = 0;
   $4 = $8_1;
   while (1) {
    HEAPF32[$4 >> 2] = $5 * $13;
    $6_1 = $1_1 + $2_1 | 0;
    $5 = Math_fround(HEAPF32[(((($6_1 | 0) >= 511 ? 511 : $6_1) << 2) + $3 | 0) + 4 >> 2] + $5);
    $6_1 = $2_1 + $7_1 | 0;
    $5 = Math_fround($5 - HEAPF32[((($6_1 | 0) > 0 ? $6_1 : 0) << 2) + $3 >> 2]);
    $4 = $4 + 4 | 0;
    $2_1 = $2_1 + 1 | 0;
    if (($2_1 | 0) != 513) {
     continue
    }
    break;
   };
   $8_1 = $8_1 + 2052 | 0;
   $9_1 = $9_1 + 1 | 0;
   if (($9_1 | 0) != 513) {
    continue
   }
   break;
  };
  $10_1 = $35(27413792, 2052);
  while (1) {
   $6_1 = Math_imul(($7_1 | 0) > 0 ? $7_1 : 0, 2052) + 26361104 | 0;
   $2_1 = 0;
   while (1) {
    $3 = $2_1 + $10_1 | 0;
    $4 = $3;
    $5 = HEAPF32[$3 >> 2];
    $3 = $2_1 + $6_1 | 0;
    HEAPF32[$4 >> 2] = $5 + HEAPF32[$3 >> 2];
    $4 = $2_1 + 27413796 | 0;
    HEAPF32[$4 >> 2] = HEAPF32[$4 >> 2] + HEAPF32[$3 + 4 >> 2];
    $4 = $2_1 + 27413800 | 0;
    HEAPF32[$4 >> 2] = HEAPF32[$4 >> 2] + HEAPF32[$3 + 8 >> 2];
    $2_1 = $2_1 + 12 | 0;
    if (($2_1 | 0) != 2052) {
     continue
    }
    break;
   };
   $2_1 = ($1_1 | 0) != ($7_1 | 0);
   $7_1 = $7_1 + 1 | 0;
   if ($2_1) {
    continue
   }
   break;
  };
  $8_1 = 0 - $1_1 | 0;
  $9_1 = 0;
  label6 : while (1) {
   $11_1 = Math_imul(($8_1 | 0) > 0 ? $8_1 : 0, 2052) + 26361104 | 0;
   $7_1 = Math_imul(($1_1 | 0) >= 511 ? 511 : $1_1, 2052) + 26361104 | 0;
   $2_1 = 0;
   while (1) {
    $4 = $0 + $2_1 | 0;
    $3 = $2_1 + 27413792 | 0;
    $5 = HEAPF32[$3 >> 2];
    HEAPF32[$4 >> 2] = $5 * $13;
    $6_1 = $2_1 + $7_1 | 0;
    $10_1 = $2_1 + $11_1 | 0;
    HEAPF32[$3 >> 2] = Math_fround($5 + HEAPF32[$6_1 + 2052 >> 2]) - HEAPF32[$10_1 >> 2];
    if (($2_1 | 0) == 2048) {
     $8_1 = $8_1 + 1 | 0;
     $1_1 = $1_1 + 1 | 0;
     $0 = $0 + 2052 | 0;
     $9_1 = $9_1 + 1 | 0;
     if (($9_1 | 0) != 513) {
      continue label6
     }
    } else {
     $3 = $2_1 + 27413796 | 0;
     $5 = HEAPF32[$3 >> 2];
     HEAPF32[$4 + 4 >> 2] = $5 * $13;
     HEAPF32[$3 >> 2] = Math_fround($5 + HEAPF32[$6_1 + 2056 >> 2]) - HEAPF32[$10_1 + 4 >> 2];
     $2_1 = $2_1 + 8 | 0;
     continue;
    }
    break;
   };
   break;
  };
 }
 
 function $35($0, $1_1) {
  var $2_1 = 0, $3 = 0, $4 = 0, $5 = 0, $6_1 = 0;
  if ($1_1 >>> 0 > 8) {
   HEAP8[$0 | 0] = 0;
   HEAP8[$0 + 1 | 0] = 0;
   HEAP8[$0 + 2 | 0] = 0;
   HEAP8[$0 + 3 | 0] = 0;
   $4 = $0 + $1_1 | 0;
   $3 = $0 & -4;
   $1_1 = ($4 - $3 | 0) - 5 >>> 2 | 0;
   $2_1 = $1_1 & 3;
   $5 = $3 + 4 | 0;
   $3 = 0;
   block2 : {
    if ($1_1 - 1 >>> 0 >= 3) {
     $6_1 = $1_1 & 1073741820;
     $1_1 = $5;
     while (1) {
      HEAP32[$1_1 >> 2] = 0;
      HEAP32[$1_1 + 12 >> 2] = 0;
      HEAP32[$1_1 + 8 >> 2] = 0;
      HEAP32[$1_1 + 4 >> 2] = 0;
      $1_1 = $1_1 + 16 | 0;
      $3 = $3 + 4 | 0;
      if (($3 | 0) != ($6_1 | 0)) {
       continue
      }
      break;
     };
     if (!$2_1) {
      break block2
     }
    }
    $1_1 = ($3 << 2) + $5 | 0;
    while (1) {
     HEAP32[$1_1 >> 2] = 0;
     $1_1 = $1_1 + 4 | 0;
     $2_1 = $2_1 - 1 | 0;
     if ($2_1) {
      continue
     }
     break;
    };
   }
   $1_1 = $4 - 4 | 0;
   HEAP8[$1_1 | 0] = 0;
   HEAP8[$1_1 + 1 | 0] = 0;
   HEAP8[$1_1 + 2 | 0] = 0;
   HEAP8[$1_1 + 3 | 0] = 0;
   return $0;
  }
  if ($1_1) {
   $2_1 = $0 + $1_1 | 0;
   if ($1_1 >>> 0 >= 3) {
    if ($1_1 >>> 0 >= 5) {
     HEAP8[$0 | 0] = 0;
     HEAP8[$0 + 1 | 0] = 0;
     HEAP8[$0 + 2 | 0] = 0;
     HEAP8[$0 + 3 | 0] = 0;
     $1_1 = $2_1 - 4 | 0;
     HEAP8[$1_1 | 0] = 0;
     HEAP8[$1_1 + 1 | 0] = 0;
     HEAP8[$1_1 + 2 | 0] = 0;
     HEAP8[$1_1 + 3 | 0] = 0;
     return $0;
    }
    HEAP8[$0 | 0] = 0;
    HEAP8[$0 + 1 | 0] = 0;
    $1_1 = $2_1 - 2 | 0;
    HEAP8[$1_1 | 0] = 0;
    HEAP8[$1_1 + 1 | 0] = 0;
    return $0;
   }
   HEAP8[$0 | 0] = 0;
   HEAP8[$2_1 - 1 | 0] = 0;
  }
  return $0;
 }
 
 function $36($0, $1_1, $2_1) {
  var $3 = 0, $4 = 0, $5 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13 = 0, $14_1 = 0;
  block1 : {
   if ($2_1 >>> 0 <= 15) {
    if ($2_1 >>> 0 > 3) {
     break block1
    }
    if ($2_1) {
     HEAP8[$0 | 0] = HEAPU8[$1_1 | 0];
     $4 = $2_1 >>> 1 | 0;
     HEAP8[$4 + $0 | 0] = HEAPU8[$1_1 + $4 | 0];
     $4 = $2_1 - 1 | 0;
     HEAP8[$4 + $0 | 0] = HEAPU8[$1_1 + $4 | 0];
    }
    return $0;
   }
   $3 = HEAPU8[$1_1 | 0] | HEAPU8[$1_1 + 1 | 0] << 8 | (HEAPU8[$1_1 + 2 | 0] << 16 | HEAPU8[$1_1 + 3 | 0] << 24);
   HEAP8[$0 | 0] = $3;
   HEAP8[$0 + 1 | 0] = $3 >>> 8;
   HEAP8[$0 + 2 | 0] = $3 >>> 16;
   HEAP8[$0 + 3 | 0] = $3 >>> 24;
   $10_1 = $1_1 & 3;
   $4 = ($2_1 + $10_1 | 0) - 4 >>> 2 | 0;
   $8_1 = $4 & 3;
   block4 : {
    if ($4 - 1 >>> 0 >= 3) {
     $12_1 = 0 - $10_1 | 0;
     $14_1 = $4 & 1073741820;
     $4 = $1_1;
     $7_1 = $0;
     while (1) {
      $9_1 = $4 + $12_1 | 0;
      $6_1 = $9_1 + 4 | 0;
      $5 = HEAP32[$6_1 + 4 >> 2];
      $13 = $7_1 + $12_1 | 0;
      $3 = $13 + 4 | 0;
      $6_1 = HEAP32[$6_1 >> 2];
      HEAP8[$3 | 0] = $6_1;
      HEAP8[$3 + 1 | 0] = $6_1 >>> 8;
      HEAP8[$3 + 2 | 0] = $6_1 >>> 16;
      HEAP8[$3 + 3 | 0] = $6_1 >>> 24;
      HEAP8[$3 + 4 | 0] = $5;
      HEAP8[$3 + 5 | 0] = $5 >>> 8;
      HEAP8[$3 + 6 | 0] = $5 >>> 16;
      HEAP8[$3 + 7 | 0] = $5 >>> 24;
      $6_1 = $9_1 + 12 | 0;
      $9_1 = HEAP32[$6_1 >> 2];
      $3 = HEAP32[$6_1 + 4 >> 2];
      $5 = $13 + 12 | 0;
      $6_1 = $9_1;
      HEAP8[$5 | 0] = $6_1;
      HEAP8[$5 + 1 | 0] = $6_1 >>> 8;
      HEAP8[$5 + 2 | 0] = $6_1 >>> 16;
      HEAP8[$5 + 3 | 0] = $6_1 >>> 24;
      HEAP8[$5 + 4 | 0] = $3;
      HEAP8[$5 + 5 | 0] = $3 >>> 8;
      HEAP8[$5 + 6 | 0] = $3 >>> 16;
      HEAP8[$5 + 7 | 0] = $3 >>> 24;
      $4 = $4 + 16 | 0;
      $7_1 = $7_1 + 16 | 0;
      $11_1 = $11_1 + 4 | 0;
      if (($11_1 | 0) != ($14_1 | 0)) {
       continue
      }
      break;
     };
     if (!$8_1) {
      break block4
     }
    }
    $7_1 = (($11_1 << 2) - $10_1 | 0) + 4 | 0;
    $4 = $7_1 + $0 | 0;
    $7_1 = $1_1 + $7_1 | 0;
    while (1) {
     $3 = HEAP32[$7_1 >> 2];
     HEAP8[$4 | 0] = $3;
     HEAP8[$4 + 1 | 0] = $3 >>> 8;
     HEAP8[$4 + 2 | 0] = $3 >>> 16;
     HEAP8[$4 + 3 | 0] = $3 >>> 24;
     $4 = $4 + 4 | 0;
     $7_1 = $7_1 + 4 | 0;
     $8_1 = $8_1 - 1 | 0;
     if ($8_1) {
      continue
     }
     break;
    };
   }
   $4 = $2_1 - 4 | 0;
   $2_1 = $4 + $0 | 0;
   $1_1 = $1_1 + $4 | 0;
   $1_1 = HEAPU8[$1_1 | 0] | HEAPU8[$1_1 + 1 | 0] << 8 | (HEAPU8[$1_1 + 2 | 0] << 16 | HEAPU8[$1_1 + 3 | 0] << 24);
   HEAP8[$2_1 | 0] = $1_1;
   HEAP8[$2_1 + 1 | 0] = $1_1 >>> 8;
   HEAP8[$2_1 + 2 | 0] = $1_1 >>> 16;
   HEAP8[$2_1 + 3 | 0] = $1_1 >>> 24;
   return $0;
  }
  $3 = HEAPU8[$1_1 | 0] | HEAPU8[$1_1 + 1 | 0] << 8 | (HEAPU8[$1_1 + 2 | 0] << 16 | HEAPU8[$1_1 + 3 | 0] << 24);
  HEAP8[$0 | 0] = $3;
  HEAP8[$0 + 1 | 0] = $3 >>> 8;
  HEAP8[$0 + 2 | 0] = $3 >>> 16;
  HEAP8[$0 + 3 | 0] = $3 >>> 24;
  $4 = $2_1 >>> 1 & 4;
  $3 = $4 + $0 | 0;
  $5 = $1_1 + $4 | 0;
  $5 = HEAPU8[$5 | 0] | HEAPU8[$5 + 1 | 0] << 8 | (HEAPU8[$5 + 2 | 0] << 16 | HEAPU8[$5 + 3 | 0] << 24);
  HEAP8[$3 | 0] = $5;
  HEAP8[$3 + 1 | 0] = $5 >>> 8;
  HEAP8[$3 + 2 | 0] = $5 >>> 16;
  HEAP8[$3 + 3 | 0] = $5 >>> 24;
  $7_1 = $2_1 - 4 | 0;
  $4 = $7_1 - $4 | 0;
  $2_1 = $4 + $0 | 0;
  $3 = $1_1 + $4 | 0;
  $3 = HEAPU8[$3 | 0] | HEAPU8[$3 + 1 | 0] << 8 | (HEAPU8[$3 + 2 | 0] << 16 | HEAPU8[$3 + 3 | 0] << 24);
  HEAP8[$2_1 | 0] = $3;
  HEAP8[$2_1 + 1 | 0] = $3 >>> 8;
  HEAP8[$2_1 + 2 | 0] = $3 >>> 16;
  HEAP8[$2_1 + 3 | 0] = $3 >>> 24;
  $2_1 = $0 + $7_1 | 0;
  $1_1 = $1_1 + $7_1 | 0;
  $1_1 = HEAPU8[$1_1 | 0] | HEAPU8[$1_1 + 1 | 0] << 8 | (HEAPU8[$1_1 + 2 | 0] << 16 | HEAPU8[$1_1 + 3 | 0] << 24);
  HEAP8[$2_1 | 0] = $1_1;
  HEAP8[$2_1 + 1 | 0] = $1_1 >>> 8;
  HEAP8[$2_1 + 2 | 0] = $1_1 >>> 16;
  HEAP8[$2_1 + 3 | 0] = $1_1 >>> 24;
  return $0;
 }
 
 function $37($0, $1_1) {
  var $2_1 = 0, $3 = 0.0, $4 = 0, $5 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0.0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0.0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, wasm2js_f64$0 = 0.0, wasm2js_f64$1 = 0.0, wasm2js_i32$0 = 0, wasm2js_f64$2 = 0.0, wasm2js_f64$3 = 0.0, wasm2js_i32$1 = 0;
  $19_1 = global$0 - 16 | 0;
  global$0 = $19_1;
  block4 : {
   block3 : {
    $21_1 = (wasm2js_scratch_store_f32($0), wasm2js_scratch_load_i32(2));
    $2_1 = $21_1 & 2147483647;
    if ($2_1 >>> 0 <= 1305022426) {
     $9_1 = +$0;
     $3 = $9_1 * .6366197723675814 + 6755399441055744.0 + -6755399441055744.0;
     $22_1 = $9_1 + $3 * -1.5707963109016418 + $3 * -1.5893254773528196e-08;
     HEAPF64[$1_1 >> 3] = $22_1;
     $21_1 = $22_1 < -.7853981852531433;
     block2 : {
      if (Math_abs($3) < 2147483648.0) {
       $2_1 = ~~$3;
       if (!$21_1) {
        break block2
       }
       break block3;
      }
      $2_1 = -2147483648;
      if ($21_1) {
       break block3
      }
     }
     if (!($22_1 > .7853981852531433)) {
      break block4
     }
     $3 = $3 + 1.0;
     HEAPF64[$1_1 >> 3] = $9_1 + $3 * -1.5707963109016418 + $3 * -1.5893254773528196e-08;
     $2_1 = $2_1 + 1 | 0;
     break block4;
    }
    if ($2_1 >>> 0 <= 2139095039) {
     $5 = $2_1;
     $2_1 = ($2_1 >>> 23 | 0) - 150 | 0;
     HEAPF64[$19_1 >> 3] = (wasm2js_scratch_store_i32(2, $5 - ($2_1 << 23) | 0), wasm2js_scratch_load_f32());
     $20_1 = $19_1;
     $28_1 = $19_1 + 8 | 0;
     $8_1 = global$0 - 560 | 0;
     global$0 = $8_1;
     $6_1 = $2_1 - 3 | 0;
     $5 = $6_1;
     $6_1 = ($6_1 << 16 >> 16) / 24 | 0;
     $6_1 = ($5 - Math_imul($6_1, 24) << 16 >> 31) + $6_1 << 16 >> 16;
     $23_1 = ($6_1 | 0) > 0 ? $6_1 : 0;
     $15_1 = $2_1 + Math_imul($23_1, -24) | 0;
     $16_1 = HEAP32[65756];
     $2_1 = $16_1;
     block : {
      if (($2_1 | 0) < 0) {
       break block
      }
      $5 = $23_1;
      if ($2_1) {
       $2_1 = $2_1 + 1 | 0;
       $10_1 = $2_1 & 1;
       $6_1 = ($5 << 2) + 263044 | 0;
       $7_1 = $2_1 & -2;
       $2_1 = $8_1 + 80 | 0;
       while (1) {
        $11_1 = $4 + $5 | 0;
        HEAPF64[$2_1 >> 3] = ($11_1 | 0) >= 0 ? +HEAP32[$6_1 - 4 >> 2] : 0.0;
        HEAPF64[$2_1 + 8 >> 3] = ($11_1 | 0) >= -1 ? +HEAP32[$6_1 >> 2] : 0.0;
        $6_1 = $6_1 + 8 | 0;
        $2_1 = $2_1 + 16 | 0;
        $4 = $4 + 2 | 0;
        if (($4 | 0) != ($7_1 | 0)) {
         continue
        }
        break;
       };
       if (!$10_1) {
        break block
       }
       $5 = $4 + $5 | 0;
      }
      HEAPF64[($8_1 + 80 | 0) + ($4 << 3) >> 3] = ($5 | 0) < 0 ? 0.0 : +HEAP32[($5 << 2) + 263040 >> 2];
     }
     $12_1 = $15_1 - 24 | 0;
     $10_1 = ($16_1 | 0) > 0 ? $16_1 : 0;
     $7_1 = $8_1 + 72 | 0;
     $5 = 0;
     while (1) {
      HEAPF64[($8_1 + 400 | 0) + ($5 << 3) >> 3] = HEAPF64[$20_1 >> 3] * HEAPF64[($8_1 + 80 | 0) + ($5 << 3) >> 3] + 0.0;
      $7_1 = $7_1 + 8 | 0;
      $2_1 = ($5 | 0) == ($10_1 | 0);
      $5 = $5 + 1 | 0;
      if (!$2_1) {
       continue
      }
      break;
     };
     $7_1 = 0;
     wasm2js_scratch_store_i32(0, 0);
     $24_1 = 24 - $15_1 | 0;
     wasm2js_scratch_store_i32(1, 1072693248 - ($24_1 << 20) | 0);
     $3 = +wasm2js_scratch_load_f64();
     $2_1 = -998 - $15_1 | 0;
     $2_1 = ($2_1 | 0) > ($24_1 | 0) ? $24_1 : $2_1;
     $17_1 = $2_1 - 1 | 0;
     $10_1 = $17_1 & 31;
     if (($17_1 & 63) >>> 0 >= 32) {
      $11_1 = 1048576 >>> $10_1 | 0
     } else {
      $7_1 = 1048576 >>> $10_1 | 0;
      $11_1 = ((1 << $10_1) - 1 & 1048576) << 32 - $10_1;
     }
     $4 = $7_1;
     $10_1 = $11_1 + 1 | 0;
     $4 = $10_1 ? $4 : $4 + 1 | 0;
     wasm2js_scratch_store_i32(0, (($4 & 1) << 31 | $10_1 >>> 1) & (($2_1 | 0) == 53 ^ -1));
     wasm2js_scratch_store_i32(1, $4 >>> 1 | 0);
     $3 = (wasm2js_f64$0 = $3, wasm2js_f64$1 = (wasm2js_f64$2 = 0.0, wasm2js_f64$3 = +wasm2js_scratch_load_f64(), wasm2js_i32$1 = ($15_1 | 0) < -1051, wasm2js_i32$1 ? wasm2js_f64$2 : wasm2js_f64$3), wasm2js_i32$0 = ($15_1 | 0) > -999, wasm2js_i32$0 ? wasm2js_f64$0 : wasm2js_f64$1);
     wasm2js_scratch_store_i32(0, 0);
     $7_1 = $12_1;
     wasm2js_scratch_store_i32(1, ($7_1 << 20) + 1072693248 | 0);
     $22_1 = (wasm2js_f64$0 = $3, wasm2js_f64$1 = (wasm2js_f64$2 = Infinity, wasm2js_f64$3 = +wasm2js_scratch_load_f64(), wasm2js_i32$1 = ($15_1 | 0) > 1047, wasm2js_i32$1 ? wasm2js_f64$2 : wasm2js_f64$3), wasm2js_i32$0 = ($15_1 | 0) < 24, wasm2js_i32$0 ? wasm2js_f64$0 : wasm2js_f64$1);
     $29_1 = ($7_1 | 0) == 1 ? 8388607 : 4194303;
     $30_1 = 47 - $15_1 | 0;
     $25_1 = 48 - $15_1 | 0;
     $26_1 = $8_1 - 4 | 0;
     $11_1 = $26_1 + ($16_1 << 2) | 0;
     $23_1 = ($23_1 << 2) + 263040 | 0;
     $31_1 = $8_1 + 72 | 0;
     $32_1 = $8_1 - 16 | 0;
     $33_1 = $8_1 + 384 | 0;
     $5 = $16_1;
     block49 : {
      while (1) {
       $2_1 = $5 << 3;
       $3 = HEAPF64[$2_1 + ($8_1 + 400 | 0) >> 3];
       block9 : {
        if (!$5) {
         break block9
        }
        $6_1 = 0;
        if (($5 | 0) == 1) {
         $2_1 = $5
        } else {
         $13 = $5 & 1;
         $10_1 = $5 & -2;
         $2_1 = $2_1 + $33_1 | 0;
         $4 = $8_1;
         while (1) {
          $9_1 = $3 * 5.9604644775390625e-08;
          block13 : {
           if (Math_abs($9_1) < 2147483648.0) {
            $7_1 = ~~$9_1;
            break block13;
           }
           $7_1 = -2147483648;
          }
          $9_1 = +($7_1 | 0);
          $3 = $3 - $9_1 * 16777216.0;
          block15 : {
           if (Math_abs($3) < 2147483648.0) {
            $7_1 = ~~$3;
            break block15;
           }
           $7_1 = -2147483648;
          }
          HEAP32[$4 >> 2] = $7_1;
          $3 = HEAPF64[$2_1 + 8 >> 3] + $9_1;
          $9_1 = $3 * 5.9604644775390625e-08;
          block17 : {
           if (Math_abs($9_1) < 2147483648.0) {
            $7_1 = ~~$9_1;
            break block17;
           }
           $7_1 = -2147483648;
          }
          $14_1 = $4 + 4 | 0;
          $9_1 = +($7_1 | 0);
          $3 = $3 - $9_1 * 16777216.0;
          block19 : {
           if (Math_abs($3) < 2147483648.0) {
            $7_1 = ~~$3;
            break block19;
           }
           $7_1 = -2147483648;
          }
          HEAP32[$14_1 >> 2] = $7_1;
          $3 = HEAPF64[$2_1 >> 3] + $9_1;
          $2_1 = $2_1 - 16 | 0;
          $4 = $4 + 8 | 0;
          $6_1 = $6_1 + 2 | 0;
          if (($6_1 | 0) != ($10_1 | 0)) {
           continue
          }
          break;
         };
         if (!$13) {
          break block9
         }
         $2_1 = $5 - $6_1 | 0;
        }
        $7_1 = ($6_1 << 2) + $8_1 | 0;
        $9_1 = $3 * 5.9604644775390625e-08;
        block21 : {
         if (Math_abs($9_1) < 2147483648.0) {
          $4 = ~~$9_1;
          break block21;
         }
         $4 = -2147483648;
        }
        $9_1 = +($4 | 0);
        $3 = $3 + $9_1 * -16777216.0;
        block23 : {
         if (Math_abs($3) < 2147483648.0) {
          $4 = ~~$3;
          break block23;
         }
         $4 = -2147483648;
        }
        HEAP32[$7_1 >> 2] = $4;
        $3 = HEAPF64[($8_1 + ($2_1 << 3) | 0) + 392 >> 3] + $9_1;
       }
       $3 = $39($3, $12_1);
       $3 = $3 + Math_floor($3 * .125) * -8.0;
       block25 : {
        if (Math_abs($3) < 2147483648.0) {
         $14_1 = ~~$3;
         break block25;
        }
        $14_1 = -2147483648;
       }
       $3 = $3 - +($14_1 | 0);
       block29 : {
        block30 : {
         block27 : {
          $27_1 = ($15_1 | 0) > 24;
          if ($27_1) {
           $2_1 = (($5 << 2) + $8_1 | 0) - 4 | 0;
           $7_1 = $2_1;
           $2_1 = HEAP32[$2_1 >> 2];
           $4 = $2_1;
           $2_1 = $2_1 >> $25_1;
           $4 = $4 - ($2_1 << $25_1) | 0;
           HEAP32[$7_1 >> 2] = $4;
           $18_1 = $4 >> $30_1;
           $14_1 = $2_1 + $14_1 | 0;
           break block27;
          }
          if (!$12_1) {
           $18_1 = HEAP32[(($5 << 2) + $8_1 | 0) - 4 >> 2] >> 23;
           break block27;
          }
          $18_1 = 0;
          if (!($3 >= .5)) {
           break block29
          }
          $18_1 = 2;
          $14_1 = $14_1 + 1 | 0;
          if ($5) {
           break block30
          }
          $3 = 1.0 - $3;
          break block29;
         }
         if (($18_1 | 0) <= 0) {
          break block29
         }
         $14_1 = $14_1 + 1 | 0;
        }
        $6_1 = 0;
        $7_1 = 0;
        block40 : {
         if (($5 | 0) != 1) {
          $17_1 = $5 & 1;
          $13 = $5 & -2;
          $2_1 = $8_1;
          while (1) {
           $4 = HEAP32[$2_1 >> 2];
           block35 : {
            block33 : {
             if ($6_1) {
              $6_1 = 16777215;
              break block33;
             }
             if ($4) {
              $6_1 = 16777216;
              break block33;
             }
             $6_1 = 1;
             break block35;
            }
            HEAP32[$2_1 >> 2] = $6_1 - $4;
            $6_1 = 0;
           }
           $10_1 = $2_1 + 4 | 0;
           $4 = HEAP32[$10_1 >> 2];
           block39 : {
            block38 : {
             if ($6_1) {
              if (!$4) {
               break block38
              }
              $6_1 = 16777216;
             } else {
              $6_1 = 16777215
             }
             HEAP32[$10_1 >> 2] = $6_1 - $4;
             $6_1 = 1;
             $4 = 0;
             break block39;
            }
            $6_1 = 0;
            $4 = 1;
           }
           $2_1 = $2_1 + 8 | 0;
           $7_1 = $7_1 + 2 | 0;
           if (($7_1 | 0) != ($13 | 0)) {
            continue
           }
           break;
          };
          if (!$17_1) {
           break block40
          }
         }
         $4 = ($7_1 << 2) + $8_1 | 0;
         $2_1 = HEAP32[$4 >> 2];
         block43 : {
          if ($6_1) {
           $7_1 = 16777215
          } else {
           if (!$2_1) {
            break block43
           }
           $7_1 = 16777216;
          }
          HEAP32[$4 >> 2] = $7_1 - $2_1;
          $4 = 0;
          break block40;
         }
         $4 = 1;
        }
        if ($27_1) {
         $2_1 = (($5 << 2) + $8_1 | 0) - 4 | 0;
         HEAP32[$2_1 >> 2] = $29_1 & HEAP32[$2_1 >> 2];
        }
        if (($18_1 | 0) != 2) {
         break block29
        }
        $3 = 1.0 - $3;
        $3 = $4 ? $3 : $3 - $22_1;
        $18_1 = 2;
       }
       if ($3 == 0.0) {
        block46 : {
         if (($5 | 0) <= ($16_1 | 0)) {
          break block46
         }
         $2_1 = $5 - $16_1 | 0;
         $6_1 = $2_1 & 3;
         $4 = 0;
         $7_1 = $5;
         block48 : {
          if ($16_1 - $5 >>> 0 <= 4294967292) {
           $10_1 = $2_1 & -4;
           $2_1 = ($5 << 2) + $32_1 | 0;
           while (1) {
            $4 = HEAP32[$2_1 >> 2] | (HEAP32[$2_1 + 4 >> 2] | (HEAP32[$2_1 + 8 >> 2] | ($4 | HEAP32[$2_1 + 12 >> 2])));
            $2_1 = $2_1 - 16 | 0;
            $7_1 = $7_1 - 4 | 0;
            $10_1 = $10_1 - 4 | 0;
            if ($10_1) {
             continue
            }
            break;
           };
           if (!$6_1) {
            break block48
           }
          }
          $2_1 = ($7_1 << 2) + $26_1 | 0;
          while (1) {
           $4 = $4 | HEAP32[$2_1 >> 2];
           $2_1 = $2_1 - 4 | 0;
           $6_1 = $6_1 - 1 | 0;
           if ($6_1) {
            continue
           }
           break;
          };
         }
         if (!$4) {
          break block46
         }
         $2_1 = (($5 << 2) + $8_1 | 0) - 4 | 0;
         while (1) {
          $5 = $5 - 1 | 0;
          $12_1 = $12_1 - 24 | 0;
          $4 = HEAP32[$2_1 >> 2];
          $2_1 = $2_1 - 4 | 0;
          if (!$4) {
           continue
          }
          break;
         };
         break block49;
        }
        $2_1 = $11_1;
        $7_1 = $5;
        while (1) {
         $7_1 = $7_1 + 1 | 0;
         $4 = HEAP32[$2_1 >> 2];
         $2_1 = $2_1 - 4 | 0;
         if (!$4) {
          continue
         }
         break;
        };
        $10_1 = ($5 + 1 << 3) + $31_1 | 0;
        while (1) {
         $13 = $5 + 1 | 0;
         $5 = $5 + 1 | 0;
         HEAPF64[($8_1 + 80 | 0) + ($13 << 3) >> 3] = HEAP32[($5 << 2) + $23_1 >> 2];
         HEAPF64[($8_1 + 400 | 0) + ($5 << 3) >> 3] = HEAPF64[$20_1 >> 3] * HEAPF64[($8_1 + 80 | 0) + ($13 << 3) >> 3] + 0.0;
         $10_1 = $10_1 + 8 | 0;
         if ($5 >>> 0 < $7_1 >>> 0) {
          continue
         }
         break;
        };
        $5 = $7_1;
        continue;
       }
       break;
      };
      block58 : {
       block57 : {
        $3 = $39($3, $24_1);
        if ($3 >= 16777216.0) {
         $4 = $5 + 1 | 0;
         $7_1 = ($4 << 2) + $8_1 | 0;
         $9_1 = $3 * 5.9604644775390625e-08;
         block55 : {
          if (Math_abs($9_1) < 2147483648.0) {
           $2_1 = ~~$9_1;
           break block55;
          }
          $2_1 = -2147483648;
         }
         HEAP32[$7_1 >> 2] = $2_1;
         $6_1 = ($5 << 2) + $8_1 | 0;
         $3 = $3 + +($2_1 | 0) * -16777216.0;
         if (Math_abs($3) < 2147483648.0) {
          HEAP32[$6_1 >> 2] = ~~$3;
          break block57;
         }
         HEAP32[$6_1 >> 2] = -2147483648;
         break block57;
        }
        $2_1 = ($5 << 2) + $8_1 | 0;
        if (!(Math_abs($3) < 2147483648.0)) {
         break block58
        }
        HEAP32[$2_1 >> 2] = ~~$3;
        break block49;
       }
       $5 = $4;
       $12_1 = $15_1;
       break block49;
      }
      HEAP32[$2_1 >> 2] = -2147483648;
     }
     block61 : {
      if (($12_1 | 0) >= 0) {
       $3 = Infinity;
       if ($12_1 >>> 0 > 1023) {
        break block61
       }
       wasm2js_scratch_store_i32(0, 0);
       wasm2js_scratch_store_i32(1, ($12_1 << 20) + 1072693248 | 0);
       $3 = +wasm2js_scratch_load_f64();
       break block61;
      }
      $2_1 = 0 - $12_1 | 0;
      block63 : {
       if ($12_1 >>> 0 <= 4294966273) {
        if ($12_1 >>> 0 >= 4294966221) {
         break block63
        }
        $3 = 0.0;
        break block61;
       }
       wasm2js_scratch_store_i32(0, 0);
       wasm2js_scratch_store_i32(1, 1072693248 - ($2_1 << 20) | 0);
       $3 = +wasm2js_scratch_load_f64();
       break block61;
      }
      $4 = -1022 - $12_1 | 0;
      $2_1 = ($2_1 | 0) < ($4 | 0) ? $2_1 : $4;
      $17_1 = $2_1 - 1 | 0;
      $4 = $17_1 & 31;
      if (($17_1 & 63) >>> 0 >= 32) {
       $13 = 0;
       $4 = 1048576 >>> $4 | 0;
      } else {
       $13 = 1048576 >>> $4 | 0;
       $4 = ((1 << $4) - 1 & 1048576) << 32 - $4;
      }
      $4 = $4 + 1 | 0;
      $11_1 = $13;
      $11_1 = $4 ? $11_1 : $11_1 + 1 | 0;
      wasm2js_scratch_store_i32(0, (($11_1 & 1) << 31 | $4 >>> 1) & (($2_1 | 0) == 53 ^ -1));
      wasm2js_scratch_store_i32(1, $11_1 >>> 1 | 0);
      $3 = +wasm2js_scratch_load_f64();
     }
     if (($5 | 0) >= 0) {
      if ($5 & 1) {
       $4 = $5
      } else {
       HEAPF64[($8_1 + 400 | 0) + ($5 << 3) >> 3] = $3 * +HEAP32[($5 << 2) + $8_1 >> 2];
       $3 = $3 * 5.9604644775390625e-08;
       $4 = $5 - 1 | 0;
      }
      if ($5) {
       $6_1 = $4 + 1 | 0;
       $2_1 = ($8_1 + ($4 << 3) | 0) + 392 | 0;
       $4 = ($8_1 + ($4 << 2) | 0) - 4 | 0;
       while (1) {
        $9_1 = $3 * 5.9604644775390625e-08;
        HEAPF64[$2_1 >> 3] = $9_1 * +HEAP32[$4 >> 2];
        HEAPF64[$2_1 + 8 >> 3] = $3 * +HEAP32[$4 + 4 >> 2];
        $2_1 = $2_1 - 16 | 0;
        $4 = $4 - 8 | 0;
        $3 = $9_1 * 5.9604644775390625e-08;
        $6_1 = $6_1 - 2 | 0;
        if ($6_1) {
         continue
        }
        break;
       };
      }
      $11_1 = ($8_1 + 400 | 0) + ($5 << 3) | 0;
      $2_1 = $5;
      while (1) {
       $13 = $2_1;
       $20_1 = $5 - $2_1 | 0;
       $2_1 = ($16_1 | 0) < ($20_1 | 0) ? $16_1 : $20_1;
       block69 : {
        if (($2_1 | 0) < 0) {
         $3 = 0.0;
         break block69;
        }
        $4 = $2_1 + 1 | 0;
        $6_1 = $4 & 3;
        block71 : {
         if ($2_1 >>> 0 < 3) {
          $3 = 0.0;
          $2_1 = 0;
          break block71;
         }
         $7_1 = 0;
         $10_1 = 0 - ($4 & -4) | 0;
         $3 = 0.0;
         $2_1 = 0;
         while (1) {
          $4 = $2_1 + $11_1 | 0;
          $3 = $3 + HEAPF64[$2_1 + 265800 >> 3] * HEAPF64[$4 >> 3] + HEAPF64[$2_1 + 265808 >> 3] * HEAPF64[$4 + 8 >> 3] + HEAPF64[$2_1 + 265816 >> 3] * HEAPF64[$4 + 16 >> 3] + HEAPF64[$2_1 + 265824 >> 3] * HEAPF64[$4 + 24 >> 3];
          $2_1 = $2_1 + 32 | 0;
          $7_1 = $7_1 - 4 | 0;
          if (($7_1 | 0) != ($10_1 | 0)) {
           continue
          }
          break;
         };
         if (!$6_1) {
          break block69
         }
         $2_1 = 0 - $7_1 | 0;
        }
        $2_1 = $2_1 << 3;
        while (1) {
         $3 = $3 + HEAPF64[$2_1 + 265800 >> 3] * HEAPF64[$2_1 + $11_1 >> 3];
         $2_1 = $2_1 + 8 | 0;
         $6_1 = $6_1 - 1 | 0;
         if ($6_1) {
          continue
         }
         break;
        };
       }
       HEAPF64[($8_1 + 240 | 0) + ($20_1 << 3) >> 3] = $3;
       $11_1 = $11_1 - 8 | 0;
       $2_1 = $13 - 1 | 0;
       if (($13 | 0) > 0) {
        continue
       }
       break;
      };
     }
     block83 : {
      if (($5 | 0) < 0) {
       $3 = 0.0;
       break block83;
      }
      block85 : {
       if (($5 & 3) == 3) {
        $3 = 0.0;
        $4 = $5;
        break block85;
       }
       $6_1 = $5 + 1 & 3;
       $2_1 = ($8_1 + 240 | 0) + ($5 << 3) | 0;
       $3 = 0.0;
       $4 = $5;
       while (1) {
        $4 = $4 - 1 | 0;
        $3 = $3 + HEAPF64[$2_1 >> 3];
        $2_1 = $2_1 - 8 | 0;
        $6_1 = $6_1 - 1 | 0;
        if ($6_1) {
         continue
        }
        break;
       };
      }
      if ($5 >>> 0 < 3) {
       break block83
      }
      $6_1 = $4 + 1 | 0;
      $2_1 = ($8_1 + ($4 << 3) | 0) + 216 | 0;
      while (1) {
       $3 = $3 + HEAPF64[$2_1 + 24 >> 3] + HEAPF64[$2_1 + 16 >> 3] + HEAPF64[$2_1 + 8 >> 3] + HEAPF64[$2_1 >> 3];
       $2_1 = $2_1 - 32 | 0;
       $6_1 = $6_1 - 4 | 0;
       if ($6_1) {
        continue
       }
       break;
      };
     }
     HEAPF64[$28_1 >> 3] = $18_1 ? -$3 : $3;
     global$0 = $8_1 + 560 | 0;
     $2_1 = $14_1 & 7;
     $3 = HEAPF64[$19_1 + 8 >> 3];
     if (($21_1 | 0) < 0) {
      HEAPF64[$1_1 >> 3] = -$3;
      $2_1 = 0 - $2_1 | 0;
      break block4;
     }
     HEAPF64[$1_1 >> 3] = $3;
     break block4;
    }
    HEAPF64[$1_1 >> 3] = Math_fround($0 - $0);
    $2_1 = 0;
    break block4;
   }
   $3 = $3 + -1.0;
   HEAPF64[$1_1 >> 3] = $9_1 + $3 * -1.5707963109016418 + $3 * -1.5893254773528196e-08;
   $2_1 = $2_1 - 1 | 0;
  }
  global$0 = $19_1 + 16 | 0;
  return $2_1;
 }
 
 function $39($0, $1_1) {
  var $2_1 = 0, $3 = 0, $4 = 0, $5 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  block5 : {
   block : {
    if ($0 != $0) {
     break block
    }
    wasm2js_scratch_store_f64(+$0);
    $7_1 = wasm2js_scratch_load_i32(1) | 0;
    $4 = $7_1 & 2147483647;
    $6_1 = wasm2js_scratch_load_i32(0) | 0;
    $5 = $6_1;
    if (($4 | 0) == 2146435072 | $4 >>> 0 > 2146435072) {
     break block
    }
    $3 = $7_1;
    $8_1 = $3 & -2147483648;
    $4 = $3 << 1;
    $3 = $5;
    $5 = $4 | $3 >>> 31;
    $9_1 = Math_clz32($5);
    $4 = 11 - (($9_1 | 0) == 32 ? Math_clz32($3 << 1) + 32 | 0 : $9_1) | 0;
    $3 = $5 >>> 21 | 0;
    $2_1 = !$3 ? $4 : $3;
    if (($1_1 | 0) >= 0) {
     if (($1_1 | 0) > (2046 - $2_1 | 0)) {
      wasm2js_scratch_store_f64(Infinity);
      $5 = wasm2js_scratch_load_i32(1) | 0;
      $1_1 = wasm2js_scratch_load_i32(0) | 0;
      wasm2js_scratch_store_f64(+$0);
      $3 = wasm2js_scratch_load_i32(1) | 0;
      wasm2js_scratch_load_i32(0) | 0;
      wasm2js_scratch_store_i32(0, $1_1 | 0);
      wasm2js_scratch_store_i32(1, $5 & 2147483647 | $3 & -2147483648);
      return +wasm2js_scratch_load_f64();
     }
     $10_1 = $1_1 + $2_1 | 0;
     if (($10_1 | 0) <= 0) {
      $5 = $7_1;
      $4 = $6_1;
      $2_1 = $1_1 & 31;
      if (($1_1 & 63) >>> 0 >= 32) {
       $3 = $4 << $2_1;
       $1_1 = 0;
      } else {
       $3 = (1 << $2_1) - 1 & $4 >>> 32 - $2_1 | $5 << $2_1;
       $1_1 = $4 << $2_1;
      }
      wasm2js_scratch_store_i32(0, $1_1 | 0);
      wasm2js_scratch_store_i32(1, $3 | $8_1);
      return +wasm2js_scratch_load_f64();
     }
     if (($2_1 | 0) <= 0) {
      $4 = $7_1;
      $3 = $6_1;
      $9_1 = 1 - $2_1 | 0;
      $2_1 = $9_1 & 31;
      if (($9_1 & 63) >>> 0 >= 32) {
       $5 = $3 << $2_1;
       $1_1 = 0;
      } else {
       $5 = (1 << $2_1) - 1 & $3 >>> 32 - $2_1 | $4 << $2_1;
       $1_1 = $3 << $2_1;
      }
      $7_1 = $5 & 1048575;
      wasm2js_scratch_store_i32(0, $1_1 | 0);
      wasm2js_scratch_store_i32(1, $7_1 | $10_1 << 20 | $8_1);
      return +wasm2js_scratch_load_f64();
     }
     $2_1 = $6_1;
     wasm2js_scratch_store_i32(0, $2_1 | 0);
     $8_1 = $7_1 + ($1_1 << 20) | 0;
     wasm2js_scratch_store_i32(1, ($2_1 >>> 0 < $2_1 >>> 0 ? $8_1 + 1 | 0 : $8_1) | 0);
     return +wasm2js_scratch_load_f64();
    }
    $10_1 = 0 - $1_1 | 0;
    if ((0 - $2_1 | 0) < ($1_1 | 0)) {
     break block5
    }
    if (($1_1 | 0) < (-52 - $2_1 | 0)) {
     wasm2js_scratch_store_i32(0, 0);
     wasm2js_scratch_store_i32(1, $8_1 | 0);
     return +wasm2js_scratch_load_f64();
    }
    $5 = $7_1 & 1048575 | (($2_1 | 0) > 0 ? 1048576 : 0);
    $9_1 = $6_1;
    $1_1 = 1 - ($1_1 + $2_1 | 0) | 0;
    $1_1 = (($1_1 | 0) > ($10_1 | 0) ? $10_1 : $1_1) - 1 | 0;
    $3 = $1_1 & 31;
    if (($1_1 & 63) >>> 0 >= 32) {
     $4 = 0;
     $5 = $5 >>> $3 | 0;
    } else {
     $4 = $5 >>> $3 | 0;
     $5 = ((1 << $3) - 1 & $5) << 32 - $3 | $9_1 >>> $3;
    }
    $3 = $5 + 1 | 0;
    $2_1 = $4;
    $2_1 = $3 ? $2_1 : $2_1 + 1 | 0;
    $5 = $2_1 >>> 1 | 0;
    $2_1 = ($2_1 & 1) << 31 | $3 >>> 1;
    __inlined_func$__wasm_ctz_i64$21 : {
     if ($7_1 | $6_1) {
      $4 = $6_1 - 1 | 0;
      $6_1 = Math_clz32($6_1 ^ $4) + 32 | 0;
      $3 = $7_1 - 1 | 0;
      $4 = Math_clz32((($4 | 0) != -1 ? $3 + 1 | 0 : $3) ^ $7_1);
      $4 = ($4 | 0) == 32 ? $6_1 : $4;
      i64toi32_i32$HIGH_BITS = 0 - ($4 >>> 0 > 63) | 0;
      $6_1 = 63 - $4 | 0;
      break __inlined_func$__wasm_ctz_i64$21;
     }
     i64toi32_i32$HIGH_BITS = 0;
     $6_1 = 64;
    }
    wasm2js_scratch_store_i32(0, $2_1 & (($6_1 | 0) == ($1_1 & 63) & !i64toi32_i32$HIGH_BITS ^ -1));
    wasm2js_scratch_store_i32(1, $5 | 0);
    wasm2js_scratch_store_f64(+wasm2js_scratch_load_f64());
    $8_1 = wasm2js_scratch_load_i32(1) | 0;
    $1_1 = wasm2js_scratch_load_i32(0) | 0;
    wasm2js_scratch_store_f64(+$0);
    $2_1 = wasm2js_scratch_load_i32(1) | 0;
    wasm2js_scratch_load_i32(0) | 0;
    wasm2js_scratch_store_i32(0, $1_1 | 0);
    wasm2js_scratch_store_i32(1, $8_1 & 2147483647 | $2_1 & -2147483648);
    $0 = +wasm2js_scratch_load_f64();
   }
   return $0;
  }
  $5 = 0;
  wasm2js_scratch_store_i32(0, $6_1 - $5 | 0);
  wasm2js_scratch_store_i32(1, $7_1 - (($10_1 << 20) + ($5 >>> 0 > $6_1 >>> 0) | 0) | 0);
  return +wasm2js_scratch_load_f64();
 }
 
 function $40($0) {
  var $1_1 = 0.0, $2_1 = 0.0, $3 = 0.0, $4 = 0, $5 = 0, $6_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  $5 = (wasm2js_scratch_store_f32($0), wasm2js_scratch_load_i32(2));
  $4 = $5 & 2147483647;
  block1 : {
   if ($4 >>> 0 <= 1061752794) {
    if ($4 >>> 0 < 964689920) {
     break block1
    }
    $2_1 = +$0;
    $1_1 = $2_1 * $2_1;
    $3 = $1_1 * $2_1;
    $0 = Math_fround($3 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($3 * ($1_1 * .008333329385889463 + -.16666666641626524) + $2_1));
    break block1;
   }
   block3 : {
    block5 : {
     block4 : {
      if ($4 >>> 0 >= 1081824210) {
       if ($4 >>> 0 >= 1088565718) {
        break block3
       }
       $1_1 = +$0;
       if ($4 >>> 0 >= 1085271520) {
        break block4
       }
       if (($5 | 0) >= 0) {
        break block5
       }
       $1_1 = $1_1 + 4.71238898038469;
       $1_1 = $1_1 * $1_1;
       $2_1 = $1_1 * $1_1;
       $0 = Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
       break block1;
      }
      $1_1 = +$0;
      if ($4 >>> 0 >= 1075235812) {
       $2_1 = (($5 | 0) >= 0 ? -3.141592653589793 : 3.141592653589793) + $1_1;
       $1_1 = $2_1 * $2_1;
       $3 = $1_1 * -$2_1;
       $0 = Math_fround($3 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($3 * ($1_1 * .008333329385889463 + -.16666666641626524) - $2_1));
       break block1;
      }
      if (($5 | 0) < 0) {
       $1_1 = $1_1 + 1.5707963267948966;
       $1_1 = $1_1 * $1_1;
       $2_1 = $1_1 * $1_1;
       $0 = Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
       break block1;
      }
      $1_1 = $1_1 + -1.5707963267948966;
      $1_1 = $1_1 * $1_1;
      $2_1 = $1_1 * $1_1;
      $0 = Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
      break block1;
     }
     $2_1 = (($5 | 0) >= 0 ? -6.283185307179586 : 6.283185307179586) + $1_1;
     $1_1 = $2_1 * $2_1;
     $3 = $2_1 * $1_1;
     $0 = Math_fround($3 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($2_1 + $3 * ($1_1 * .008333329385889463 + -.16666666641626524)));
     break block1;
    }
    $1_1 = $1_1 + -4.71238898038469;
    $1_1 = $1_1 * $1_1;
    $2_1 = $1_1 * $1_1;
    $0 = Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
    break block1;
   }
   if ($4 >>> 0 <= 2139095039) {
    $4 = $37($0, $6_1 + 8 | 0);
    $1_1 = HEAPF64[$6_1 + 8 >> 3];
    block12 : {
     switch (($4 & 3) - 1 | 0) {
     default:
      $2_1 = $1_1 * $1_1;
      $3 = $1_1 * $2_1;
      $0 = Math_fround($3 * ($2_1 * $2_1) * ($2_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($1_1 + $3 * ($2_1 * .008333329385889463 + -.16666666641626524)));
      break block1;
     case 0:
      $1_1 = $1_1 * $1_1;
      $2_1 = $1_1 * $1_1;
      $0 = Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
      break block1;
     case 1:
      $2_1 = $1_1 * $1_1;
      $3 = $2_1 * -$1_1;
      $0 = Math_fround($3 * ($2_1 * $2_1) * ($2_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($3 * ($2_1 * .008333329385889463 + -.16666666641626524) - $1_1));
      break block1;
     case 2:
      break block12;
     };
    }
    $1_1 = $1_1 * $1_1;
    $2_1 = $1_1 * $1_1;
    $0 = Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
    break block1;
   }
   $0 = Math_fround($0 - $0);
  }
  global$0 = $6_1 + 16 | 0;
  return $0;
 }
 
 function $43($0) {
  var $1_1 = 0, $2_1 = Math_fround(0), $3 = 0, $4 = 0, $5 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8_1 = Math_fround(0);
  block6 : {
   block : {
    if ($0 != $0) {
     break block
    }
    $3 = (wasm2js_scratch_store_f32($0), wasm2js_scratch_load_i32(2));
    $4 = $3 >>> 31 | 0;
    block8 : {
     block9 : {
      block4 : {
       block7 : {
        block3 : {
         block2 : {
          $1_1 = $3 & 2147483647;
          if ($1_1 >>> 0 <= 1118743631) {
           if ($1_1 >>> 0 <= 1051816472) {
            break block2
           }
           if ($1_1 >>> 0 <= 1065686418) {
            break block3
           }
           break block4;
          }
          if ($1_1 >>> 0 > 2139095040) {
           break block
          }
          block5 : {
           if (($3 | 0) < 0) {
            break block5
           }
           if ($1_1 >>> 0 < 1118925336) {
            break block5
           }
           return Math_fround($0 * Math_fround(1701411834604692317316873.0e14));
          }
          if (($3 | 0) >= 0) {
           break block4
          }
          $2_1 = Math_fround(0.0);
          if ($1_1 >>> 0 > 1120924084) {
           break block6
          }
          break block4;
         }
         if ($1_1 >>> 0 <= 956301312) {
          break block7
         }
         $1_1 = 0;
         $2_1 = $0;
         break block8;
        }
        $1_1 = !$4 - $4 | 0;
        break block9;
       }
       return Math_fround($0 + Math_fround(1.0));
      }
      $2_1 = Math_fround(Math_fround($0 * Math_fround(1.4426950216293335)) + HEAPF32[($4 << 2) + 265864 >> 2]);
      if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
       $1_1 = ~~$2_1;
       break block9;
      }
      $1_1 = -2147483648;
     }
     $2_1 = Math_fround($1_1 | 0);
     $0 = Math_fround($0 + Math_fround($2_1 * Math_fround(-.693145751953125)));
     $7_1 = Math_fround($2_1 * Math_fround(1.428606765330187e-06));
     $2_1 = Math_fround($0 - $7_1);
    }
    $8_1 = $0;
    $0 = Math_fround($2_1 * $2_1);
    $0 = Math_fround($2_1 - Math_fround($0 * Math_fround(Math_fround($0 * Math_fround(-2.7667332906275988e-03)) + Math_fround(.16666625440120697))));
    $2_1 = Math_fround(Math_fround($8_1 + Math_fround(Math_fround(Math_fround($2_1 * $0) / Math_fround(Math_fround(2.0) - $0)) - $7_1)) + Math_fround(1.0));
    if (!$1_1) {
     break block6
    }
    __inlined_func$44$22 : {
     block50 : {
      block1 : {
       if ($2_1 != $2_1) {
        break block1
       }
       $4 = (wasm2js_scratch_store_f32($2_1), wasm2js_scratch_load_i32(2));
       if (($4 & 2147483647) >>> 0 >= 2139095040) {
        break block1
       }
       $6_1 = $4 & -2147483648;
       $3 = $4 << 1;
       $5 = $3 >>> 24 | 0;
       $3 = $5 ? $5 : 8 - Math_clz32($3) | 0;
       if (($1_1 | 0) >= 0) {
        if (($1_1 | 0) > (254 - $3 | 0)) {
         $0 = (wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($2_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 2139095040), wasm2js_scratch_load_f32());
         break __inlined_func$44$22;
        }
        $5 = $1_1 + $3 | 0;
        $0 = (wasm2js_scratch_store_i32(2, $6_1 | $4 << $1_1), wasm2js_scratch_load_f32());
        if (($5 | 0) <= 0) {
         break __inlined_func$44$22
        }
        if (($3 | 0) <= 0) {
         $0 = (wasm2js_scratch_store_i32(2, $6_1 | ($4 << 1 - $3 & 8388607 | $5 << 23)), wasm2js_scratch_load_f32());
         break __inlined_func$44$22;
        }
        $0 = (wasm2js_scratch_store_i32(2, $4 + ($1_1 << 23) | 0), wasm2js_scratch_load_f32());
        break __inlined_func$44$22;
       }
       if ((0 - $3 | 0) < ($1_1 | 0)) {
        break block50
       }
       $0 = (wasm2js_scratch_store_i32(2, $6_1), wasm2js_scratch_load_f32());
       if (($1_1 | 0) < (-23 - $3 | 0)) {
        break __inlined_func$44$22
       }
       $5 = 0 - $1_1 | 0;
       $1_1 = 1 - ($1_1 + $3 | 0) | 0;
       $1_1 = (($1_1 | 0) > ($5 | 0) ? $5 : $1_1) - 1 | 0;
       $5 = (($4 & 8388607 | (($3 | 0) > 0 ? 8388608 : 0)) >>> $1_1 | 0) + 1 >>> 1 | 0;
       __inlined_func$__wasm_ctz_i32$23 : {
        if ($4) {
         $3 = 31 - Math_clz32($4 ^ $4 - 1) | 0;
         break __inlined_func$__wasm_ctz_i32$23;
        }
        $3 = 32;
       }
       $2_1 = (wasm2js_scratch_store_i32(2, $5 & (($3 | 0) == ($1_1 & 31) ^ -1) | (wasm2js_scratch_store_f32($2_1), wasm2js_scratch_load_i32(2)) & -2147483648), wasm2js_scratch_load_f32());
      }
      $0 = $2_1;
      break __inlined_func$44$22;
     }
     $0 = (wasm2js_scratch_store_i32(2, $4 + ($1_1 << 23) | 0), wasm2js_scratch_load_f32());
    }
    return $0;
   }
   $2_1 = $0;
  }
  return $2_1;
 }
 
 function $46($0) {
  var $1_1 = 0.0, $2_1 = 0.0, $3 = 0.0, $4 = Math_fround(0), $5 = 0, $6_1 = 0, $7_1 = 0;
  $7_1 = global$0 - 16 | 0;
  global$0 = $7_1;
  $6_1 = (wasm2js_scratch_store_f32($0), wasm2js_scratch_load_i32(2));
  $5 = $6_1 & 2147483647;
  block1 : {
   if ($5 >>> 0 <= 1061752794) {
    $4 = Math_fround(1.0);
    if ($5 >>> 0 < 964689920) {
     break block1
    }
    $1_1 = +$0;
    $1_1 = $1_1 * $1_1;
    $2_1 = $1_1 * $1_1;
    $4 = Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
    break block1;
   }
   block5 : {
    block3 : {
     block4 : {
      if ($5 >>> 0 >= 1081824210) {
       if ($5 >>> 0 >= 1088565718) {
        break block3
       }
       if ($5 >>> 0 <= 1085271519) {
        break block4
       }
       $1_1 = (($6_1 | 0) >= 0 ? -6.283185307179586 : 6.283185307179586) + +$0;
       $1_1 = $1_1 * $1_1;
       $2_1 = $1_1 * $1_1;
       $4 = Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
       break block1;
      }
      $1_1 = +$0;
      if ($5 >>> 0 > 1075235811) {
       break block5
      }
      if (($6_1 | 0) < 0) {
       $2_1 = $1_1 + 1.5707963267948966;
       $1_1 = $2_1 * $2_1;
       $3 = $2_1 * $1_1;
       $4 = Math_fround($3 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($2_1 + $3 * ($1_1 * .008333329385889463 + -.16666666641626524)));
       break block1;
      }
      $2_1 = 1.5707963267948966 - $1_1;
      $1_1 = $2_1 * $2_1;
      $3 = $2_1 * $1_1;
      $4 = Math_fround($3 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($2_1 + $3 * ($1_1 * .008333329385889463 + -.16666666641626524)));
      break block1;
     }
     if (($6_1 | 0) < 0) {
      $2_1 = -4.71238898038469 - +$0;
      $1_1 = $2_1 * $2_1;
      $3 = $2_1 * $1_1;
      $4 = Math_fround($3 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($2_1 + $3 * ($1_1 * .008333329385889463 + -.16666666641626524)));
      break block1;
     }
     $2_1 = +$0 + -4.71238898038469;
     $1_1 = $2_1 * $2_1;
     $3 = $2_1 * $1_1;
     $4 = Math_fround($3 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($2_1 + $3 * ($1_1 * .008333329385889463 + -.16666666641626524)));
     break block1;
    }
    if ($5 >>> 0 <= 2139095039) {
     $5 = $37($0, $7_1 + 8 | 0);
     $1_1 = HEAPF64[$7_1 + 8 >> 3];
     block12 : {
      switch (($5 & 3) - 1 | 0) {
      default:
       $1_1 = $1_1 * $1_1;
       $2_1 = $1_1 * $1_1;
       $4 = Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
       break block1;
      case 0:
       $2_1 = $1_1 * $1_1;
       $3 = $2_1 * -$1_1;
       $4 = Math_fround($3 * ($2_1 * $2_1) * ($2_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($3 * ($2_1 * .008333329385889463 + -.16666666641626524) - $1_1));
       break block1;
      case 1:
       $1_1 = $1_1 * $1_1;
       $2_1 = $1_1 * $1_1;
       $4 = Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
       break block1;
      case 2:
       break block12;
      };
     }
     $2_1 = $1_1 * $1_1;
     $3 = $1_1 * $2_1;
     $4 = Math_fround($3 * ($2_1 * $2_1) * ($2_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($1_1 + $3 * ($2_1 * .008333329385889463 + -.16666666641626524)));
     break block1;
    }
    $4 = Math_fround($0 - $0);
    break block1;
   }
   $1_1 = (($6_1 | 0) >= 0 ? -3.141592653589793 : 3.141592653589793) + $1_1;
   $1_1 = $1_1 * $1_1;
   $2_1 = $1_1 * $1_1;
   $4 = Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
  }
  $0 = $4;
  global$0 = $7_1 + 16 | 0;
  return $0;
 }
 
 bufferView = HEAPU8;
 initActiveSegments(imports);
 function __wasm_memory_size() {
  return buffer.byteLength >> 16;
 }
 
 function __wasm_memory_grow(pagesToAdd) {
  pagesToAdd = pagesToAdd | 0;
  var oldPages = __wasm_memory_size() | 0;
  var newPages = oldPages + pagesToAdd | 0;
  if ((oldPages <= newPages) && (newPages < 65536)) {
   if (oldPages < newPages) {
    var newBuffer = new ArrayBuffer(newPages << 16);
    var newHEAP8 = new Int8Array(newBuffer);
    newHEAP8.set(HEAP8);
    HEAP8 = new Int8Array(newBuffer);
    HEAP16 = new Int16Array(newBuffer);
    HEAP32 = new Int32Array(newBuffer);
    HEAPU8 = new Uint8Array(newBuffer);
    HEAPU16 = new Uint16Array(newBuffer);
    HEAPU32 = new Uint32Array(newBuffer);
    HEAPF32 = new Float32Array(newBuffer);
    HEAPF64 = new Float64Array(newBuffer);
    buffer = newBuffer;
    bufferView = HEAPU8;
   }
   return oldPages;
  }
  return -1;
 }
 
 return {
  "memory": Object.create(Object.prototype, {
   "grow": {
    "value": __wasm_memory_grow
   }, 
   "buffer": {
    "get": function () {
     return buffer;
    }
    
   }
  }), 
  "_initialize": $1, 
  "params": $7, 
  "farP": $8, 
  "farSP": $9, 
  "setup": $10, 
  "farland": $11, 
  "midH": $16, 
  "midA": $17, 
  "midB": $18, 
  "midC": $19, 
  "mid": $20, 
  "blkH": $25, 
  "blkA": $26, 
  "blkB": $27, 
  "blkC": $28, 
  "blkT": $29, 
  "blkR": $30, 
  "block": $31
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var _initialize = retasmFunc._initialize;
export var params = retasmFunc.params;
export var farP = retasmFunc.farP;
export var farSP = retasmFunc.farSP;
export var setup = retasmFunc.setup;
export var farland = retasmFunc.farland;
export var midH = retasmFunc.midH;
export var midA = retasmFunc.midA;
export var midB = retasmFunc.midB;
export var midC = retasmFunc.midC;
export var mid = retasmFunc.mid;
export var blkH = retasmFunc.blkH;
export var blkA = retasmFunc.blkA;
export var blkB = retasmFunc.blkB;
export var blkC = retasmFunc.blkC;
export var blkT = retasmFunc.blkT;
export var blkR = retasmFunc.blkR;
export var block = retasmFunc.block;
