if(typeof keyman === 'undefined') {
  console.log('Keyboard requires KeymanWeb 10.0 or later');
  if(typeof tavultesoft !== 'undefined') tavultesoft.keymanweb.util.alert("This keyboard requires KeymanWeb 10.0 or later");
} else {
KeymanWeb.KR(new Keyboard_kaisadilla_ipa());
}
function Keyboard_kaisadilla_ipa()
{
  var modCodes = keyman.osk.modifierCodes;
  var keyCodes = keyman.osk.keyCodes;

  this._v=(typeof keyman!="undefined"&&typeof keyman.version=="string")?parseInt(keyman.version,10):9;
  this.KI="Keyboard_kaisadilla_ipa";
  this.KN="IPA by Kaisadilla";
  this.KMINVER="10.0";
  this.KV={F:' 1em "Arial"',K102:1};
  this.KV.KLS={

  };
  this.KV.BK=(function(x){
    var
      empty=Array.apply(null, Array(65)).map(String.prototype.valueOf,""),
      result=[], v, i,
      modifiers=['default','shift','ctrl','shift-ctrl','alt','shift-alt','ctrl-alt','shift-ctrl-alt'];
    for(i=modifiers.length-1;i>=0;i--) {
      v = x[modifiers[i]];
      if(v || result.length > 0) {
        result=(v ? v : empty).slice().concat(result);
      }
    }
    return result;
  })(this.KV.KLS);
  this.KDU=1;
  this.KH='';
  this.KM=0;
  this.KBVER="1.0";
  this.KMBM=modCodes.RALT | modCodes.SHIFT /* 0x0018 */;
  this.KS=1;
  this.KVKL={
  "phone": {
    "font": "Tahoma",
    "layer": [
      {
        "id": "default",
        "row": [
          {
            "id": "1",
            "key": [
              {
                "id": "K_Q",
                "text": "q"
              },
              {
                "id": "K_W",
                "text": "w"
              },
              {
                "id": "K_E",
                "text": "e"
              },
              {
                "id": "K_R",
                "text": "r"
              },
              {
                "id": "K_T",
                "text": "t"
              },
              {
                "id": "K_Y",
                "text": "y"
              },
              {
                "id": "K_U",
                "text": "u"
              },
              {
                "id": "K_I",
                "text": "i"
              },
              {
                "id": "K_O",
                "text": "o"
              },
              {
                "id": "K_P",
                "text": "p"
              }
            ]
          },
          {
            "id": "2",
            "key": [
              {
                "id": "K_A",
                "text": "a",
                "pad": "50"
              },
              {
                "id": "K_S",
                "text": "s"
              },
              {
                "id": "K_D",
                "text": "d"
              },
              {
                "id": "K_F",
                "text": "f"
              },
              {
                "id": "K_G",
                "text": "g"
              },
              {
                "id": "K_H",
                "text": "h"
              },
              {
                "id": "K_J",
                "text": "j"
              },
              {
                "id": "K_K",
                "text": "k"
              },
              {
                "id": "K_L",
                "text": "l"
              },
              {
                "width": "10",
                "sp": "10"
              }
            ]
          },
          {
            "id": "3",
            "key": [
              {
                "id": "K_SHIFT",
                "text": "*Shift*",
                "sp": "1",
                "nextlayer": "shift"
              },
              {
                "id": "K_Z",
                "text": "z"
              },
              {
                "id": "K_X",
                "text": "x"
              },
              {
                "id": "K_C",
                "text": "c"
              },
              {
                "id": "K_V",
                "text": "v"
              },
              {
                "id": "K_B",
                "text": "b"
              },
              {
                "id": "K_N",
                "text": "n"
              },
              {
                "id": "K_M",
                "text": "m"
              },
              {
                "id": "K_PERIOD",
                "text": ".",
                "sk": [
                  {
                    "text": ",",
                    "id": "K_COMMA"
                  },
                  {
                    "text": "!",
                    "id": "K_1",
                    "layer": "shift"
                  },
                  {
                    "text": "?",
                    "id": "K_SLASH",
                    "layer": "shift"
                  },
                  {
                    "text": "'",
                    "id": "K_QUOTE"
                  },
                  {
                    "text": "\"",
                    "id": "K_QUOTE",
                    "layer": "shift"
                  },
                  {
                    "text": "\\",
                    "id": "K_BKSLASH"
                  },
                  {
                    "text": ":",
                    "id": "K_COLON",
                    "layer": "shift"
                  },
                  {
                    "text": ";",
                    "id": "K_COLON"
                  }
                ]
              },
              {
                "id": "K_BKSP",
                "text": "*BkSp*",
                "width": "100",
                "sp": "1"
              }
            ]
          },
          {
            "id": "4",
            "key": [
              {
                "id": "K_NUMLOCK",
                "text": "*123*",
                "width": "150",
                "sp": "1",
                "nextlayer": "numeric"
              },
              {
                "id": "K_LOPT",
                "text": "*Menu*",
                "width": "120",
                "sp": "1"
              },
              {
                "id": "K_SPACE",
                "width": "610"
              },
              {
                "id": "K_ENTER",
                "text": "*Enter*",
                "width": "150",
                "sp": "1"
              }
            ]
          }
        ]
      },
      {
        "id": "shift",
        "row": [
          {
            "id": "1",
            "key": [
              {
                "id": "K_Q",
                "text": "Q"
              },
              {
                "id": "K_W",
                "text": "W"
              },
              {
                "id": "K_E",
                "text": "E"
              },
              {
                "id": "K_R",
                "text": "R"
              },
              {
                "id": "K_T",
                "text": "T"
              },
              {
                "id": "K_Y",
                "text": "Y"
              },
              {
                "id": "K_U",
                "text": "U"
              },
              {
                "id": "K_I",
                "text": "I"
              },
              {
                "id": "K_O",
                "text": "O"
              },
              {
                "id": "K_P",
                "text": "P"
              }
            ]
          },
          {
            "id": "2",
            "key": [
              {
                "id": "K_A",
                "text": "A",
                "pad": "50"
              },
              {
                "id": "K_S",
                "text": "S"
              },
              {
                "id": "K_D",
                "text": "D"
              },
              {
                "id": "K_F",
                "text": "F"
              },
              {
                "id": "K_G",
                "text": "G"
              },
              {
                "id": "K_H",
                "text": "H"
              },
              {
                "id": "K_J",
                "text": "J"
              },
              {
                "id": "K_K",
                "text": "K"
              },
              {
                "id": "K_L",
                "text": "L"
              },
              {
                "width": "10",
                "sp": "10"
              }
            ]
          },
          {
            "id": "3",
            "key": [
              {
                "id": "K_SHIFT",
                "text": "*Shift*",
                "sp": "2",
                "nextlayer": "default"
              },
              {
                "id": "K_Z",
                "text": "Z"
              },
              {
                "id": "K_X",
                "text": "X"
              },
              {
                "id": "K_C",
                "text": "C"
              },
              {
                "id": "K_V",
                "text": "V"
              },
              {
                "id": "K_B",
                "text": "B"
              },
              {
                "id": "K_N",
                "text": "N"
              },
              {
                "id": "K_M",
                "text": "M"
              },
              {
                "id": "K_PERIOD",
                "text": ".",
                "layer": "default",
                "sk": [
                  {
                    "text": ",",
                    "id": "K_COMMA",
                    "layer": "default"
                  },
                  {
                    "text": "!",
                    "id": "K_1",
                    "layer": "shift"
                  },
                  {
                    "text": "?",
                    "id": "K_SLASH",
                    "layer": "shift"
                  },
                  {
                    "text": "'",
                    "id": "K_QUOTE",
                    "layer": "default"
                  },
                  {
                    "text": "\"",
                    "id": "K_QUOTE",
                    "layer": "shift"
                  },
                  {
                    "text": "\\",
                    "id": "K_BKSLASH",
                    "layer": "default"
                  },
                  {
                    "text": ":",
                    "id": "K_COLON",
                    "layer": "shift"
                  },
                  {
                    "text": ";",
                    "id": "K_COLON",
                    "layer": "default"
                  }
                ]
              },
              {
                "id": "K_BKSP",
                "text": "*BkSp*",
                "sp": "1"
              }
            ]
          },
          {
            "id": "4",
            "key": [
              {
                "id": "K_NUMLOCK",
                "text": "*123*",
                "width": "150",
                "sp": "1",
                "nextlayer": "numeric"
              },
              {
                "id": "K_LOPT",
                "text": "*Menu*",
                "width": "120",
                "sp": "1"
              },
              {
                "id": "K_SPACE",
                "width": "610"
              },
              {
                "id": "K_ENTER",
                "text": "*Enter*",
                "width": "150",
                "sp": "1"
              }
            ]
          }
        ]
      },
      {
        "id": "numeric",
        "row": [
          {
            "id": "1",
            "key": [
              {
                "id": "K_1",
                "text": "1"
              },
              {
                "id": "K_2",
                "text": "2"
              },
              {
                "id": "K_3",
                "text": "3"
              },
              {
                "id": "K_4",
                "text": "4"
              },
              {
                "id": "K_5",
                "text": "5"
              },
              {
                "id": "K_6",
                "text": "6"
              },
              {
                "id": "K_7",
                "text": "7"
              },
              {
                "id": "K_8",
                "text": "8"
              },
              {
                "id": "K_9",
                "text": "9"
              },
              {
                "id": "K_0",
                "text": "0"
              }
            ]
          },
          {
            "id": "2",
            "key": [
              {
                "id": "K_4",
                "layer": "shift",
                "text": "$",
                "pad": "50"
              },
              {
                "id": "K_2",
                "layer": "shift",
                "text": "@"
              },
              {
                "id": "K_3",
                "layer": "shift",
                "text": "#"
              },
              {
                "id": "K_5",
                "layer": "shift",
                "text": "%"
              },
              {
                "id": "K_7",
                "layer": "shift",
                "text": "&"
              },
              {
                "id": "K_HYPHEN",
                "layer": "shift",
                "text": "_"
              },
              {
                "id": "K_EQUAL",
                "text": "=",
                "layer": "default"
              },
              {
                "id": "K_BKSLASH",
                "layer": "shift",
                "text": "|"
              },
              {
                "id": "K_BKSLASH",
                "text": "\\",
                "layer": "default"
              },
              {
                "width": "10",
                "sp": "10"
              }
            ]
          },
          {
            "id": "3",
            "key": [
              {
                "id": "K_LBRKT",
                "text": "[",
                "pad": "110",
                "sk": [
                  {
                    "id": "U_00AB",
                    "text": "«"
                  },
                  {
                    "id": "K_COMMA",
                    "text": "<",
                    "layer": "shift"
                  },
                  {
                    "id": "K_LBRKT",
                    "text": "{",
                    "layer": "shift"
                  }
                ]
              },
              {
                "id": "K_9",
                "layer": "shift",
                "text": "("
              },
              {
                "id": "K_0",
                "layer": "shift",
                "text": ")"
              },
              {
                "id": "K_RBRKT",
                "text": "]",
                "sk": [
                  {
                    "id": "U_00BB",
                    "text": "»"
                  },
                  {
                    "id": "K_PERIOD",
                    "text": ">",
                    "layer": "shift"
                  },
                  {
                    "id": "K_RBRKT",
                    "text": "}",
                    "layer": "shift"
                  }
                ]
              },
              {
                "id": "K_EQUAL",
                "layer": "shift",
                "text": "+"
              },
              {
                "id": "K_HYPHEN",
                "text": "-"
              },
              {
                "id": "K_8",
                "layer": "shift",
                "text": "*"
              },
              {
                "id": "K_SLASH",
                "text": "/"
              },
              {
                "id": "K_BKSP",
                "text": "*BkSp*",
                "width": "100",
                "sp": "1"
              }
            ]
          },
          {
            "id": "4",
            "key": [
              {
                "id": "K_LOWER",
                "text": "*abc*",
                "width": "150",
                "sp": "1",
                "nextlayer": "default"
              },
              {
                "id": "K_LOPT",
                "text": "*Menu*",
                "width": "120",
                "sp": "1"
              },
              {
                "id": "K_SPACE",
                "width": "610"
              },
              {
                "id": "K_ENTER",
                "text": "*Enter*",
                "width": "150",
                "sp": "1"
              }
            ]
          }
        ]
      }
    ],
    "displayUnderlying": false
  }
};
  this.s_cycle_a_12="aæɒɑɐä";
  this.s_cycle_a_2_13="æɒɑɐäa";
  this.s_cycle_b_14="bβʙ";
  this.s_cycle_b_2_15="βʙb";
  this.s_cycle_c_16="cʧʦʨ";
  this.s_cycle_c_2_17="ʧʦʨc";
  this.s_cycle_d_18="dðʤʣʥɖ";
  this.s_cycle_d_2_19="ðʤʣʥɖd";
  this.s_cycle_e_20="eəɛɜɞ";
  this.s_cycle_e_2_21="əɛɜɞe";
  this.s_cycle_f_22="fɸʩ𝼀";
  this.s_cycle_f_2_23="ɸʩ𝼀f";
  this.s_cycle_g_24="gɣɢ𝼂";
  this.s_cycle_g_2_25="ɣɢ𝼂g";
  this.s_cycle_h_26="hɦħɧʜ";
  this.s_cycle_h_2_27="ɦħɧʜh";
  this.s_cycle_i_28="iɪɤɨ";
  this.s_cycle_i_2_29="ɪɤɨi";
  this.s_cycle_j_30="jʝɟ";
  this.s_cycle_j_2_31="ʝɟj";
  this.s_cycle_k_32="kʎʟ𝼆𝼄𝼃";
  this.s_cycle_k_2_33="ʎʟ𝼆𝼄𝼃k";
  this.s_cycle_l_34="lɫɬɮɭꞎ𝼅";
  this.s_cycle_l_2_35="ɫɬɮɭꞎ𝼅l";
  this.s_cycle_m_36="mɱ";
  this.s_cycle_m_2_37="ɱm";
  this.s_cycle_n_38="nŋɲɳɴ";
  this.s_cycle_n_2_39="ŋɲɳɴn";
  this.s_cycle_o_40="oøɔʌœɶ";
  this.s_cycle_o_2_41="øɔʌœɶo";
  this.s_cycle_p_42="pɺ𝼈ɽ𝼁𝼇";
  this.s_cycle_p_2_43="ɺ𝼈ɽ𝼁𝼇p";
  this.s_cycle_q_44="qʔʕʡʢꞯ";
  this.s_cycle_q_2_45="ʔʕʡʢꞯq";
  this.s_cycle_r_46="rɾʁɹʀɻ";
  this.s_cycle_r_2_47="ɾʁɹʀɻr";
  this.s_cycle_s_48="sʃʂɕʪ";
  this.s_cycle_s_2_49="ʃʂɕʪs";
  this.s_cycle_t_50="tθʈ";
  this.s_cycle_t_2_51="θʈt";
  this.s_cycle_u_52="uɯʊʉ";
  this.s_cycle_u_2_53="ɯʊʉu";
  this.s_cycle_v_54="vʋⱱ";
  this.s_cycle_v_2_55="ʋⱱv";
  this.s_cycle_w_56="wɰɥʬʭ";
  this.s_cycle_w_2_57="ɰɥʬʭw";
  this.s_cycle_x_58="xçχ";
  this.s_cycle_x_2_59="çχx";
  this.s_cycle_y_60="yʏɘɵ";
  this.s_cycle_y_2_61="ʏɘɵy";
  this.s_cycle_z_62="zʒʐʑʫ";
  this.s_cycle_z_2_63="ʒʐʑʫz";
  this.s_cycle_dia1_64="̃˞̘̙̹̜";
  this.s_cycle_dia1_2_65="˞̘̙̹̜̃";
  this.s_cycle_comma_66="ˈˌ";
  this.s_cycle_comma_2_67="ˌˈ";
  this.s_cycle_period_68=".ː̆ˑ";
  this.s_cycle_period_2_69="ː̆ˑ.";
  this.s_cycle_slash_70="-‿͜͡";
  this.s_cycle_slash_2_71="‿͜͡-";
  this.KVER="18.0.243.0";
  this.KVS=[];
  this.gs=function(t,e) {
    return this.g_main_0(t,e);
  };
  this.gs=function(t,e) {
    return this.g_main_0(t,e);
  };
  this.g_main_0=function(t,e) {
    var k=KeymanWeb,r=0,m=0;
    if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_oE2 /* 0xE2 */)) {
      if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_a_2_13}])){
        r=m=1;   // Line 29
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_a_12,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_b_2_15}])){
        r=m=1;   // Line 43
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_b_14,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_c_2_17}])){
        r=m=1;   // Line 58
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_c_16,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_d_2_19}])){
        r=m=1;   // Line 73
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_d_18,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_e_2_21}])){
        r=m=1;   // Line 88
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_e_20,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_f_2_23}])){
        r=m=1;   // Line 103
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_f_22,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_g_2_25}])){
        r=m=1;   // Line 118
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_g_24,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_h_2_27}])){
        r=m=1;   // Line 133
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_h_26,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_i_2_29}])){
        r=m=1;   // Line 148
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_i_28,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_j_2_31}])){
        r=m=1;   // Line 162
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_j_30,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_k_2_33}])){
        r=m=1;   // Line 177
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_k_32,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_l_2_35}])){
        r=m=1;   // Line 192
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_l_34,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_m_2_37}])){
        r=m=1;   // Line 206
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_m_36,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_n_2_39}])){
        r=m=1;   // Line 221
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_n_38,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_o_2_41}])){
        r=m=1;   // Line 236
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_o_40,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_p_2_43}])){
        r=m=1;   // Line 251
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_p_42,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_q_2_45}])){
        r=m=1;   // Line 266
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_q_44,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_r_2_47}])){
        r=m=1;   // Line 281
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_r_46,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_s_2_49}])){
        r=m=1;   // Line 296
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_s_48,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_t_2_51}])){
        r=m=1;   // Line 310
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_t_50,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_u_2_53}])){
        r=m=1;   // Line 325
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_u_52,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_v_2_55}])){
        r=m=1;   // Line 339
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_v_54,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_w_2_57}])){
        r=m=1;   // Line 353
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_w_56,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_x_2_59}])){
        r=m=1;   // Line 367
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_x_58,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_y_2_61}])){
        r=m=1;   // Line 382
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_y_60,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_z_2_63}])){
        r=m=1;   // Line 397
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_z_62,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_dia1_2_65}])){
        r=m=1;   // Line 478
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_dia1_64,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_comma_2_67}])){
        r=m=1;   // Line 491
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_comma_66,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_period_2_69}])){
        r=m=1;   // Line 506
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_period_68,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_slash_2_71}])){
        r=m=1;   // Line 521
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_slash_70,1,t);
      }
      else if(1){
        r=m=1;   // Line 402
        k.KDC(0,t);
        k.KO(-1,t,"<");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_oE2 /* 0xE2 */)) {
      if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_a_12}])){
        r=m=1;   // Line 30
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_a_2_13,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_b_14}])){
        r=m=1;   // Line 44
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_b_2_15,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_c_16}])){
        r=m=1;   // Line 59
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_c_2_17,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_d_18}])){
        r=m=1;   // Line 74
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_d_2_19,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_e_20}])){
        r=m=1;   // Line 89
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_e_2_21,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_f_22}])){
        r=m=1;   // Line 104
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_f_2_23,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_g_24}])){
        r=m=1;   // Line 119
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_g_2_25,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_h_26}])){
        r=m=1;   // Line 134
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_h_2_27,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_i_28}])){
        r=m=1;   // Line 149
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_i_2_29,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_j_30}])){
        r=m=1;   // Line 163
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_j_2_31,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_k_32}])){
        r=m=1;   // Line 178
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_k_2_33,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_l_34}])){
        r=m=1;   // Line 193
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_l_2_35,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_m_36}])){
        r=m=1;   // Line 207
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_m_2_37,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_n_38}])){
        r=m=1;   // Line 222
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_n_2_39,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_o_40}])){
        r=m=1;   // Line 237
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_o_2_41,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_p_42}])){
        r=m=1;   // Line 252
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_p_2_43,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_q_44}])){
        r=m=1;   // Line 267
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_q_2_45,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_r_46}])){
        r=m=1;   // Line 282
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_r_2_47,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_s_48}])){
        r=m=1;   // Line 297
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_s_2_49,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_t_50}])){
        r=m=1;   // Line 311
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_t_2_51,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_u_52}])){
        r=m=1;   // Line 326
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_u_2_53,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_v_54}])){
        r=m=1;   // Line 340
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_v_2_55,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_w_56}])){
        r=m=1;   // Line 354
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_w_2_57,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_x_58}])){
        r=m=1;   // Line 368
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_x_2_59,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_y_60}])){
        r=m=1;   // Line 383
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_y_2_61,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_z_62}])){
        r=m=1;   // Line 398
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_z_2_63,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_dia1_64}])){
        r=m=1;   // Line 479
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_dia1_2_65,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_comma_66}])){
        r=m=1;   // Line 492
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_comma_2_67,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_period_68}])){
        r=m=1;   // Line 507
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_period_2_69,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_slash_70}])){
        r=m=1;   // Line 522
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_slash_2_71,1,t);
      }
      else if(1){
        r=m=1;   // Line 403
        k.KDC(0,t);
        k.KO(-1,t,">");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_A /* 0x41 */)) {
      if(1){
        r=m=1;   // Line 24
        k.KDC(0,t);
        k.KO(-1,t,"ɒ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_A /* 0x41 */)) {
      if(1){
        r=m=1;   // Line 25
        k.KDC(0,t);
        k.KO(-1,t,"ɐ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_B /* 0x42 */)) {
      if(1){
        r=m=1;   // Line 39
        k.KDC(0,t);
        k.KO(-1,t,"ʙ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_C /* 0x43 */)) {
      if(1){
        r=m=1;   // Line 53
        k.KDC(0,t);
        k.KO(-1,t,"ʦ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_C /* 0x43 */)) {
      if(1){
        r=m=1;   // Line 54
        k.KDC(0,t);
        k.KO(-1,t,"ʨ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_D /* 0x44 */)) {
      if(1){
        r=m=1;   // Line 68
        k.KDC(0,t);
        k.KO(-1,t,"ʤ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_D /* 0x44 */)) {
      if(1){
        r=m=1;   // Line 69
        k.KDC(0,t);
        k.KO(-1,t,"ʣ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_E /* 0x45 */)) {
      if(1){
        r=m=1;   // Line 83
        k.KDC(0,t);
        k.KO(-1,t,"ɛ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_E /* 0x45 */)) {
      if(1){
        r=m=1;   // Line 84
        k.KDC(0,t);
        k.KO(-1,t,"ɜ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_F /* 0x46 */)) {
      if(1){
        r=m=1;   // Line 98
        k.KDC(0,t);
        k.KO(-1,t,"ʩ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_F /* 0x46 */)) {
      if(1){
        r=m=1;   // Line 99
        k.KDC(0,t);
        k.KO(-1,t,"𝼀");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_G /* 0x47 */)) {
      if(1){
        r=m=1;   // Line 113
        k.KDC(0,t);
        k.KO(-1,t,"ɢ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_G /* 0x47 */)) {
      if(1){
        r=m=1;   // Line 114
        k.KDC(0,t);
        k.KO(-1,t,"𝼂");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_H /* 0x48 */)) {
      if(1){
        r=m=1;   // Line 128
        k.KDC(0,t);
        k.KO(-1,t,"ħ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_H /* 0x48 */)) {
      if(1){
        r=m=1;   // Line 129
        k.KDC(0,t);
        k.KO(-1,t,"ɧ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_I /* 0x49 */)) {
      if(1){
        r=m=1;   // Line 143
        k.KDC(0,t);
        k.KO(-1,t,"ɤ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_I /* 0x49 */)) {
      if(1){
        r=m=1;   // Line 144
        k.KDC(0,t);
        k.KO(-1,t,"ɨ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_J /* 0x4A */)) {
      if(1){
        r=m=1;   // Line 158
        k.KDC(0,t);
        k.KO(-1,t,"ɟ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_K /* 0x4B */)) {
      if(1){
        r=m=1;   // Line 172
        k.KDC(0,t);
        k.KO(-1,t,"ʟ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_K /* 0x4B */)) {
      if(1){
        r=m=1;   // Line 173
        k.KDC(0,t);
        k.KO(-1,t,"𝼆");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_L /* 0x4C */)) {
      if(1){
        r=m=1;   // Line 187
        k.KDC(0,t);
        k.KO(-1,t,"ɬ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_L /* 0x4C */)) {
      if(1){
        r=m=1;   // Line 188
        k.KDC(0,t);
        k.KO(-1,t,"ɮ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_M /* 0x4D */)) {
      if(1){
        r=m=1;   // Line 202
        k.KDC(0,t);
        k.KO(-1,t,"ɴ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_N /* 0x4E */)) {
      if(1){
        r=m=1;   // Line 216
        k.KDC(0,t);
        k.KO(-1,t,"ɲ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_N /* 0x4E */)) {
      if(1){
        r=m=1;   // Line 217
        k.KDC(0,t);
        k.KO(-1,t,"ɳ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_O /* 0x4F */)) {
      if(1){
        r=m=1;   // Line 231
        k.KDC(0,t);
        k.KO(-1,t,"ɔ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_O /* 0x4F */)) {
      if(1){
        r=m=1;   // Line 232
        k.KDC(0,t);
        k.KO(-1,t,"ʌ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_P /* 0x50 */)) {
      if(1){
        r=m=1;   // Line 246
        k.KDC(0,t);
        k.KO(-1,t,"𝼈");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_P /* 0x50 */)) {
      if(1){
        r=m=1;   // Line 247
        k.KDC(0,t);
        k.KO(-1,t,"ɽ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_Q /* 0x51 */)) {
      if(1){
        r=m=1;   // Line 261
        k.KDC(0,t);
        k.KO(-1,t,"ʕ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_Q /* 0x51 */)) {
      if(1){
        r=m=1;   // Line 262
        k.KDC(0,t);
        k.KO(-1,t,"ʡ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_R /* 0x52 */)) {
      if(1){
        r=m=1;   // Line 276
        k.KDC(0,t);
        k.KO(-1,t,"ʁ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_R /* 0x52 */)) {
      if(1){
        r=m=1;   // Line 277
        k.KDC(0,t);
        k.KO(-1,t,"ɹ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_S /* 0x53 */)) {
      if(1){
        r=m=1;   // Line 291
        k.KDC(0,t);
        k.KO(-1,t,"ʂ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_S /* 0x53 */)) {
      if(1){
        r=m=1;   // Line 292
        k.KDC(0,t);
        k.KO(-1,t,"ɕ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_T /* 0x54 */)) {
      if(1){
        r=m=1;   // Line 306
        k.KDC(0,t);
        k.KO(-1,t,"ʈ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_U /* 0x55 */)) {
      if(1){
        r=m=1;   // Line 320
        k.KDC(0,t);
        k.KO(-1,t,"ʊ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_U /* 0x55 */)) {
      if(1){
        r=m=1;   // Line 321
        k.KDC(0,t);
        k.KO(-1,t,"ʉ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_V /* 0x56 */)) {
      if(1){
        r=m=1;   // Line 335
        k.KDC(0,t);
        k.KO(-1,t,"ⱱ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_W /* 0x57 */)) {
      if(1){
        r=m=1;   // Line 349
        k.KDC(0,t);
        k.KO(-1,t,"ɥ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_X /* 0x58 */)) {
      if(1){
        r=m=1;   // Line 363
        k.KDC(0,t);
        k.KO(-1,t,"χ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_Y /* 0x59 */)) {
      if(1){
        r=m=1;   // Line 377
        k.KDC(0,t);
        k.KO(-1,t,"ɘ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_Y /* 0x59 */)) {
      if(1){
        r=m=1;   // Line 378
        k.KDC(0,t);
        k.KO(-1,t,"ɵ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_Z /* 0x5A */)) {
      if(1){
        r=m=1;   // Line 392
        k.KDC(0,t);
        k.KO(-1,t,"ʐ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_Z /* 0x5A */)) {
      if(1){
        r=m=1;   // Line 393
        k.KDC(0,t);
        k.KO(-1,t,"ʑ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_oE2 /* 0xE2 */)) {
      if(1){
        r=m=1;   // Line 404
        k.KDC(0,t);
        k.KO(-1,t,"<");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_oE2 /* 0xE2 */)) {
      if(1){
        r=m=1;   // Line 405
        k.KDC(0,t);
        k.KO(-1,t,">");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_COLON /* 0xBA */)) {
      if(1){
        r=m=1;   // Line 473
        k.KDC(0,t);
        k.KO(-1,t,"̘");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_COLON /* 0xBA */)) {
      if(1){
        r=m=1;   // Line 474
        k.KDC(0,t);
        k.KO(-1,t,"̙");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_PERIOD /* 0xBE */)) {
      if(1){
        r=m=1;   // Line 501
        k.KDC(0,t);
        k.KO(-1,t,"̆");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_PERIOD /* 0xBE */)) {
      if(1){
        r=m=1;   // Line 502
        k.KDC(0,t);
        k.KO(-1,t,"ˑ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_SLASH /* 0xBF */)) {
      if(1){
        r=m=1;   // Line 516
        k.KDC(0,t);
        k.KO(-1,t,"͡");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_SLASH /* 0xBF */)) {
      if(1){
        r=m=1;   // Line 517
        k.KDC(0,t);
        k.KO(-1,t,"͜");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_1 /* 0x31 */)) {
      if(1){
        r=m=1;   // Line 527
        k.KDC(0,t);
        k.KO(-1,t,"|");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_1 /* 0x31 */)) {
      if(1){
        r=m=1;   // Line 528
        k.KDC(0,t);
        k.KO(-1,t,"‖");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_2 /* 0x32 */)) {
      if(1){
        r=m=1;   // Line 531
        k.KDC(0,t);
        k.KO(-1,t,"\"");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_2 /* 0x32 */)) {
      if(1){
        r=m=1;   // Line 532
        k.KDC(0,t);
        k.KO(-1,t,"·");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_4 /* 0x34 */)) {
      if(1){
        r=m=1;   // Line 537
        k.KDC(0,t);
        k.KO(-1,t,"~");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_5 /* 0x35 */)) {
      if(1){
        r=m=1;   // Line 540
        k.KDC(0,t);
        k.KO(-1,t,"ꜜ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_5 /* 0x35 */)) {
      if(1){
        r=m=1;   // Line 541
        k.KDC(0,t);
        k.KO(-1,t,"↗︎");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_6 /* 0x36 */)) {
      if(1){
        r=m=1;   // Line 544
        k.KDC(0,t);
        k.KO(-1,t,"ꜛ");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_6 /* 0x36 */)) {
      if(1){
        r=m=1;   // Line 545
        k.KDC(0,t);
        k.KO(-1,t,"↘︎");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_7 /* 0x37 */)) {
      if(1){
        r=m=1;   // Line 548
        k.KDC(0,t);
        k.KO(-1,t,"|");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_7 /* 0x37 */)) {
      if(1){
        r=m=1;   // Line 549
        k.KDC(0,t);
        k.KO(-1,t,"\\");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_8 /* 0x38 */)) {
      if(1){
        r=m=1;   // Line 552
        k.KDC(0,t);
        k.KO(-1,t,"[");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_8 /* 0x38 */)) {
      if(1){
        r=m=1;   // Line 553
        k.KDC(0,t);
        k.KO(-1,t,"{");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_9 /* 0x39 */)) {
      if(1){
        r=m=1;   // Line 556
        k.KDC(0,t);
        k.KO(-1,t,"]");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_9 /* 0x39 */)) {
      if(1){
        r=m=1;   // Line 557
        k.KDC(0,t);
        k.KO(-1,t,"}");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.VIRTUAL_KEY /* 0x4008 */, keyCodes.K_0 /* 0x30 */)) {
      if(1){
        r=m=1;   // Line 560
        k.KDC(0,t);
        k.KO(-1,t,"¿");
      }
    }
    else if(k.KKM(e, modCodes.RALT | modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4018 */, keyCodes.K_0 /* 0x30 */)) {
      if(1){
        r=m=1;   // Line 561
        k.KDC(0,t);
        k.KO(-1,t,"¡");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_1 /* 0x31 */)) {
      if(1){
        r=m=1;   // Line 526
        k.KDC(0,t);
        k.KO(-1,t,"!");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_3 /* 0x33 */)) {
      if(1){
        r=m=1;   // Line 534
        k.KDC(0,t);
        k.KO(-1,t,"#");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_4 /* 0x34 */)) {
      if(1){
        r=m=1;   // Line 536
        k.KDC(0,t);
        k.KO(-1,t,"$");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_5 /* 0x35 */)) {
      if(1){
        r=m=1;   // Line 539
        k.KDC(0,t);
        k.KO(-1,t,"%");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_7 /* 0x37 */)) {
      if(1){
        r=m=1;   // Line 547
        k.KDC(0,t);
        k.KO(-1,t,"/");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_9 /* 0x39 */)) {
      if(1){
        r=m=1;   // Line 555
        k.KDC(0,t);
        k.KO(-1,t,")");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_0 /* 0x30 */)) {
      if(1){
        r=m=1;   // Line 559
        k.KDC(0,t);
        k.KO(-1,t,"=");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_8 /* 0x38 */)) {
      if(1){
        r=m=1;   // Line 551
        k.KDC(0,t);
        k.KO(-1,t,"(");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_COMMA /* 0xBC */)) {
      if(1){
        r=m=1;   // Line 486
        k.KDC(0,t);
        k.KO(-1,t,"ˈ");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_HYPHEN /* 0xBD */)) {
      if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_a_2_13}])){
        r=m=1;   // Line 27
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_a_12,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_b_2_15}])){
        r=m=1;   // Line 41
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_b_14,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_c_2_17}])){
        r=m=1;   // Line 56
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_c_16,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_d_2_19}])){
        r=m=1;   // Line 71
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_d_18,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_e_2_21}])){
        r=m=1;   // Line 86
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_e_20,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_f_2_23}])){
        r=m=1;   // Line 101
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_f_22,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_g_2_25}])){
        r=m=1;   // Line 116
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_g_24,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_h_2_27}])){
        r=m=1;   // Line 131
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_h_26,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_i_2_29}])){
        r=m=1;   // Line 146
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_i_28,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_j_2_31}])){
        r=m=1;   // Line 160
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_j_30,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_k_2_33}])){
        r=m=1;   // Line 175
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_k_32,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_l_2_35}])){
        r=m=1;   // Line 190
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_l_34,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_m_2_37}])){
        r=m=1;   // Line 204
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_m_36,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_n_2_39}])){
        r=m=1;   // Line 219
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_n_38,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_o_2_41}])){
        r=m=1;   // Line 234
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_o_40,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_p_2_43}])){
        r=m=1;   // Line 249
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_p_42,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_q_2_45}])){
        r=m=1;   // Line 264
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_q_44,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_r_2_47}])){
        r=m=1;   // Line 279
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_r_46,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_s_2_49}])){
        r=m=1;   // Line 294
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_s_48,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_t_2_51}])){
        r=m=1;   // Line 308
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_t_50,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_u_2_53}])){
        r=m=1;   // Line 323
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_u_52,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_v_2_55}])){
        r=m=1;   // Line 337
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_v_54,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_w_2_57}])){
        r=m=1;   // Line 351
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_w_56,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_x_2_59}])){
        r=m=1;   // Line 365
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_x_58,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_y_2_61}])){
        r=m=1;   // Line 380
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_y_60,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_z_2_63}])){
        r=m=1;   // Line 395
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_z_62,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_dia1_2_65}])){
        r=m=1;   // Line 476
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_dia1_64,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_comma_2_67}])){
        r=m=1;   // Line 489
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_comma_66,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_period_2_69}])){
        r=m=1;   // Line 504
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_period_68,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_slash_2_71}])){
        r=m=1;   // Line 519
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_slash_70,1,t);
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_PERIOD /* 0xBE */)) {
      if(1){
        r=m=1;   // Line 499
        k.KDC(0,t);
        k.KO(-1,t,".");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_SLASH /* 0xBF */)) {
      if(1){
        r=m=1;   // Line 514
        k.KDC(0,t);
        k.KO(-1,t,"-");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_COLON /* 0xBA */)) {
      if(1){
        r=m=1;   // Line 472
        k.KDC(0,t);
        k.KO(-1,t,"˞");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_COLON /* 0xBA */)) {
      if(1){
        r=m=1;   // Line 471
        k.KDC(0,t);
        k.KO(-1,t,"̃");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_COMMA /* 0xBC */)) {
      if(1){
        r=m=1;   // Line 487
        k.KDC(0,t);
        k.KO(-1,t,"ˌ");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_EQUAL /* 0xBB */)) {
      if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_a_12}])){
        r=m=1;   // Line 28
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_a_2_13,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_b_14}])){
        r=m=1;   // Line 42
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_b_2_15,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_c_16}])){
        r=m=1;   // Line 57
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_c_2_17,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_d_18}])){
        r=m=1;   // Line 72
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_d_2_19,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_e_20}])){
        r=m=1;   // Line 87
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_e_2_21,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_f_22}])){
        r=m=1;   // Line 102
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_f_2_23,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_g_24}])){
        r=m=1;   // Line 117
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_g_2_25,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_h_26}])){
        r=m=1;   // Line 132
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_h_2_27,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_i_28}])){
        r=m=1;   // Line 147
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_i_2_29,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_j_30}])){
        r=m=1;   // Line 161
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_j_2_31,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_k_32}])){
        r=m=1;   // Line 176
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_k_2_33,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_l_34}])){
        r=m=1;   // Line 191
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_l_2_35,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_m_36}])){
        r=m=1;   // Line 205
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_m_2_37,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_n_38}])){
        r=m=1;   // Line 220
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_n_2_39,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_o_40}])){
        r=m=1;   // Line 235
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_o_2_41,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_p_42}])){
        r=m=1;   // Line 250
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_p_2_43,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_q_44}])){
        r=m=1;   // Line 265
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_q_2_45,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_r_46}])){
        r=m=1;   // Line 280
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_r_2_47,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_s_48}])){
        r=m=1;   // Line 295
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_s_2_49,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_t_50}])){
        r=m=1;   // Line 309
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_t_2_51,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_u_52}])){
        r=m=1;   // Line 324
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_u_2_53,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_v_54}])){
        r=m=1;   // Line 338
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_v_2_55,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_w_56}])){
        r=m=1;   // Line 352
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_w_2_57,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_x_58}])){
        r=m=1;   // Line 366
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_x_2_59,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_y_60}])){
        r=m=1;   // Line 381
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_y_2_61,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_z_62}])){
        r=m=1;   // Line 396
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_z_2_63,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_dia1_64}])){
        r=m=1;   // Line 477
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_dia1_2_65,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_comma_66}])){
        r=m=1;   // Line 490
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_comma_2_67,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_period_68}])){
        r=m=1;   // Line 505
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_period_2_69,1,t);
      }
      else if(k.KFCM(1,t,[{t:'a',a:this.s_cycle_slash_70}])){
        r=m=1;   // Line 520
        k.KDC(1,t);
        k.KIO(-1,this.s_cycle_slash_2_71,1,t);
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_PERIOD /* 0xBE */)) {
      if(1){
        r=m=1;   // Line 500
        k.KDC(0,t);
        k.KO(-1,t,"ː");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_SLASH /* 0xBF */)) {
      if(1){
        r=m=1;   // Line 515
        k.KDC(0,t);
        k.KO(-1,t,"‿");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_2 /* 0x32 */)) {
      if(1){
        r=m=1;   // Line 530
        k.KDC(0,t);
        k.KO(-1,t,"@");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_A /* 0x41 */)) {
      if(1){
        r=m=1;   // Line 23
        k.KDC(0,t);
        k.KO(-1,t,"æ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_B /* 0x42 */)) {
      if(1){
        r=m=1;   // Line 38
        k.KDC(0,t);
        k.KO(-1,t,"β");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_C /* 0x43 */)) {
      if(1){
        r=m=1;   // Line 52
        k.KDC(0,t);
        k.KO(-1,t,"ʧ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_D /* 0x44 */)) {
      if(1){
        r=m=1;   // Line 67
        k.KDC(0,t);
        k.KO(-1,t,"ð");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_E /* 0x45 */)) {
      if(1){
        r=m=1;   // Line 82
        k.KDC(0,t);
        k.KO(-1,t,"ə");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_F /* 0x46 */)) {
      if(1){
        r=m=1;   // Line 97
        k.KDC(0,t);
        k.KO(-1,t,"ɸ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_G /* 0x47 */)) {
      if(1){
        r=m=1;   // Line 112
        k.KDC(0,t);
        k.KO(-1,t,"ɣ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_H /* 0x48 */)) {
      if(1){
        r=m=1;   // Line 127
        k.KDC(0,t);
        k.KO(-1,t,"ɦ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_I /* 0x49 */)) {
      if(1){
        r=m=1;   // Line 142
        k.KDC(0,t);
        k.KO(-1,t,"ɪ");
      }
    }
      if(m) {}
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_J /* 0x4A */)) {
      if(1){
        r=m=1;   // Line 157
        k.KDC(0,t);
        k.KO(-1,t,"ʝ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_K /* 0x4B */)) {
      if(1){
        r=m=1;   // Line 171
        k.KDC(0,t);
        k.KO(-1,t,"ʎ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_L /* 0x4C */)) {
      if(1){
        r=m=1;   // Line 186
        k.KDC(0,t);
        k.KO(-1,t,"ɫ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_M /* 0x4D */)) {
      if(1){
        r=m=1;   // Line 201
        k.KDC(0,t);
        k.KO(-1,t,"ɱ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_N /* 0x4E */)) {
      if(1){
        r=m=1;   // Line 215
        k.KDC(0,t);
        k.KO(-1,t,"ŋ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_O /* 0x4F */)) {
      if(1){
        r=m=1;   // Line 230
        k.KDC(0,t);
        k.KO(-1,t,"ø");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_P /* 0x50 */)) {
      if(1){
        r=m=1;   // Line 245
        k.KDC(0,t);
        k.KO(-1,t,"ɺ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_Q /* 0x51 */)) {
      if(1){
        r=m=1;   // Line 260
        k.KDC(0,t);
        k.KO(-1,t,"ʔ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_R /* 0x52 */)) {
      if(1){
        r=m=1;   // Line 275
        k.KDC(0,t);
        k.KO(-1,t,"ɾ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_S /* 0x53 */)) {
      if(1){
        r=m=1;   // Line 290
        k.KDC(0,t);
        k.KO(-1,t,"ʃ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_T /* 0x54 */)) {
      if(1){
        r=m=1;   // Line 305
        k.KDC(0,t);
        k.KO(-1,t,"θ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_U /* 0x55 */)) {
      if(1){
        r=m=1;   // Line 319
        k.KDC(0,t);
        k.KO(-1,t,"ɯ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_V /* 0x56 */)) {
      if(1){
        r=m=1;   // Line 334
        k.KDC(0,t);
        k.KO(-1,t,"ʋ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_W /* 0x57 */)) {
      if(1){
        r=m=1;   // Line 348
        k.KDC(0,t);
        k.KO(-1,t,"ɰ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_X /* 0x58 */)) {
      if(1){
        r=m=1;   // Line 362
        k.KDC(0,t);
        k.KO(-1,t,"ç");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_Y /* 0x59 */)) {
      if(1){
        r=m=1;   // Line 376
        k.KDC(0,t);
        k.KO(-1,t,"ʏ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_Z /* 0x5A */)) {
      if(1){
        r=m=1;   // Line 391
        k.KDC(0,t);
        k.KO(-1,t,"ʒ");
      }
    }
    else if(k.KKM(e, modCodes.SHIFT | modCodes.VIRTUAL_KEY /* 0x4010 */, keyCodes.K_6 /* 0x36 */)) {
      if(1){
        r=m=1;   // Line 543
        k.KDC(0,t);
        k.KO(-1,t,"&");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_BKQUOTE /* 0xC0 */)) {
      if(k.KFCM(2,t,['𐞐','𐞪'])){
        r=m=1;   // Line 464
        k.KDC(2,t);
        k.KO(-1,t,"𝼀");
      }
      else if(k.KFCM(1,t,['h'])){
        r=m=1;   // Line 409
        k.KDC(1,t);
        k.KO(-1,t,"ʰ");
      }
      else if(k.KFCM(1,t,['ʰ'])){
        r=m=1;   // Line 410
        k.KDC(1,t);
        k.KO(-1,t,"h");
      }
      else if(k.KFCM(1,t,['n'])){
        r=m=1;   // Line 412
        k.KDC(1,t);
        k.KO(-1,t,"ⁿ");
      }
      else if(k.KFCM(1,t,['ⁿ'])){
        r=m=1;   // Line 413
        k.KDC(1,t);
        k.KO(-1,t,"n");
      }
      else if(k.KFCM(1,t,['θ'])){
        r=m=1;   // Line 415
        k.KDC(1,t);
        k.KO(-1,t,"ᶿ");
      }
      else if(k.KFCM(1,t,['ᶿ'])){
        r=m=1;   // Line 416
        k.KDC(1,t);
        k.KO(-1,t,"θ");
      }
      else if(k.KFCM(1,t,['ə'])){
        r=m=1;   // Line 418
        k.KDC(1,t);
        k.KO(-1,t,"ᵊ");
      }
      else if(k.KFCM(1,t,['ᵊ'])){
        r=m=1;   // Line 419
        k.KDC(1,t);
        k.KO(-1,t,"ə");
      }
      else if(k.KFCM(1,t,['l'])){
        r=m=1;   // Line 421
        k.KDC(1,t);
        k.KO(-1,t,"ˡ");
      }
      else if(k.KFCM(1,t,['ˡ'])){
        r=m=1;   // Line 422
        k.KDC(1,t);
        k.KO(-1,t,"l");
      }
      else if(k.KFCM(1,t,['x'])){
        r=m=1;   // Line 424
        k.KDC(1,t);
        k.KO(-1,t,"ˣ");
      }
      else if(k.KFCM(1,t,['ˣ'])){
        r=m=1;   // Line 425
        k.KDC(1,t);
        k.KO(-1,t,"x");
      }
      else if(k.KFCM(1,t,['w'])){
        r=m=1;   // Line 427
        k.KDC(1,t);
        k.KO(-1,t,"ʷ");
      }
      else if(k.KFCM(1,t,['ʷ'])){
        r=m=1;   // Line 428
        k.KDC(1,t);
        k.KO(-1,t,"w");
      }
      else if(k.KFCM(1,t,['ɣ'])){
        r=m=1;   // Line 430
        k.KDC(1,t);
        k.KO(-1,t,"ˠ");
      }
      else if(k.KFCM(1,t,['ˠ'])){
        r=m=1;   // Line 431
        k.KDC(1,t);
        k.KO(-1,t,"ɣ");
      }
      else if(k.KFCM(1,t,['ʕ'])){
        r=m=1;   // Line 433
        k.KDC(1,t);
        k.KO(-1,t,"ˤ");
      }
      else if(k.KFCM(1,t,['ˤ'])){
        r=m=1;   // Line 434
        k.KDC(1,t);
        k.KO(-1,t,"ʕ");
      }
      else if(k.KFCM(1,t,['j'])){
        r=m=1;   // Line 436
        k.KDC(1,t);
        k.KO(-1,t,"ʲ");
      }
      else if(k.KFCM(1,t,['ʲ'])){
        r=m=1;   // Line 437
        k.KDC(1,t);
        k.KO(-1,t,"j");
      }
      else if(k.KFCM(1,t,['i'])){
        r=m=1;   // Line 439
        k.KDC(1,t);
        k.KO(-1,t,"ꜞ");
      }
      else if(k.KFCM(1,t,['ꜞ'])){
        r=m=1;   // Line 440
        k.KDC(1,t);
        k.KO(-1,t,"i");
      }
      else if(k.KFCM(1,t,['ʪ'])){
        r=m=1;   // Line 442
        k.KDC(1,t);
        k.KO(-1,t,"𐞙");
      }
      else if(k.KFCM(1,t,['𐞙'])){
        r=m=1;   // Line 443
        k.KDC(1,t);
        k.KO(-1,t,"ʪ");
      }
      else if(k.KFCM(1,t,['ʫ'])){
        r=m=1;   // Line 445
        k.KDC(1,t);
        k.KO(-1,t,"𐞚");
      }
      else if(k.KFCM(1,t,['𐞚'])){
        r=m=1;   // Line 446
        k.KDC(1,t);
        k.KO(-1,t,"ʫ");
      }
      else if(k.KFCM(1,t,['ꞎ'])){
        r=m=1;   // Line 448
        k.KDC(1,t);
        k.KO(-1,t,"𐞝");
      }
      else if(k.KFCM(1,t,['𐞝'])){
        r=m=1;   // Line 449
        k.KDC(1,t);
        k.KO(-1,t,"ꞎ");
      }
      else if(k.KFCM(1,t,['𝼅'])){
        r=m=1;   // Line 451
        k.KDC(1,t);
        k.KO(-1,t,"𐞟");
      }
      else if(k.KFCM(1,t,['𐞟'])){
        r=m=1;   // Line 452
        k.KDC(1,t);
        k.KO(-1,t,"𝼅");
      }
      else if(k.KFCM(1,t,['𝼆'])){
        r=m=1;   // Line 454
        k.KDC(1,t);
        k.KO(-1,t,"𐞡");
      }
      else if(k.KFCM(1,t,['𐞡'])){
        r=m=1;   // Line 455
        k.KDC(1,t);
        k.KO(-1,t,"𝼆");
      }
      else if(k.KFCM(1,t,['𝼄'])){
        r=m=1;   // Line 457
        k.KDC(1,t);
        k.KO(-1,t,"𐞜");
      }
      else if(k.KFCM(1,t,['𐞜'])){
        r=m=1;   // Line 458
        k.KDC(1,t);
        k.KO(-1,t,"𝼄");
      }
      else if(k.KFCM(1,t,['ʩ'])){
        r=m=1;   // Line 460
        k.KDC(1,t);
        k.KO(-1,t,"𐞐");
      }
      else if(k.KFCM(1,t,['𐞐'])){
        r=m=1;   // Line 461
        k.KDC(1,t);
        k.KO(-1,t,"ʩ");
      }
      else if(k.KFCM(1,t,['𝼀'])){
        r=m=1;   // Line 463
        k.KDC(1,t);
        k.KO(-1,t,"𐞐𐞪");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_A /* 0x41 */)) {
      if(1){
        r=m=1;   // Line 22
        k.KDC(0,t);
        k.KO(-1,t,"a");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_B /* 0x42 */)) {
      if(1){
        r=m=1;   // Line 37
        k.KDC(0,t);
        k.KO(-1,t,"b");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_C /* 0x43 */)) {
      if(1){
        r=m=1;   // Line 51
        k.KDC(0,t);
        k.KO(-1,t,"c");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_D /* 0x44 */)) {
      if(1){
        r=m=1;   // Line 66
        k.KDC(0,t);
        k.KO(-1,t,"d");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_E /* 0x45 */)) {
      if(1){
        r=m=1;   // Line 81
        k.KDC(0,t);
        k.KO(-1,t,"e");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_F /* 0x46 */)) {
      if(1){
        r=m=1;   // Line 96
        k.KDC(0,t);
        k.KO(-1,t,"f");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_G /* 0x47 */)) {
      if(1){
        r=m=1;   // Line 111
        k.KDC(0,t);
        k.KO(-1,t,"g");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_H /* 0x48 */)) {
      if(1){
        r=m=1;   // Line 126
        k.KDC(0,t);
        k.KO(-1,t,"h");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_I /* 0x49 */)) {
      if(1){
        r=m=1;   // Line 141
        k.KDC(0,t);
        k.KO(-1,t,"i");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_J /* 0x4A */)) {
      if(1){
        r=m=1;   // Line 156
        k.KDC(0,t);
        k.KO(-1,t,"j");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_K /* 0x4B */)) {
      if(1){
        r=m=1;   // Line 170
        k.KDC(0,t);
        k.KO(-1,t,"k");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_L /* 0x4C */)) {
      if(1){
        r=m=1;   // Line 185
        k.KDC(0,t);
        k.KO(-1,t,"l");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_M /* 0x4D */)) {
      if(1){
        r=m=1;   // Line 200
        k.KDC(0,t);
        k.KO(-1,t,"m");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_N /* 0x4E */)) {
      if(1){
        r=m=1;   // Line 214
        k.KDC(0,t);
        k.KO(-1,t,"n");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_O /* 0x4F */)) {
      if(1){
        r=m=1;   // Line 229
        k.KDC(0,t);
        k.KO(-1,t,"o");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_P /* 0x50 */)) {
      if(1){
        r=m=1;   // Line 244
        k.KDC(0,t);
        k.KO(-1,t,"p");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_Q /* 0x51 */)) {
      if(1){
        r=m=1;   // Line 259
        k.KDC(0,t);
        k.KO(-1,t,"q");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_R /* 0x52 */)) {
      if(1){
        r=m=1;   // Line 274
        k.KDC(0,t);
        k.KO(-1,t,"r");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_S /* 0x53 */)) {
      if(1){
        r=m=1;   // Line 289
        k.KDC(0,t);
        k.KO(-1,t,"s");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_T /* 0x54 */)) {
      if(1){
        r=m=1;   // Line 304
        k.KDC(0,t);
        k.KO(-1,t,"t");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_U /* 0x55 */)) {
      if(1){
        r=m=1;   // Line 318
        k.KDC(0,t);
        k.KO(-1,t,"u");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_V /* 0x56 */)) {
      if(1){
        r=m=1;   // Line 333
        k.KDC(0,t);
        k.KO(-1,t,"v");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_W /* 0x57 */)) {
      if(1){
        r=m=1;   // Line 347
        k.KDC(0,t);
        k.KO(-1,t,"w");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_X /* 0x58 */)) {
      if(1){
        r=m=1;   // Line 361
        k.KDC(0,t);
        k.KO(-1,t,"x");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_Y /* 0x59 */)) {
      if(1){
        r=m=1;   // Line 375
        k.KDC(0,t);
        k.KO(-1,t,"y");
      }
    }
    else if(k.KKM(e, modCodes.VIRTUAL_KEY /* 0x4000 */, keyCodes.K_Z /* 0x5A */)) {
      if(1){
        r=m=1;   // Line 390
        k.KDC(0,t);
        k.KO(-1,t,"z");
      }
    }
    return r;
  };
}
