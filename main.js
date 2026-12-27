var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/xmlchars/xml/1.0/ed5.js
var require_ed5 = __commonJS({
  "node_modules/xmlchars/xml/1.0/ed5.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.CHAR = "	\n\r -\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}";
    exports2.S = " 	\r\n";
    exports2.NAME_START_CHAR = ":A-Z_a-z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}";
    exports2.NAME_CHAR = "-" + exports2.NAME_START_CHAR + ".0-9\xB7\u0300-\u036F\u203F-\u2040";
    exports2.CHAR_RE = new RegExp("^[" + exports2.CHAR + "]$", "u");
    exports2.S_RE = new RegExp("^[" + exports2.S + "]+$", "u");
    exports2.NAME_START_CHAR_RE = new RegExp("^[" + exports2.NAME_START_CHAR + "]$", "u");
    exports2.NAME_CHAR_RE = new RegExp("^[" + exports2.NAME_CHAR + "]$", "u");
    exports2.NAME_RE = new RegExp("^[" + exports2.NAME_START_CHAR + "][" + exports2.NAME_CHAR + "]*$", "u");
    exports2.NMTOKEN_RE = new RegExp("^[" + exports2.NAME_CHAR + "]+$", "u");
    var TAB = 9;
    var NL = 10;
    var CR = 13;
    var SPACE = 32;
    exports2.S_LIST = [SPACE, NL, CR, TAB];
    function isChar(c) {
      return c >= SPACE && c <= 55295 || c === NL || c === CR || c === TAB || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
    }
    exports2.isChar = isChar;
    function isS(c) {
      return c === SPACE || c === NL || c === CR || c === TAB;
    }
    exports2.isS = isS;
    function isNameStartChar(c) {
      return c >= 65 && c <= 90 || c >= 97 && c <= 122 || c === 58 || c === 95 || c === 8204 || c === 8205 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
    }
    exports2.isNameStartChar = isNameStartChar;
    function isNameChar(c) {
      return isNameStartChar(c) || c >= 48 && c <= 57 || c === 45 || c === 46 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256;
    }
    exports2.isNameChar = isNameChar;
  }
});

// node_modules/xmlchars/xml/1.1/ed2.js
var require_ed2 = __commonJS({
  "node_modules/xmlchars/xml/1.1/ed2.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.CHAR = "-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}";
    exports2.RESTRICTED_CHAR = "-\b\v\f-\x7F-\x84\x86-\x9F";
    exports2.S = " 	\r\n";
    exports2.NAME_START_CHAR = ":A-Z_a-z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}";
    exports2.NAME_CHAR = "-" + exports2.NAME_START_CHAR + ".0-9\xB7\u0300-\u036F\u203F-\u2040";
    exports2.CHAR_RE = new RegExp("^[" + exports2.CHAR + "]$", "u");
    exports2.RESTRICTED_CHAR_RE = new RegExp("^[" + exports2.RESTRICTED_CHAR + "]$", "u");
    exports2.S_RE = new RegExp("^[" + exports2.S + "]+$", "u");
    exports2.NAME_START_CHAR_RE = new RegExp("^[" + exports2.NAME_START_CHAR + "]$", "u");
    exports2.NAME_CHAR_RE = new RegExp("^[" + exports2.NAME_CHAR + "]$", "u");
    exports2.NAME_RE = new RegExp("^[" + exports2.NAME_START_CHAR + "][" + exports2.NAME_CHAR + "]*$", "u");
    exports2.NMTOKEN_RE = new RegExp("^[" + exports2.NAME_CHAR + "]+$", "u");
    var TAB = 9;
    var NL = 10;
    var CR = 13;
    var SPACE = 32;
    exports2.S_LIST = [SPACE, NL, CR, TAB];
    function isChar(c) {
      return c >= 1 && c <= 55295 || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
    }
    exports2.isChar = isChar;
    function isRestrictedChar(c) {
      return c >= 1 && c <= 8 || c === 11 || c === 12 || c >= 14 && c <= 31 || c >= 127 && c <= 132 || c >= 134 && c <= 159;
    }
    exports2.isRestrictedChar = isRestrictedChar;
    function isCharAndNotRestricted(c) {
      return c === 9 || c === 10 || c === 13 || c > 31 && c < 127 || c === 133 || c > 159 && c <= 55295 || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
    }
    exports2.isCharAndNotRestricted = isCharAndNotRestricted;
    function isS(c) {
      return c === SPACE || c === NL || c === CR || c === TAB;
    }
    exports2.isS = isS;
    function isNameStartChar(c) {
      return c >= 65 && c <= 90 || c >= 97 && c <= 122 || c === 58 || c === 95 || c === 8204 || c === 8205 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
    }
    exports2.isNameStartChar = isNameStartChar;
    function isNameChar(c) {
      return isNameStartChar(c) || c >= 48 && c <= 57 || c === 45 || c === 46 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256;
    }
    exports2.isNameChar = isNameChar;
  }
});

// node_modules/xmlchars/xmlns/1.0/ed3.js
var require_ed3 = __commonJS({
  "node_modules/xmlchars/xmlns/1.0/ed3.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.NC_NAME_START_CHAR = "A-Z_a-z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}";
    exports2.NC_NAME_CHAR = "-" + exports2.NC_NAME_START_CHAR + ".0-9\xB7\u0300-\u036F\u203F-\u2040";
    exports2.NC_NAME_START_CHAR_RE = new RegExp("^[" + exports2.NC_NAME_START_CHAR + "]$", "u");
    exports2.NC_NAME_CHAR_RE = new RegExp("^[" + exports2.NC_NAME_CHAR + "]$", "u");
    exports2.NC_NAME_RE = new RegExp("^[" + exports2.NC_NAME_START_CHAR + "][" + exports2.NC_NAME_CHAR + "]*$", "u");
    function isNCNameStartChar(c) {
      return c >= 65 && c <= 90 || c === 95 || c >= 97 && c <= 122 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8204 && c <= 8205 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
    }
    exports2.isNCNameStartChar = isNCNameStartChar;
    function isNCNameChar(c) {
      return isNCNameStartChar(c) || (c === 45 || c === 46 || c >= 48 && c <= 57 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256);
    }
    exports2.isNCNameChar = isNCNameChar;
  }
});

// node_modules/saxes/saxes.js
var require_saxes = __commonJS({
  "node_modules/saxes/saxes.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SaxesParser = exports2.EVENTS = void 0;
    var ed5 = require_ed5();
    var ed2 = require_ed2();
    var NSed3 = require_ed3();
    var isS = ed5.isS;
    var isChar10 = ed5.isChar;
    var isNameStartChar = ed5.isNameStartChar;
    var isNameChar = ed5.isNameChar;
    var S_LIST = ed5.S_LIST;
    var NAME_RE = ed5.NAME_RE;
    var isChar11 = ed2.isChar;
    var isNCNameStartChar = NSed3.isNCNameStartChar;
    var isNCNameChar = NSed3.isNCNameChar;
    var NC_NAME_RE = NSed3.NC_NAME_RE;
    var XML_NAMESPACE = "http://www.w3.org/XML/1998/namespace";
    var XMLNS_NAMESPACE = "http://www.w3.org/2000/xmlns/";
    var rootNS = {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment
      __proto__: null,
      xml: XML_NAMESPACE,
      xmlns: XMLNS_NAMESPACE
    };
    var XML_ENTITIES = {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment
      __proto__: null,
      amp: "&",
      gt: ">",
      lt: "<",
      quot: '"',
      apos: "'"
    };
    var EOC = -1;
    var NL_LIKE = -2;
    var S_BEGIN = 0;
    var S_BEGIN_WHITESPACE = 1;
    var S_DOCTYPE = 2;
    var S_DOCTYPE_QUOTE = 3;
    var S_DTD = 4;
    var S_DTD_QUOTED = 5;
    var S_DTD_OPEN_WAKA = 6;
    var S_DTD_OPEN_WAKA_BANG = 7;
    var S_DTD_COMMENT = 8;
    var S_DTD_COMMENT_ENDING = 9;
    var S_DTD_COMMENT_ENDED = 10;
    var S_DTD_PI = 11;
    var S_DTD_PI_ENDING = 12;
    var S_TEXT = 13;
    var S_ENTITY = 14;
    var S_OPEN_WAKA = 15;
    var S_OPEN_WAKA_BANG = 16;
    var S_COMMENT = 17;
    var S_COMMENT_ENDING = 18;
    var S_COMMENT_ENDED = 19;
    var S_CDATA = 20;
    var S_CDATA_ENDING = 21;
    var S_CDATA_ENDING_2 = 22;
    var S_PI_FIRST_CHAR = 23;
    var S_PI_REST = 24;
    var S_PI_BODY = 25;
    var S_PI_ENDING = 26;
    var S_XML_DECL_NAME_START = 27;
    var S_XML_DECL_NAME = 28;
    var S_XML_DECL_EQ = 29;
    var S_XML_DECL_VALUE_START = 30;
    var S_XML_DECL_VALUE = 31;
    var S_XML_DECL_SEPARATOR = 32;
    var S_XML_DECL_ENDING = 33;
    var S_OPEN_TAG = 34;
    var S_OPEN_TAG_SLASH = 35;
    var S_ATTRIB = 36;
    var S_ATTRIB_NAME = 37;
    var S_ATTRIB_NAME_SAW_WHITE = 38;
    var S_ATTRIB_VALUE = 39;
    var S_ATTRIB_VALUE_QUOTED = 40;
    var S_ATTRIB_VALUE_CLOSED = 41;
    var S_ATTRIB_VALUE_UNQUOTED = 42;
    var S_CLOSE_TAG = 43;
    var S_CLOSE_TAG_SAW_WHITE = 44;
    var TAB = 9;
    var NL = 10;
    var CR = 13;
    var SPACE = 32;
    var BANG = 33;
    var DQUOTE = 34;
    var AMP = 38;
    var SQUOTE = 39;
    var MINUS = 45;
    var FORWARD_SLASH = 47;
    var SEMICOLON = 59;
    var LESS = 60;
    var EQUAL = 61;
    var GREATER = 62;
    var QUESTION = 63;
    var OPEN_BRACKET = 91;
    var CLOSE_BRACKET = 93;
    var NEL = 133;
    var LS = 8232;
    var isQuote = (c) => c === DQUOTE || c === SQUOTE;
    var QUOTES = [DQUOTE, SQUOTE];
    var DOCTYPE_TERMINATOR = [...QUOTES, OPEN_BRACKET, GREATER];
    var DTD_TERMINATOR = [...QUOTES, LESS, CLOSE_BRACKET];
    var XML_DECL_NAME_TERMINATOR = [EQUAL, QUESTION, ...S_LIST];
    var ATTRIB_VALUE_UNQUOTED_TERMINATOR = [...S_LIST, GREATER, AMP, LESS];
    function nsPairCheck(parser2, prefix, uri) {
      switch (prefix) {
        case "xml":
          if (uri !== XML_NAMESPACE) {
            parser2.fail(`xml prefix must be bound to ${XML_NAMESPACE}.`);
          }
          break;
        case "xmlns":
          if (uri !== XMLNS_NAMESPACE) {
            parser2.fail(`xmlns prefix must be bound to ${XMLNS_NAMESPACE}.`);
          }
          break;
        default:
      }
      switch (uri) {
        case XMLNS_NAMESPACE:
          parser2.fail(prefix === "" ? `the default namespace may not be set to ${uri}.` : `may not assign a prefix (even "xmlns") to the URI ${XMLNS_NAMESPACE}.`);
          break;
        case XML_NAMESPACE:
          switch (prefix) {
            case "xml":
              break;
            case "":
              parser2.fail(`the default namespace may not be set to ${uri}.`);
              break;
            default:
              parser2.fail("may not assign the xml namespace to another prefix.");
          }
          break;
        default:
      }
    }
    function nsMappingCheck(parser2, mapping) {
      for (const local of Object.keys(mapping)) {
        nsPairCheck(parser2, local, mapping[local]);
      }
    }
    var isNCName = (name2) => NC_NAME_RE.test(name2);
    var isName = (name2) => NAME_RE.test(name2);
    var FORBIDDEN_START = 0;
    var FORBIDDEN_BRACKET = 1;
    var FORBIDDEN_BRACKET_BRACKET = 2;
    exports2.EVENTS = [
      "xmldecl",
      "text",
      "processinginstruction",
      "doctype",
      "comment",
      "opentagstart",
      "attribute",
      "opentag",
      "closetag",
      "cdata",
      "error",
      "end",
      "ready"
    ];
    var EVENT_NAME_TO_HANDLER_NAME = {
      xmldecl: "xmldeclHandler",
      text: "textHandler",
      processinginstruction: "piHandler",
      doctype: "doctypeHandler",
      comment: "commentHandler",
      opentagstart: "openTagStartHandler",
      attribute: "attributeHandler",
      opentag: "openTagHandler",
      closetag: "closeTagHandler",
      cdata: "cdataHandler",
      error: "errorHandler",
      end: "endHandler",
      ready: "readyHandler"
    };
    var SaxesParser2 = class {
      /**
       * @param opt The parser options.
       */
      constructor(opt) {
        this.opt = opt !== null && opt !== void 0 ? opt : {};
        this.fragmentOpt = !!this.opt.fragment;
        const xmlnsOpt = this.xmlnsOpt = !!this.opt.xmlns;
        this.trackPosition = this.opt.position !== false;
        this.fileName = this.opt.fileName;
        if (xmlnsOpt) {
          this.nameStartCheck = isNCNameStartChar;
          this.nameCheck = isNCNameChar;
          this.isName = isNCName;
          this.processAttribs = this.processAttribsNS;
          this.pushAttrib = this.pushAttribNS;
          this.ns = Object.assign({ __proto__: null }, rootNS);
          const additional = this.opt.additionalNamespaces;
          if (additional != null) {
            nsMappingCheck(this, additional);
            Object.assign(this.ns, additional);
          }
        } else {
          this.nameStartCheck = isNameStartChar;
          this.nameCheck = isNameChar;
          this.isName = isName;
          this.processAttribs = this.processAttribsPlain;
          this.pushAttrib = this.pushAttribPlain;
        }
        this.stateTable = [
          /* eslint-disable @typescript-eslint/unbound-method */
          this.sBegin,
          this.sBeginWhitespace,
          this.sDoctype,
          this.sDoctypeQuote,
          this.sDTD,
          this.sDTDQuoted,
          this.sDTDOpenWaka,
          this.sDTDOpenWakaBang,
          this.sDTDComment,
          this.sDTDCommentEnding,
          this.sDTDCommentEnded,
          this.sDTDPI,
          this.sDTDPIEnding,
          this.sText,
          this.sEntity,
          this.sOpenWaka,
          this.sOpenWakaBang,
          this.sComment,
          this.sCommentEnding,
          this.sCommentEnded,
          this.sCData,
          this.sCDataEnding,
          this.sCDataEnding2,
          this.sPIFirstChar,
          this.sPIRest,
          this.sPIBody,
          this.sPIEnding,
          this.sXMLDeclNameStart,
          this.sXMLDeclName,
          this.sXMLDeclEq,
          this.sXMLDeclValueStart,
          this.sXMLDeclValue,
          this.sXMLDeclSeparator,
          this.sXMLDeclEnding,
          this.sOpenTag,
          this.sOpenTagSlash,
          this.sAttrib,
          this.sAttribName,
          this.sAttribNameSawWhite,
          this.sAttribValue,
          this.sAttribValueQuoted,
          this.sAttribValueClosed,
          this.sAttribValueUnquoted,
          this.sCloseTag,
          this.sCloseTagSawWhite
          /* eslint-enable @typescript-eslint/unbound-method */
        ];
        this._init();
      }
      /**
       * Indicates whether or not the parser is closed. If ``true``, wait for
       * the ``ready`` event to write again.
       */
      get closed() {
        return this._closed;
      }
      _init() {
        var _a2;
        this.openWakaBang = "";
        this.text = "";
        this.name = "";
        this.piTarget = "";
        this.entity = "";
        this.q = null;
        this.tags = [];
        this.tag = null;
        this.topNS = null;
        this.chunk = "";
        this.chunkPosition = 0;
        this.i = 0;
        this.prevI = 0;
        this.carriedFromPrevious = void 0;
        this.forbiddenState = FORBIDDEN_START;
        this.attribList = [];
        const { fragmentOpt } = this;
        this.state = fragmentOpt ? S_TEXT : S_BEGIN;
        this.reportedTextBeforeRoot = this.reportedTextAfterRoot = this.closedRoot = this.sawRoot = fragmentOpt;
        this.xmlDeclPossible = !fragmentOpt;
        this.xmlDeclExpects = ["version"];
        this.entityReturnState = void 0;
        let { defaultXMLVersion } = this.opt;
        if (defaultXMLVersion === void 0) {
          if (this.opt.forceXMLVersion === true) {
            throw new Error("forceXMLVersion set but defaultXMLVersion is not set");
          }
          defaultXMLVersion = "1.0";
        }
        this.setXMLVersion(defaultXMLVersion);
        this.positionAtNewLine = 0;
        this.doctype = false;
        this._closed = false;
        this.xmlDecl = {
          version: void 0,
          encoding: void 0,
          standalone: void 0
        };
        this.line = 1;
        this.column = 0;
        this.ENTITIES = Object.create(XML_ENTITIES);
        (_a2 = this.readyHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this);
      }
      /**
       * The stream position the parser is currently looking at. This field is
       * zero-based.
       *
       * This field is not based on counting Unicode characters but is to be
       * interpreted as a plain index into a JavaScript string.
       */
      get position() {
        return this.chunkPosition + this.i;
      }
      /**
       * The column number of the next character to be read by the parser.  *
       * This field is zero-based. (The first column in a line is 0.)
       *
       * This field reports the index at which the next character would be in the
       * line if the line were represented as a JavaScript string.  Note that this
       * *can* be different to a count based on the number of *Unicode characters*
       * due to how JavaScript handles astral plane characters.
       *
       * See [[column]] for a number that corresponds to a count of Unicode
       * characters.
       */
      get columnIndex() {
        return this.position - this.positionAtNewLine;
      }
      /**
       * Set an event listener on an event. The parser supports one handler per
       * event type. If you try to set an event handler over an existing handler,
       * the old handler is silently overwritten.
       *
       * @param name The event to listen to.
       *
       * @param handler The handler to set.
       */
      on(name2, handler) {
        this[EVENT_NAME_TO_HANDLER_NAME[name2]] = handler;
      }
      /**
       * Unset an event handler.
       *
       * @parma name The event to stop listening to.
       */
      off(name2) {
        this[EVENT_NAME_TO_HANDLER_NAME[name2]] = void 0;
      }
      /**
       * Make an error object. The error object will have a message that contains
       * the ``fileName`` option passed at the creation of the parser. If position
       * tracking was turned on, it will also have line and column number
       * information.
       *
       * @param message The message describing the error to report.
       *
       * @returns An error object with a properly formatted message.
       */
      makeError(message) {
        var _a2;
        let msg = (_a2 = this.fileName) !== null && _a2 !== void 0 ? _a2 : "";
        if (this.trackPosition) {
          if (msg.length > 0) {
            msg += ":";
          }
          msg += `${this.line}:${this.column}`;
        }
        if (msg.length > 0) {
          msg += ": ";
        }
        return new Error(msg + message);
      }
      /**
       * Report a parsing error. This method is made public so that client code may
       * check for issues that are outside the scope of this project and can report
       * errors.
       *
       * @param message The error to report.
       *
       * @returns this
       */
      fail(message) {
        const err = this.makeError(message);
        const handler = this.errorHandler;
        if (handler === void 0) {
          throw err;
        } else {
          handler(err);
        }
        return this;
      }
      /**
       * Write a XML data to the parser.
       *
       * @param chunk The XML data to write.
       *
       * @returns this
       */
      // We do need object for the type here. Yes, it often causes problems
      // but not in this case.
      write(chunk) {
        if (this.closed) {
          return this.fail("cannot write after close; assign an onready handler.");
        }
        let end = false;
        if (chunk === null) {
          end = true;
          chunk = "";
        } else if (typeof chunk === "object") {
          chunk = chunk.toString();
        }
        if (this.carriedFromPrevious !== void 0) {
          chunk = `${this.carriedFromPrevious}${chunk}`;
          this.carriedFromPrevious = void 0;
        }
        let limit = chunk.length;
        const lastCode = chunk.charCodeAt(limit - 1);
        if (!end && // A trailing CR or surrogate must be carried over to the next
        // chunk.
        (lastCode === CR || lastCode >= 55296 && lastCode <= 56319)) {
          this.carriedFromPrevious = chunk[limit - 1];
          limit--;
          chunk = chunk.slice(0, limit);
        }
        const { stateTable } = this;
        this.chunk = chunk;
        this.i = 0;
        while (this.i < limit) {
          stateTable[this.state].call(this);
        }
        this.chunkPosition += limit;
        return end ? this.end() : this;
      }
      /**
       * Close the current stream. Perform final well-formedness checks and reset
       * the parser tstate.
       *
       * @returns this
       */
      close() {
        return this.write(null);
      }
      /**
       * Get a single code point out of the current chunk. This updates the current
       * position if we do position tracking.
       *
       * This is the algorithm to use for XML 1.0.
       *
       * @returns The character read.
       */
      getCode10() {
        const { chunk, i } = this;
        this.prevI = i;
        this.i = i + 1;
        if (i >= chunk.length) {
          return EOC;
        }
        const code = chunk.charCodeAt(i);
        this.column++;
        if (code < 55296) {
          if (code >= SPACE || code === TAB) {
            return code;
          }
          switch (code) {
            case NL:
              this.line++;
              this.column = 0;
              this.positionAtNewLine = this.position;
              return NL;
            case CR:
              if (chunk.charCodeAt(i + 1) === NL) {
                this.i = i + 2;
              }
              this.line++;
              this.column = 0;
              this.positionAtNewLine = this.position;
              return NL_LIKE;
            default:
              this.fail("disallowed character.");
              return code;
          }
        }
        if (code > 56319) {
          if (!(code >= 57344 && code <= 65533)) {
            this.fail("disallowed character.");
          }
          return code;
        }
        const final = 65536 + (code - 55296) * 1024 + (chunk.charCodeAt(i + 1) - 56320);
        this.i = i + 2;
        if (final > 1114111) {
          this.fail("disallowed character.");
        }
        return final;
      }
      /**
       * Get a single code point out of the current chunk. This updates the current
       * position if we do position tracking.
       *
       * This is the algorithm to use for XML 1.1.
       *
       * @returns {number} The character read.
       */
      getCode11() {
        const { chunk, i } = this;
        this.prevI = i;
        this.i = i + 1;
        if (i >= chunk.length) {
          return EOC;
        }
        const code = chunk.charCodeAt(i);
        this.column++;
        if (code < 55296) {
          if (code > 31 && code < 127 || code > 159 && code !== LS || code === TAB) {
            return code;
          }
          switch (code) {
            case NL:
              this.line++;
              this.column = 0;
              this.positionAtNewLine = this.position;
              return NL;
            case CR: {
              const next = chunk.charCodeAt(i + 1);
              if (next === NL || next === NEL) {
                this.i = i + 2;
              }
            }
            /* yes, fall through */
            case NEL:
            // 0x85
            case LS:
              this.line++;
              this.column = 0;
              this.positionAtNewLine = this.position;
              return NL_LIKE;
            default:
              this.fail("disallowed character.");
              return code;
          }
        }
        if (code > 56319) {
          if (!(code >= 57344 && code <= 65533)) {
            this.fail("disallowed character.");
          }
          return code;
        }
        const final = 65536 + (code - 55296) * 1024 + (chunk.charCodeAt(i + 1) - 56320);
        this.i = i + 2;
        if (final > 1114111) {
          this.fail("disallowed character.");
        }
        return final;
      }
      /**
       * Like ``getCode`` but with the return value normalized so that ``NL`` is
       * returned for ``NL_LIKE``.
       */
      getCodeNorm() {
        const c = this.getCode();
        return c === NL_LIKE ? NL : c;
      }
      unget() {
        this.i = this.prevI;
        this.column--;
      }
      /**
       * Capture characters into a buffer until encountering one of a set of
       * characters.
       *
       * @param chars An array of codepoints. Encountering a character in the array
       * ends the capture. (``chars`` may safely contain ``NL``.)
       *
       * @return The character code that made the capture end, or ``EOC`` if we hit
       * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
       * instead.
       */
      captureTo(chars) {
        let { i: start } = this;
        const { chunk } = this;
        while (true) {
          const c = this.getCode();
          const isNLLike = c === NL_LIKE;
          const final = isNLLike ? NL : c;
          if (final === EOC || chars.includes(final)) {
            this.text += chunk.slice(start, this.prevI);
            return final;
          }
          if (isNLLike) {
            this.text += `${chunk.slice(start, this.prevI)}
`;
            start = this.i;
          }
        }
      }
      /**
       * Capture characters into a buffer until encountering a character.
       *
       * @param char The codepoint that ends the capture. **NOTE ``char`` MAY NOT
       * CONTAIN ``NL``.** Passing ``NL`` will result in buggy behavior.
       *
       * @return ``true`` if we ran into the character. Otherwise, we ran into the
       * end of the current chunk.
       */
      captureToChar(char) {
        let { i: start } = this;
        const { chunk } = this;
        while (true) {
          let c = this.getCode();
          switch (c) {
            case NL_LIKE:
              this.text += `${chunk.slice(start, this.prevI)}
`;
              start = this.i;
              c = NL;
              break;
            case EOC:
              this.text += chunk.slice(start);
              return false;
            default:
          }
          if (c === char) {
            this.text += chunk.slice(start, this.prevI);
            return true;
          }
        }
      }
      /**
       * Capture characters that satisfy ``isNameChar`` into the ``name`` field of
       * this parser.
       *
       * @return The character code that made the test fail, or ``EOC`` if we hit
       * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
       * instead.
       */
      captureNameChars() {
        const { chunk, i: start } = this;
        while (true) {
          const c = this.getCode();
          if (c === EOC) {
            this.name += chunk.slice(start);
            return EOC;
          }
          if (!isNameChar(c)) {
            this.name += chunk.slice(start, this.prevI);
            return c === NL_LIKE ? NL : c;
          }
        }
      }
      /**
       * Skip white spaces.
       *
       * @return The character that ended the skip, or ``EOC`` if we hit
       * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
       * instead.
       */
      skipSpaces() {
        while (true) {
          const c = this.getCodeNorm();
          if (c === EOC || !isS(c)) {
            return c;
          }
        }
      }
      setXMLVersion(version) {
        this.currentXMLVersion = version;
        if (version === "1.0") {
          this.isChar = isChar10;
          this.getCode = this.getCode10;
        } else {
          this.isChar = isChar11;
          this.getCode = this.getCode11;
        }
      }
      // STATE ENGINE METHODS
      // This needs to be a state separate from S_BEGIN_WHITESPACE because we want
      // to be sure never to come back to this state later.
      sBegin() {
        if (this.chunk.charCodeAt(0) === 65279) {
          this.i++;
          this.column++;
        }
        this.state = S_BEGIN_WHITESPACE;
      }
      sBeginWhitespace() {
        const iBefore = this.i;
        const c = this.skipSpaces();
        if (this.prevI !== iBefore) {
          this.xmlDeclPossible = false;
        }
        switch (c) {
          case LESS:
            this.state = S_OPEN_WAKA;
            if (this.text.length !== 0) {
              throw new Error("no-empty text at start");
            }
            break;
          case EOC:
            break;
          default:
            this.unget();
            this.state = S_TEXT;
            this.xmlDeclPossible = false;
        }
      }
      sDoctype() {
        var _a2;
        const c = this.captureTo(DOCTYPE_TERMINATOR);
        switch (c) {
          case GREATER: {
            (_a2 = this.doctypeHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, this.text);
            this.text = "";
            this.state = S_TEXT;
            this.doctype = true;
            break;
          }
          case EOC:
            break;
          default:
            this.text += String.fromCodePoint(c);
            if (c === OPEN_BRACKET) {
              this.state = S_DTD;
            } else if (isQuote(c)) {
              this.state = S_DOCTYPE_QUOTE;
              this.q = c;
            }
        }
      }
      sDoctypeQuote() {
        const q = this.q;
        if (this.captureToChar(q)) {
          this.text += String.fromCodePoint(q);
          this.q = null;
          this.state = S_DOCTYPE;
        }
      }
      sDTD() {
        const c = this.captureTo(DTD_TERMINATOR);
        if (c === EOC) {
          return;
        }
        this.text += String.fromCodePoint(c);
        if (c === CLOSE_BRACKET) {
          this.state = S_DOCTYPE;
        } else if (c === LESS) {
          this.state = S_DTD_OPEN_WAKA;
        } else if (isQuote(c)) {
          this.state = S_DTD_QUOTED;
          this.q = c;
        }
      }
      sDTDQuoted() {
        const q = this.q;
        if (this.captureToChar(q)) {
          this.text += String.fromCodePoint(q);
          this.state = S_DTD;
          this.q = null;
        }
      }
      sDTDOpenWaka() {
        const c = this.getCodeNorm();
        this.text += String.fromCodePoint(c);
        switch (c) {
          case BANG:
            this.state = S_DTD_OPEN_WAKA_BANG;
            this.openWakaBang = "";
            break;
          case QUESTION:
            this.state = S_DTD_PI;
            break;
          default:
            this.state = S_DTD;
        }
      }
      sDTDOpenWakaBang() {
        const char = String.fromCodePoint(this.getCodeNorm());
        const owb = this.openWakaBang += char;
        this.text += char;
        if (owb !== "-") {
          this.state = owb === "--" ? S_DTD_COMMENT : S_DTD;
          this.openWakaBang = "";
        }
      }
      sDTDComment() {
        if (this.captureToChar(MINUS)) {
          this.text += "-";
          this.state = S_DTD_COMMENT_ENDING;
        }
      }
      sDTDCommentEnding() {
        const c = this.getCodeNorm();
        this.text += String.fromCodePoint(c);
        this.state = c === MINUS ? S_DTD_COMMENT_ENDED : S_DTD_COMMENT;
      }
      sDTDCommentEnded() {
        const c = this.getCodeNorm();
        this.text += String.fromCodePoint(c);
        if (c === GREATER) {
          this.state = S_DTD;
        } else {
          this.fail("malformed comment.");
          this.state = S_DTD_COMMENT;
        }
      }
      sDTDPI() {
        if (this.captureToChar(QUESTION)) {
          this.text += "?";
          this.state = S_DTD_PI_ENDING;
        }
      }
      sDTDPIEnding() {
        const c = this.getCodeNorm();
        this.text += String.fromCodePoint(c);
        if (c === GREATER) {
          this.state = S_DTD;
        }
      }
      sText() {
        if (this.tags.length !== 0) {
          this.handleTextInRoot();
        } else {
          this.handleTextOutsideRoot();
        }
      }
      sEntity() {
        let { i: start } = this;
        const { chunk } = this;
        loop:
          while (true) {
            switch (this.getCode()) {
              case NL_LIKE:
                this.entity += `${chunk.slice(start, this.prevI)}
`;
                start = this.i;
                break;
              case SEMICOLON: {
                const { entityReturnState } = this;
                const entity = this.entity + chunk.slice(start, this.prevI);
                this.state = entityReturnState;
                let parsed;
                if (entity === "") {
                  this.fail("empty entity name.");
                  parsed = "&;";
                } else {
                  parsed = this.parseEntity(entity);
                  this.entity = "";
                }
                if (entityReturnState !== S_TEXT || this.textHandler !== void 0) {
                  this.text += parsed;
                }
                break loop;
              }
              case EOC:
                this.entity += chunk.slice(start);
                break loop;
              default:
            }
          }
      }
      sOpenWaka() {
        const c = this.getCode();
        if (isNameStartChar(c)) {
          this.state = S_OPEN_TAG;
          this.unget();
          this.xmlDeclPossible = false;
        } else {
          switch (c) {
            case FORWARD_SLASH:
              this.state = S_CLOSE_TAG;
              this.xmlDeclPossible = false;
              break;
            case BANG:
              this.state = S_OPEN_WAKA_BANG;
              this.openWakaBang = "";
              this.xmlDeclPossible = false;
              break;
            case QUESTION:
              this.state = S_PI_FIRST_CHAR;
              break;
            default:
              this.fail("disallowed character in tag name");
              this.state = S_TEXT;
              this.xmlDeclPossible = false;
          }
        }
      }
      sOpenWakaBang() {
        this.openWakaBang += String.fromCodePoint(this.getCodeNorm());
        switch (this.openWakaBang) {
          case "[CDATA[":
            if (!this.sawRoot && !this.reportedTextBeforeRoot) {
              this.fail("text data outside of root node.");
              this.reportedTextBeforeRoot = true;
            }
            if (this.closedRoot && !this.reportedTextAfterRoot) {
              this.fail("text data outside of root node.");
              this.reportedTextAfterRoot = true;
            }
            this.state = S_CDATA;
            this.openWakaBang = "";
            break;
          case "--":
            this.state = S_COMMENT;
            this.openWakaBang = "";
            break;
          case "DOCTYPE":
            this.state = S_DOCTYPE;
            if (this.doctype || this.sawRoot) {
              this.fail("inappropriately located doctype declaration.");
            }
            this.openWakaBang = "";
            break;
          default:
            if (this.openWakaBang.length >= 7) {
              this.fail("incorrect syntax.");
            }
        }
      }
      sComment() {
        if (this.captureToChar(MINUS)) {
          this.state = S_COMMENT_ENDING;
        }
      }
      sCommentEnding() {
        var _a2;
        const c = this.getCodeNorm();
        if (c === MINUS) {
          this.state = S_COMMENT_ENDED;
          (_a2 = this.commentHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, this.text);
          this.text = "";
        } else {
          this.text += `-${String.fromCodePoint(c)}`;
          this.state = S_COMMENT;
        }
      }
      sCommentEnded() {
        const c = this.getCodeNorm();
        if (c !== GREATER) {
          this.fail("malformed comment.");
          this.text += `--${String.fromCodePoint(c)}`;
          this.state = S_COMMENT;
        } else {
          this.state = S_TEXT;
        }
      }
      sCData() {
        if (this.captureToChar(CLOSE_BRACKET)) {
          this.state = S_CDATA_ENDING;
        }
      }
      sCDataEnding() {
        const c = this.getCodeNorm();
        if (c === CLOSE_BRACKET) {
          this.state = S_CDATA_ENDING_2;
        } else {
          this.text += `]${String.fromCodePoint(c)}`;
          this.state = S_CDATA;
        }
      }
      sCDataEnding2() {
        var _a2;
        const c = this.getCodeNorm();
        switch (c) {
          case GREATER: {
            (_a2 = this.cdataHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, this.text);
            this.text = "";
            this.state = S_TEXT;
            break;
          }
          case CLOSE_BRACKET:
            this.text += "]";
            break;
          default:
            this.text += `]]${String.fromCodePoint(c)}`;
            this.state = S_CDATA;
        }
      }
      // We need this separate state to check the first character fo the pi target
      // with this.nameStartCheck which allows less characters than this.nameCheck.
      sPIFirstChar() {
        const c = this.getCodeNorm();
        if (this.nameStartCheck(c)) {
          this.piTarget += String.fromCodePoint(c);
          this.state = S_PI_REST;
        } else if (c === QUESTION || isS(c)) {
          this.fail("processing instruction without a target.");
          this.state = c === QUESTION ? S_PI_ENDING : S_PI_BODY;
        } else {
          this.fail("disallowed character in processing instruction name.");
          this.piTarget += String.fromCodePoint(c);
          this.state = S_PI_REST;
        }
      }
      sPIRest() {
        const { chunk, i: start } = this;
        while (true) {
          const c = this.getCodeNorm();
          if (c === EOC) {
            this.piTarget += chunk.slice(start);
            return;
          }
          if (!this.nameCheck(c)) {
            this.piTarget += chunk.slice(start, this.prevI);
            const isQuestion = c === QUESTION;
            if (isQuestion || isS(c)) {
              if (this.piTarget === "xml") {
                if (!this.xmlDeclPossible) {
                  this.fail("an XML declaration must be at the start of the document.");
                }
                this.state = isQuestion ? S_XML_DECL_ENDING : S_XML_DECL_NAME_START;
              } else {
                this.state = isQuestion ? S_PI_ENDING : S_PI_BODY;
              }
            } else {
              this.fail("disallowed character in processing instruction name.");
              this.piTarget += String.fromCodePoint(c);
            }
            break;
          }
        }
      }
      sPIBody() {
        if (this.text.length === 0) {
          const c = this.getCodeNorm();
          if (c === QUESTION) {
            this.state = S_PI_ENDING;
          } else if (!isS(c)) {
            this.text = String.fromCodePoint(c);
          }
        } else if (this.captureToChar(QUESTION)) {
          this.state = S_PI_ENDING;
        }
      }
      sPIEnding() {
        var _a2;
        const c = this.getCodeNorm();
        if (c === GREATER) {
          const { piTarget } = this;
          if (piTarget.toLowerCase() === "xml") {
            this.fail("the XML declaration must appear at the start of the document.");
          }
          (_a2 = this.piHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, {
            target: piTarget,
            body: this.text
          });
          this.piTarget = this.text = "";
          this.state = S_TEXT;
        } else if (c === QUESTION) {
          this.text += "?";
        } else {
          this.text += `?${String.fromCodePoint(c)}`;
          this.state = S_PI_BODY;
        }
        this.xmlDeclPossible = false;
      }
      sXMLDeclNameStart() {
        const c = this.skipSpaces();
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          return;
        }
        if (c !== EOC) {
          this.state = S_XML_DECL_NAME;
          this.name = String.fromCodePoint(c);
        }
      }
      sXMLDeclName() {
        const c = this.captureTo(XML_DECL_NAME_TERMINATOR);
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          this.name += this.text;
          this.text = "";
          this.fail("XML declaration is incomplete.");
          return;
        }
        if (!(isS(c) || c === EQUAL)) {
          return;
        }
        this.name += this.text;
        this.text = "";
        if (!this.xmlDeclExpects.includes(this.name)) {
          switch (this.name.length) {
            case 0:
              this.fail("did not expect any more name/value pairs.");
              break;
            case 1:
              this.fail(`expected the name ${this.xmlDeclExpects[0]}.`);
              break;
            default:
              this.fail(`expected one of ${this.xmlDeclExpects.join(", ")}`);
          }
        }
        this.state = c === EQUAL ? S_XML_DECL_VALUE_START : S_XML_DECL_EQ;
      }
      sXMLDeclEq() {
        const c = this.getCodeNorm();
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          this.fail("XML declaration is incomplete.");
          return;
        }
        if (isS(c)) {
          return;
        }
        if (c !== EQUAL) {
          this.fail("value required.");
        }
        this.state = S_XML_DECL_VALUE_START;
      }
      sXMLDeclValueStart() {
        const c = this.getCodeNorm();
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          this.fail("XML declaration is incomplete.");
          return;
        }
        if (isS(c)) {
          return;
        }
        if (!isQuote(c)) {
          this.fail("value must be quoted.");
          this.q = SPACE;
        } else {
          this.q = c;
        }
        this.state = S_XML_DECL_VALUE;
      }
      sXMLDeclValue() {
        const c = this.captureTo([this.q, QUESTION]);
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          this.text = "";
          this.fail("XML declaration is incomplete.");
          return;
        }
        if (c === EOC) {
          return;
        }
        const value = this.text;
        this.text = "";
        switch (this.name) {
          case "version": {
            this.xmlDeclExpects = ["encoding", "standalone"];
            const version = value;
            this.xmlDecl.version = version;
            if (!/^1\.[0-9]+$/.test(version)) {
              this.fail("version number must match /^1\\.[0-9]+$/.");
            } else if (!this.opt.forceXMLVersion) {
              this.setXMLVersion(version);
            }
            break;
          }
          case "encoding":
            if (!/^[A-Za-z][A-Za-z0-9._-]*$/.test(value)) {
              this.fail("encoding value must match /^[A-Za-z0-9][A-Za-z0-9._-]*$/.");
            }
            this.xmlDeclExpects = ["standalone"];
            this.xmlDecl.encoding = value;
            break;
          case "standalone":
            if (value !== "yes" && value !== "no") {
              this.fail('standalone value must match "yes" or "no".');
            }
            this.xmlDeclExpects = [];
            this.xmlDecl.standalone = value;
            break;
          default:
        }
        this.name = "";
        this.state = S_XML_DECL_SEPARATOR;
      }
      sXMLDeclSeparator() {
        const c = this.getCodeNorm();
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          return;
        }
        if (!isS(c)) {
          this.fail("whitespace required.");
          this.unget();
        }
        this.state = S_XML_DECL_NAME_START;
      }
      sXMLDeclEnding() {
        var _a2;
        const c = this.getCodeNorm();
        if (c === GREATER) {
          if (this.piTarget !== "xml") {
            this.fail("processing instructions are not allowed before root.");
          } else if (this.name !== "version" && this.xmlDeclExpects.includes("version")) {
            this.fail("XML declaration must contain a version.");
          }
          (_a2 = this.xmldeclHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, this.xmlDecl);
          this.name = "";
          this.piTarget = this.text = "";
          this.state = S_TEXT;
        } else {
          this.fail("The character ? is disallowed anywhere in XML declarations.");
        }
        this.xmlDeclPossible = false;
      }
      sOpenTag() {
        var _a2;
        const c = this.captureNameChars();
        if (c === EOC) {
          return;
        }
        const tag = this.tag = {
          name: this.name,
          attributes: /* @__PURE__ */ Object.create(null)
        };
        this.name = "";
        if (this.xmlnsOpt) {
          this.topNS = tag.ns = /* @__PURE__ */ Object.create(null);
        }
        (_a2 = this.openTagStartHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, tag);
        this.sawRoot = true;
        if (!this.fragmentOpt && this.closedRoot) {
          this.fail("documents may contain only one root.");
        }
        switch (c) {
          case GREATER:
            this.openTag();
            break;
          case FORWARD_SLASH:
            this.state = S_OPEN_TAG_SLASH;
            break;
          default:
            if (!isS(c)) {
              this.fail("disallowed character in tag name.");
            }
            this.state = S_ATTRIB;
        }
      }
      sOpenTagSlash() {
        if (this.getCode() === GREATER) {
          this.openSelfClosingTag();
        } else {
          this.fail("forward-slash in opening tag not followed by >.");
          this.state = S_ATTRIB;
        }
      }
      sAttrib() {
        const c = this.skipSpaces();
        if (c === EOC) {
          return;
        }
        if (isNameStartChar(c)) {
          this.unget();
          this.state = S_ATTRIB_NAME;
        } else if (c === GREATER) {
          this.openTag();
        } else if (c === FORWARD_SLASH) {
          this.state = S_OPEN_TAG_SLASH;
        } else {
          this.fail("disallowed character in attribute name.");
        }
      }
      sAttribName() {
        const c = this.captureNameChars();
        if (c === EQUAL) {
          this.state = S_ATTRIB_VALUE;
        } else if (isS(c)) {
          this.state = S_ATTRIB_NAME_SAW_WHITE;
        } else if (c === GREATER) {
          this.fail("attribute without value.");
          this.pushAttrib(this.name, this.name);
          this.name = this.text = "";
          this.openTag();
        } else if (c !== EOC) {
          this.fail("disallowed character in attribute name.");
        }
      }
      sAttribNameSawWhite() {
        const c = this.skipSpaces();
        switch (c) {
          case EOC:
            return;
          case EQUAL:
            this.state = S_ATTRIB_VALUE;
            break;
          default:
            this.fail("attribute without value.");
            this.text = "";
            this.name = "";
            if (c === GREATER) {
              this.openTag();
            } else if (isNameStartChar(c)) {
              this.unget();
              this.state = S_ATTRIB_NAME;
            } else {
              this.fail("disallowed character in attribute name.");
              this.state = S_ATTRIB;
            }
        }
      }
      sAttribValue() {
        const c = this.getCodeNorm();
        if (isQuote(c)) {
          this.q = c;
          this.state = S_ATTRIB_VALUE_QUOTED;
        } else if (!isS(c)) {
          this.fail("unquoted attribute value.");
          this.state = S_ATTRIB_VALUE_UNQUOTED;
          this.unget();
        }
      }
      sAttribValueQuoted() {
        const { q, chunk } = this;
        let { i: start } = this;
        while (true) {
          switch (this.getCode()) {
            case q:
              this.pushAttrib(this.name, this.text + chunk.slice(start, this.prevI));
              this.name = this.text = "";
              this.q = null;
              this.state = S_ATTRIB_VALUE_CLOSED;
              return;
            case AMP:
              this.text += chunk.slice(start, this.prevI);
              this.state = S_ENTITY;
              this.entityReturnState = S_ATTRIB_VALUE_QUOTED;
              return;
            case NL:
            case NL_LIKE:
            case TAB:
              this.text += `${chunk.slice(start, this.prevI)} `;
              start = this.i;
              break;
            case LESS:
              this.text += chunk.slice(start, this.prevI);
              this.fail("disallowed character.");
              return;
            case EOC:
              this.text += chunk.slice(start);
              return;
            default:
          }
        }
      }
      sAttribValueClosed() {
        const c = this.getCodeNorm();
        if (isS(c)) {
          this.state = S_ATTRIB;
        } else if (c === GREATER) {
          this.openTag();
        } else if (c === FORWARD_SLASH) {
          this.state = S_OPEN_TAG_SLASH;
        } else if (isNameStartChar(c)) {
          this.fail("no whitespace between attributes.");
          this.unget();
          this.state = S_ATTRIB_NAME;
        } else {
          this.fail("disallowed character in attribute name.");
        }
      }
      sAttribValueUnquoted() {
        const c = this.captureTo(ATTRIB_VALUE_UNQUOTED_TERMINATOR);
        switch (c) {
          case AMP:
            this.state = S_ENTITY;
            this.entityReturnState = S_ATTRIB_VALUE_UNQUOTED;
            break;
          case LESS:
            this.fail("disallowed character.");
            break;
          case EOC:
            break;
          default:
            if (this.text.includes("]]>")) {
              this.fail('the string "]]>" is disallowed in char data.');
            }
            this.pushAttrib(this.name, this.text);
            this.name = this.text = "";
            if (c === GREATER) {
              this.openTag();
            } else {
              this.state = S_ATTRIB;
            }
        }
      }
      sCloseTag() {
        const c = this.captureNameChars();
        if (c === GREATER) {
          this.closeTag();
        } else if (isS(c)) {
          this.state = S_CLOSE_TAG_SAW_WHITE;
        } else if (c !== EOC) {
          this.fail("disallowed character in closing tag.");
        }
      }
      sCloseTagSawWhite() {
        switch (this.skipSpaces()) {
          case GREATER:
            this.closeTag();
            break;
          case EOC:
            break;
          default:
            this.fail("disallowed character in closing tag.");
        }
      }
      // END OF STATE ENGINE METHODS
      handleTextInRoot() {
        let { i: start, forbiddenState } = this;
        const { chunk, textHandler: handler } = this;
        scanLoop:
          while (true) {
            switch (this.getCode()) {
              case LESS: {
                this.state = S_OPEN_WAKA;
                if (handler !== void 0) {
                  const { text } = this;
                  const slice = chunk.slice(start, this.prevI);
                  if (text.length !== 0) {
                    handler(text + slice);
                    this.text = "";
                  } else if (slice.length !== 0) {
                    handler(slice);
                  }
                }
                forbiddenState = FORBIDDEN_START;
                break scanLoop;
              }
              case AMP:
                this.state = S_ENTITY;
                this.entityReturnState = S_TEXT;
                if (handler !== void 0) {
                  this.text += chunk.slice(start, this.prevI);
                }
                forbiddenState = FORBIDDEN_START;
                break scanLoop;
              case CLOSE_BRACKET:
                switch (forbiddenState) {
                  case FORBIDDEN_START:
                    forbiddenState = FORBIDDEN_BRACKET;
                    break;
                  case FORBIDDEN_BRACKET:
                    forbiddenState = FORBIDDEN_BRACKET_BRACKET;
                    break;
                  case FORBIDDEN_BRACKET_BRACKET:
                    break;
                  default:
                    throw new Error("impossible state");
                }
                break;
              case GREATER:
                if (forbiddenState === FORBIDDEN_BRACKET_BRACKET) {
                  this.fail('the string "]]>" is disallowed in char data.');
                }
                forbiddenState = FORBIDDEN_START;
                break;
              case NL_LIKE:
                if (handler !== void 0) {
                  this.text += `${chunk.slice(start, this.prevI)}
`;
                }
                start = this.i;
                forbiddenState = FORBIDDEN_START;
                break;
              case EOC:
                if (handler !== void 0) {
                  this.text += chunk.slice(start);
                }
                break scanLoop;
              default:
                forbiddenState = FORBIDDEN_START;
            }
          }
        this.forbiddenState = forbiddenState;
      }
      handleTextOutsideRoot() {
        let { i: start } = this;
        const { chunk, textHandler: handler } = this;
        let nonSpace = false;
        outRootLoop:
          while (true) {
            const code = this.getCode();
            switch (code) {
              case LESS: {
                this.state = S_OPEN_WAKA;
                if (handler !== void 0) {
                  const { text } = this;
                  const slice = chunk.slice(start, this.prevI);
                  if (text.length !== 0) {
                    handler(text + slice);
                    this.text = "";
                  } else if (slice.length !== 0) {
                    handler(slice);
                  }
                }
                break outRootLoop;
              }
              case AMP:
                this.state = S_ENTITY;
                this.entityReturnState = S_TEXT;
                if (handler !== void 0) {
                  this.text += chunk.slice(start, this.prevI);
                }
                nonSpace = true;
                break outRootLoop;
              case NL_LIKE:
                if (handler !== void 0) {
                  this.text += `${chunk.slice(start, this.prevI)}
`;
                }
                start = this.i;
                break;
              case EOC:
                if (handler !== void 0) {
                  this.text += chunk.slice(start);
                }
                break outRootLoop;
              default:
                if (!isS(code)) {
                  nonSpace = true;
                }
            }
          }
        if (!nonSpace) {
          return;
        }
        if (!this.sawRoot && !this.reportedTextBeforeRoot) {
          this.fail("text data outside of root node.");
          this.reportedTextBeforeRoot = true;
        }
        if (this.closedRoot && !this.reportedTextAfterRoot) {
          this.fail("text data outside of root node.");
          this.reportedTextAfterRoot = true;
        }
      }
      pushAttribNS(name2, value) {
        var _a2;
        const { prefix, local } = this.qname(name2);
        const attr = { name: name2, prefix, local, value };
        this.attribList.push(attr);
        (_a2 = this.attributeHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, attr);
        if (prefix === "xmlns") {
          const trimmed = value.trim();
          if (this.currentXMLVersion === "1.0" && trimmed === "") {
            this.fail("invalid attempt to undefine prefix in XML 1.0");
          }
          this.topNS[local] = trimmed;
          nsPairCheck(this, local, trimmed);
        } else if (name2 === "xmlns") {
          const trimmed = value.trim();
          this.topNS[""] = trimmed;
          nsPairCheck(this, "", trimmed);
        }
      }
      pushAttribPlain(name2, value) {
        var _a2;
        const attr = { name: name2, value };
        this.attribList.push(attr);
        (_a2 = this.attributeHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, attr);
      }
      /**
       * End parsing. This performs final well-formedness checks and resets the
       * parser to a clean state.
       *
       * @returns this
       */
      end() {
        var _a2, _b;
        if (!this.sawRoot) {
          this.fail("document must contain a root element.");
        }
        const { tags: tags2 } = this;
        while (tags2.length > 0) {
          const tag = tags2.pop();
          this.fail(`unclosed tag: ${tag.name}`);
        }
        if (this.state !== S_BEGIN && this.state !== S_TEXT) {
          this.fail("unexpected end.");
        }
        const { text } = this;
        if (text.length !== 0) {
          (_a2 = this.textHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, text);
          this.text = "";
        }
        this._closed = true;
        (_b = this.endHandler) === null || _b === void 0 ? void 0 : _b.call(this);
        this._init();
        return this;
      }
      /**
       * Resolve a namespace prefix.
       *
       * @param prefix The prefix to resolve.
       *
       * @returns The namespace URI or ``undefined`` if the prefix is not defined.
       */
      resolve(prefix) {
        var _a2, _b;
        let uri = this.topNS[prefix];
        if (uri !== void 0) {
          return uri;
        }
        const { tags: tags2 } = this;
        for (let index = tags2.length - 1; index >= 0; index--) {
          uri = tags2[index].ns[prefix];
          if (uri !== void 0) {
            return uri;
          }
        }
        uri = this.ns[prefix];
        if (uri !== void 0) {
          return uri;
        }
        return (_b = (_a2 = this.opt).resolvePrefix) === null || _b === void 0 ? void 0 : _b.call(_a2, prefix);
      }
      /**
       * Parse a qname into its prefix and local name parts.
       *
       * @param name The name to parse
       *
       * @returns
       */
      qname(name2) {
        const colon = name2.indexOf(":");
        if (colon === -1) {
          return { prefix: "", local: name2 };
        }
        const local = name2.slice(colon + 1);
        const prefix = name2.slice(0, colon);
        if (prefix === "" || local === "" || local.includes(":")) {
          this.fail(`malformed name: ${name2}.`);
        }
        return { prefix, local };
      }
      processAttribsNS() {
        var _a2;
        const { attribList } = this;
        const tag = this.tag;
        {
          const { prefix, local } = this.qname(tag.name);
          tag.prefix = prefix;
          tag.local = local;
          const uri = tag.uri = (_a2 = this.resolve(prefix)) !== null && _a2 !== void 0 ? _a2 : "";
          if (prefix !== "") {
            if (prefix === "xmlns") {
              this.fail('tags may not have "xmlns" as prefix.');
            }
            if (uri === "") {
              this.fail(`unbound namespace prefix: ${JSON.stringify(prefix)}.`);
              tag.uri = prefix;
            }
          }
        }
        if (attribList.length === 0) {
          return;
        }
        const { attributes: attributes2 } = tag;
        const seen = /* @__PURE__ */ new Set();
        for (const attr of attribList) {
          const { name: name2, prefix, local } = attr;
          let uri;
          let eqname;
          if (prefix === "") {
            uri = name2 === "xmlns" ? XMLNS_NAMESPACE : "";
            eqname = name2;
          } else {
            uri = this.resolve(prefix);
            if (uri === void 0) {
              this.fail(`unbound namespace prefix: ${JSON.stringify(prefix)}.`);
              uri = prefix;
            }
            eqname = `{${uri}}${local}`;
          }
          if (seen.has(eqname)) {
            this.fail(`duplicate attribute: ${eqname}.`);
          }
          seen.add(eqname);
          attr.uri = uri;
          attributes2[name2] = attr;
        }
        this.attribList = [];
      }
      processAttribsPlain() {
        const { attribList } = this;
        const attributes2 = this.tag.attributes;
        for (const { name: name2, value } of attribList) {
          if (attributes2[name2] !== void 0) {
            this.fail(`duplicate attribute: ${name2}.`);
          }
          attributes2[name2] = value;
        }
        this.attribList = [];
      }
      /**
       * Handle a complete open tag. This parser code calls this once it has seen
       * the whole tag. This method checks for well-formeness and then emits
       * ``onopentag``.
       */
      openTag() {
        var _a2;
        this.processAttribs();
        const { tags: tags2 } = this;
        const tag = this.tag;
        tag.isSelfClosing = false;
        (_a2 = this.openTagHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, tag);
        tags2.push(tag);
        this.state = S_TEXT;
        this.name = "";
      }
      /**
       * Handle a complete self-closing tag. This parser code calls this once it has
       * seen the whole tag. This method checks for well-formeness and then emits
       * ``onopentag`` and ``onclosetag``.
       */
      openSelfClosingTag() {
        var _a2, _b, _c;
        this.processAttribs();
        const { tags: tags2 } = this;
        const tag = this.tag;
        tag.isSelfClosing = true;
        (_a2 = this.openTagHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, tag);
        (_b = this.closeTagHandler) === null || _b === void 0 ? void 0 : _b.call(this, tag);
        const top = this.tag = (_c = tags2[tags2.length - 1]) !== null && _c !== void 0 ? _c : null;
        if (top === null) {
          this.closedRoot = true;
        }
        this.state = S_TEXT;
        this.name = "";
      }
      /**
       * Handle a complete close tag. This parser code calls this once it has seen
       * the whole tag. This method checks for well-formeness and then emits
       * ``onclosetag``.
       */
      closeTag() {
        const { tags: tags2, name: name2 } = this;
        this.state = S_TEXT;
        this.name = "";
        if (name2 === "") {
          this.fail("weird empty close tag.");
          this.text += "</>";
          return;
        }
        const handler = this.closeTagHandler;
        let l = tags2.length;
        while (l-- > 0) {
          const tag = this.tag = tags2.pop();
          this.topNS = tag.ns;
          handler === null || handler === void 0 ? void 0 : handler(tag);
          if (tag.name === name2) {
            break;
          }
          this.fail("unexpected close tag.");
        }
        if (l === 0) {
          this.closedRoot = true;
        } else if (l < 0) {
          this.fail(`unmatched closing tag: ${name2}.`);
          this.text += `</${name2}>`;
        }
      }
      /**
       * Resolves an entity. Makes any necessary well-formedness checks.
       *
       * @param entity The entity to resolve.
       *
       * @returns The parsed entity.
       */
      parseEntity(entity) {
        if (entity[0] !== "#") {
          const defined = this.ENTITIES[entity];
          if (defined !== void 0) {
            return defined;
          }
          this.fail(this.isName(entity) ? "undefined entity." : "disallowed character in entity name.");
          return `&${entity};`;
        }
        let num = NaN;
        if (entity[1] === "x" && /^#x[0-9a-f]+$/i.test(entity)) {
          num = parseInt(entity.slice(2), 16);
        } else if (/^#[0-9]+$/.test(entity)) {
          num = parseInt(entity.slice(1), 10);
        }
        if (!this.isChar(num)) {
          this.fail("malformed character entity.");
          return `&${entity};`;
        }
        return String.fromCodePoint(num);
      }
    };
    exports2.SaxesParser = SaxesParser2;
  }
});

// node_modules/ipaddr.js/lib/ipaddr.js
var require_ipaddr = __commonJS({
  "node_modules/ipaddr.js/lib/ipaddr.js"(exports2, module2) {
    (function(root) {
      "use strict";
      const ipv4Part = "(0?\\d+|0x[a-f0-9]+)";
      const ipv4Regexes = {
        fourOctet: new RegExp(`^${ipv4Part}\\.${ipv4Part}\\.${ipv4Part}\\.${ipv4Part}$`, "i"),
        threeOctet: new RegExp(`^${ipv4Part}\\.${ipv4Part}\\.${ipv4Part}$`, "i"),
        twoOctet: new RegExp(`^${ipv4Part}\\.${ipv4Part}$`, "i"),
        longValue: new RegExp(`^${ipv4Part}$`, "i")
      };
      const octalRegex = new RegExp(`^0[0-7]+$`, "i");
      const hexRegex = new RegExp(`^0x[a-f0-9]+$`, "i");
      const zoneIndex = "%[0-9a-z]{1,}";
      const ipv6Part = "(?:[0-9a-f]+::?)+";
      const ipv6Regexes = {
        zoneIndex: new RegExp(zoneIndex, "i"),
        "native": new RegExp(`^(::)?(${ipv6Part})?([0-9a-f]+)?(::)?(${zoneIndex})?$`, "i"),
        deprecatedTransitional: new RegExp(`^(?:::)(${ipv4Part}\\.${ipv4Part}\\.${ipv4Part}\\.${ipv4Part}(${zoneIndex})?)$`, "i"),
        transitional: new RegExp(`^((?:${ipv6Part})|(?:::)(?:${ipv6Part})?)${ipv4Part}\\.${ipv4Part}\\.${ipv4Part}\\.${ipv4Part}(${zoneIndex})?$`, "i")
      };
      function expandIPv6(string2, parts) {
        if (string2.indexOf("::") !== string2.lastIndexOf("::")) {
          return null;
        }
        let colonCount = 0;
        let lastColon = -1;
        let zoneId = (string2.match(ipv6Regexes.zoneIndex) || [])[0];
        let replacement, replacementCount;
        if (zoneId) {
          zoneId = zoneId.substring(1);
          string2 = string2.replace(/%.+$/, "");
        }
        while ((lastColon = string2.indexOf(":", lastColon + 1)) >= 0) {
          colonCount++;
        }
        if (string2.substr(0, 2) === "::") {
          colonCount--;
        }
        if (string2.substr(-2, 2) === "::") {
          colonCount--;
        }
        if (colonCount > parts) {
          return null;
        }
        replacementCount = parts - colonCount;
        replacement = ":";
        while (replacementCount--) {
          replacement += "0:";
        }
        string2 = string2.replace("::", replacement);
        if (string2[0] === ":") {
          string2 = string2.slice(1);
        }
        if (string2[string2.length - 1] === ":") {
          string2 = string2.slice(0, -1);
        }
        parts = (function() {
          const ref = string2.split(":");
          const results = [];
          for (let i = 0; i < ref.length; i++) {
            results.push(parseInt(ref[i], 16));
          }
          return results;
        })();
        return {
          parts,
          zoneId
        };
      }
      function matchCIDR(first, second, partSize, cidrBits) {
        if (first.length !== second.length) {
          throw new Error("ipaddr: cannot match CIDR for objects with different lengths");
        }
        let part = 0;
        let shift;
        while (cidrBits > 0) {
          shift = partSize - cidrBits;
          if (shift < 0) {
            shift = 0;
          }
          if (first[part] >> shift !== second[part] >> shift) {
            return false;
          }
          cidrBits -= partSize;
          part += 1;
        }
        return true;
      }
      function parseIntAuto(string2) {
        if (hexRegex.test(string2)) {
          return parseInt(string2, 16);
        }
        if (string2[0] === "0" && !isNaN(parseInt(string2[1], 10))) {
          if (octalRegex.test(string2)) {
            return parseInt(string2, 8);
          }
          throw new Error(`ipaddr: cannot parse ${string2} as octal`);
        }
        return parseInt(string2, 10);
      }
      function padPart(part, length) {
        while (part.length < length) {
          part = `0${part}`;
        }
        return part;
      }
      const ipaddr2 = {};
      ipaddr2.IPv4 = (function() {
        function IPv4(octets) {
          if (octets.length !== 4) {
            throw new Error("ipaddr: ipv4 octet count should be 4");
          }
          let i, octet;
          for (i = 0; i < octets.length; i++) {
            octet = octets[i];
            if (!(0 <= octet && octet <= 255)) {
              throw new Error("ipaddr: ipv4 octet should fit in 8 bits");
            }
          }
          this.octets = octets;
        }
        IPv4.prototype.SpecialRanges = {
          unspecified: [[new IPv4([0, 0, 0, 0]), 8]],
          broadcast: [[new IPv4([255, 255, 255, 255]), 32]],
          // RFC3171
          multicast: [[new IPv4([224, 0, 0, 0]), 4]],
          // RFC3927
          linkLocal: [[new IPv4([169, 254, 0, 0]), 16]],
          // RFC5735
          loopback: [[new IPv4([127, 0, 0, 0]), 8]],
          // RFC6598
          carrierGradeNat: [[new IPv4([100, 64, 0, 0]), 10]],
          // RFC1918
          "private": [
            [new IPv4([10, 0, 0, 0]), 8],
            [new IPv4([172, 16, 0, 0]), 12],
            [new IPv4([192, 168, 0, 0]), 16]
          ],
          // Reserved and testing-only ranges; RFCs 5735, 5737, 2544, 1700
          reserved: [
            [new IPv4([192, 0, 0, 0]), 24],
            [new IPv4([192, 0, 2, 0]), 24],
            [new IPv4([192, 88, 99, 0]), 24],
            [new IPv4([198, 18, 0, 0]), 15],
            [new IPv4([198, 51, 100, 0]), 24],
            [new IPv4([203, 0, 113, 0]), 24],
            [new IPv4([240, 0, 0, 0]), 4]
          ],
          // RFC7534, RFC7535
          as112: [
            [new IPv4([192, 175, 48, 0]), 24],
            [new IPv4([192, 31, 196, 0]), 24]
          ],
          // RFC7450
          amt: [
            [new IPv4([192, 52, 193, 0]), 24]
          ]
        };
        IPv4.prototype.kind = function() {
          return "ipv4";
        };
        IPv4.prototype.match = function(other, cidrRange) {
          let ref;
          if (cidrRange === void 0) {
            ref = other;
            other = ref[0];
            cidrRange = ref[1];
          }
          if (other.kind() !== "ipv4") {
            throw new Error("ipaddr: cannot match ipv4 address with non-ipv4 one");
          }
          return matchCIDR(this.octets, other.octets, 8, cidrRange);
        };
        IPv4.prototype.prefixLengthFromSubnetMask = function() {
          let cidr = 0;
          let stop = false;
          const zerotable = {
            0: 8,
            128: 7,
            192: 6,
            224: 5,
            240: 4,
            248: 3,
            252: 2,
            254: 1,
            255: 0
          };
          let i, octet, zeros;
          for (i = 3; i >= 0; i -= 1) {
            octet = this.octets[i];
            if (octet in zerotable) {
              zeros = zerotable[octet];
              if (stop && zeros !== 0) {
                return null;
              }
              if (zeros !== 8) {
                stop = true;
              }
              cidr += zeros;
            } else {
              return null;
            }
          }
          return 32 - cidr;
        };
        IPv4.prototype.range = function() {
          return ipaddr2.subnetMatch(this, this.SpecialRanges);
        };
        IPv4.prototype.toByteArray = function() {
          return this.octets.slice(0);
        };
        IPv4.prototype.toIPv4MappedAddress = function() {
          return ipaddr2.IPv6.parse(`::ffff:${this.toString()}`);
        };
        IPv4.prototype.toNormalizedString = function() {
          return this.toString();
        };
        IPv4.prototype.toString = function() {
          return this.octets.join(".");
        };
        return IPv4;
      })();
      ipaddr2.IPv4.broadcastAddressFromCIDR = function(string2) {
        try {
          const cidr = this.parseCIDR(string2);
          const ipInterfaceOctets = cidr[0].toByteArray();
          const subnetMaskOctets = this.subnetMaskFromPrefixLength(cidr[1]).toByteArray();
          const octets = [];
          let i = 0;
          while (i < 4) {
            octets.push(parseInt(ipInterfaceOctets[i], 10) | parseInt(subnetMaskOctets[i], 10) ^ 255);
            i++;
          }
          return new this(octets);
        } catch (e) {
          throw new Error("ipaddr: the address does not have IPv4 CIDR format");
        }
      };
      ipaddr2.IPv4.isIPv4 = function(string2) {
        return this.parser(string2) !== null;
      };
      ipaddr2.IPv4.isValid = function(string2) {
        try {
          new this(this.parser(string2));
          return true;
        } catch (e) {
          return false;
        }
      };
      ipaddr2.IPv4.isValidCIDR = function(string2) {
        try {
          this.parseCIDR(string2);
          return true;
        } catch (e) {
          return false;
        }
      };
      ipaddr2.IPv4.isValidFourPartDecimal = function(string2) {
        if (ipaddr2.IPv4.isValid(string2) && string2.match(/^(0|[1-9]\d*)(\.(0|[1-9]\d*)){3}$/)) {
          return true;
        } else {
          return false;
        }
      };
      ipaddr2.IPv4.networkAddressFromCIDR = function(string2) {
        let cidr, i, ipInterfaceOctets, octets, subnetMaskOctets;
        try {
          cidr = this.parseCIDR(string2);
          ipInterfaceOctets = cidr[0].toByteArray();
          subnetMaskOctets = this.subnetMaskFromPrefixLength(cidr[1]).toByteArray();
          octets = [];
          i = 0;
          while (i < 4) {
            octets.push(parseInt(ipInterfaceOctets[i], 10) & parseInt(subnetMaskOctets[i], 10));
            i++;
          }
          return new this(octets);
        } catch (e) {
          throw new Error("ipaddr: the address does not have IPv4 CIDR format");
        }
      };
      ipaddr2.IPv4.parse = function(string2) {
        const parts = this.parser(string2);
        if (parts === null) {
          throw new Error("ipaddr: string is not formatted like an IPv4 Address");
        }
        return new this(parts);
      };
      ipaddr2.IPv4.parseCIDR = function(string2) {
        let match;
        if (match = string2.match(/^(.+)\/(\d+)$/)) {
          const maskLength = parseInt(match[2]);
          if (maskLength >= 0 && maskLength <= 32) {
            const parsed = [this.parse(match[1]), maskLength];
            Object.defineProperty(parsed, "toString", {
              value: function() {
                return this.join("/");
              }
            });
            return parsed;
          }
        }
        throw new Error("ipaddr: string is not formatted like an IPv4 CIDR range");
      };
      ipaddr2.IPv4.parser = function(string2) {
        let match, part, value;
        if (match = string2.match(ipv4Regexes.fourOctet)) {
          return (function() {
            const ref = match.slice(1, 6);
            const results = [];
            for (let i = 0; i < ref.length; i++) {
              part = ref[i];
              results.push(parseIntAuto(part));
            }
            return results;
          })();
        } else if (match = string2.match(ipv4Regexes.longValue)) {
          value = parseIntAuto(match[1]);
          if (value > 4294967295 || value < 0) {
            throw new Error("ipaddr: address outside defined range");
          }
          return (function() {
            const results = [];
            let shift;
            for (shift = 0; shift <= 24; shift += 8) {
              results.push(value >> shift & 255);
            }
            return results;
          })().reverse();
        } else if (match = string2.match(ipv4Regexes.twoOctet)) {
          return (function() {
            const ref = match.slice(1, 4);
            const results = [];
            value = parseIntAuto(ref[1]);
            if (value > 16777215 || value < 0) {
              throw new Error("ipaddr: address outside defined range");
            }
            results.push(parseIntAuto(ref[0]));
            results.push(value >> 16 & 255);
            results.push(value >> 8 & 255);
            results.push(value & 255);
            return results;
          })();
        } else if (match = string2.match(ipv4Regexes.threeOctet)) {
          return (function() {
            const ref = match.slice(1, 5);
            const results = [];
            value = parseIntAuto(ref[2]);
            if (value > 65535 || value < 0) {
              throw new Error("ipaddr: address outside defined range");
            }
            results.push(parseIntAuto(ref[0]));
            results.push(parseIntAuto(ref[1]));
            results.push(value >> 8 & 255);
            results.push(value & 255);
            return results;
          })();
        } else {
          return null;
        }
      };
      ipaddr2.IPv4.subnetMaskFromPrefixLength = function(prefix) {
        prefix = parseInt(prefix);
        if (prefix < 0 || prefix > 32) {
          throw new Error("ipaddr: invalid IPv4 prefix length");
        }
        const octets = [0, 0, 0, 0];
        let j = 0;
        const filledOctetCount = Math.floor(prefix / 8);
        while (j < filledOctetCount) {
          octets[j] = 255;
          j++;
        }
        if (filledOctetCount < 4) {
          octets[filledOctetCount] = Math.pow(2, prefix % 8) - 1 << 8 - prefix % 8;
        }
        return new this(octets);
      };
      ipaddr2.IPv6 = (function() {
        function IPv6(parts, zoneId) {
          let i, part;
          if (parts.length === 16) {
            this.parts = [];
            for (i = 0; i <= 14; i += 2) {
              this.parts.push(parts[i] << 8 | parts[i + 1]);
            }
          } else if (parts.length === 8) {
            this.parts = parts;
          } else {
            throw new Error("ipaddr: ipv6 part count should be 8 or 16");
          }
          for (i = 0; i < this.parts.length; i++) {
            part = this.parts[i];
            if (!(0 <= part && part <= 65535)) {
              throw new Error("ipaddr: ipv6 part should fit in 16 bits");
            }
          }
          if (zoneId) {
            this.zoneId = zoneId;
          }
        }
        IPv6.prototype.SpecialRanges = {
          // RFC4291, here and after
          unspecified: [new IPv6([0, 0, 0, 0, 0, 0, 0, 0]), 128],
          linkLocal: [new IPv6([65152, 0, 0, 0, 0, 0, 0, 0]), 10],
          multicast: [new IPv6([65280, 0, 0, 0, 0, 0, 0, 0]), 8],
          loopback: [new IPv6([0, 0, 0, 0, 0, 0, 0, 1]), 128],
          uniqueLocal: [new IPv6([64512, 0, 0, 0, 0, 0, 0, 0]), 7],
          ipv4Mapped: [new IPv6([0, 0, 0, 0, 0, 65535, 0, 0]), 96],
          // RFC6666
          discard: [new IPv6([256, 0, 0, 0, 0, 0, 0, 0]), 64],
          // RFC6145
          rfc6145: [new IPv6([0, 0, 0, 0, 65535, 0, 0, 0]), 96],
          // RFC6052
          rfc6052: [new IPv6([100, 65435, 0, 0, 0, 0, 0, 0]), 96],
          // RFC3056
          "6to4": [new IPv6([8194, 0, 0, 0, 0, 0, 0, 0]), 16],
          // RFC6052, RFC6146
          teredo: [new IPv6([8193, 0, 0, 0, 0, 0, 0, 0]), 32],
          // RFC5180
          benchmarking: [new IPv6([8193, 2, 0, 0, 0, 0, 0, 0]), 48],
          // RFC7450
          amt: [new IPv6([8193, 3, 0, 0, 0, 0, 0, 0]), 32],
          as112v6: [
            [new IPv6([8193, 4, 274, 0, 0, 0, 0, 0]), 48],
            [new IPv6([9760, 79, 32768, 0, 0, 0, 0, 0]), 48]
          ],
          deprecated: [new IPv6([8193, 16, 0, 0, 0, 0, 0, 0]), 28],
          orchid2: [new IPv6([8193, 32, 0, 0, 0, 0, 0, 0]), 28],
          droneRemoteIdProtocolEntityTags: [new IPv6([8193, 48, 0, 0, 0, 0, 0, 0]), 28],
          reserved: [
            // RFC3849
            [new IPv6([8193, 0, 0, 0, 0, 0, 0, 0]), 23],
            // RFC2928
            [new IPv6([8193, 3512, 0, 0, 0, 0, 0, 0]), 32]
          ]
        };
        IPv6.prototype.isIPv4MappedAddress = function() {
          return this.range() === "ipv4Mapped";
        };
        IPv6.prototype.kind = function() {
          return "ipv6";
        };
        IPv6.prototype.match = function(other, cidrRange) {
          let ref;
          if (cidrRange === void 0) {
            ref = other;
            other = ref[0];
            cidrRange = ref[1];
          }
          if (other.kind() !== "ipv6") {
            throw new Error("ipaddr: cannot match ipv6 address with non-ipv6 one");
          }
          return matchCIDR(this.parts, other.parts, 16, cidrRange);
        };
        IPv6.prototype.prefixLengthFromSubnetMask = function() {
          let cidr = 0;
          let stop = false;
          const zerotable = {
            0: 16,
            32768: 15,
            49152: 14,
            57344: 13,
            61440: 12,
            63488: 11,
            64512: 10,
            65024: 9,
            65280: 8,
            65408: 7,
            65472: 6,
            65504: 5,
            65520: 4,
            65528: 3,
            65532: 2,
            65534: 1,
            65535: 0
          };
          let part, zeros;
          for (let i = 7; i >= 0; i -= 1) {
            part = this.parts[i];
            if (part in zerotable) {
              zeros = zerotable[part];
              if (stop && zeros !== 0) {
                return null;
              }
              if (zeros !== 16) {
                stop = true;
              }
              cidr += zeros;
            } else {
              return null;
            }
          }
          return 128 - cidr;
        };
        IPv6.prototype.range = function() {
          return ipaddr2.subnetMatch(this, this.SpecialRanges);
        };
        IPv6.prototype.toByteArray = function() {
          let part;
          const bytes = [];
          const ref = this.parts;
          for (let i = 0; i < ref.length; i++) {
            part = ref[i];
            bytes.push(part >> 8);
            bytes.push(part & 255);
          }
          return bytes;
        };
        IPv6.prototype.toFixedLengthString = function() {
          const addr = (function() {
            const results = [];
            for (let i = 0; i < this.parts.length; i++) {
              results.push(padPart(this.parts[i].toString(16), 4));
            }
            return results;
          }).call(this).join(":");
          let suffix = "";
          if (this.zoneId) {
            suffix = `%${this.zoneId}`;
          }
          return addr + suffix;
        };
        IPv6.prototype.toIPv4Address = function() {
          if (!this.isIPv4MappedAddress()) {
            throw new Error("ipaddr: trying to convert a generic ipv6 address to ipv4");
          }
          const ref = this.parts.slice(-2);
          const high = ref[0];
          const low = ref[1];
          return new ipaddr2.IPv4([high >> 8, high & 255, low >> 8, low & 255]);
        };
        IPv6.prototype.toNormalizedString = function() {
          const addr = (function() {
            const results = [];
            for (let i = 0; i < this.parts.length; i++) {
              results.push(this.parts[i].toString(16));
            }
            return results;
          }).call(this).join(":");
          let suffix = "";
          if (this.zoneId) {
            suffix = `%${this.zoneId}`;
          }
          return addr + suffix;
        };
        IPv6.prototype.toRFC5952String = function() {
          const regex = /((^|:)(0(:|$)){2,})/g;
          const string2 = this.toNormalizedString();
          let bestMatchIndex = 0;
          let bestMatchLength = -1;
          let match;
          while (match = regex.exec(string2)) {
            if (match[0].length > bestMatchLength) {
              bestMatchIndex = match.index;
              bestMatchLength = match[0].length;
            }
          }
          if (bestMatchLength < 0) {
            return string2;
          }
          return `${string2.substring(0, bestMatchIndex)}::${string2.substring(bestMatchIndex + bestMatchLength)}`;
        };
        IPv6.prototype.toString = function() {
          return this.toRFC5952String();
        };
        return IPv6;
      })();
      ipaddr2.IPv6.broadcastAddressFromCIDR = function(string2) {
        try {
          const cidr = this.parseCIDR(string2);
          const ipInterfaceOctets = cidr[0].toByteArray();
          const subnetMaskOctets = this.subnetMaskFromPrefixLength(cidr[1]).toByteArray();
          const octets = [];
          let i = 0;
          while (i < 16) {
            octets.push(parseInt(ipInterfaceOctets[i], 10) | parseInt(subnetMaskOctets[i], 10) ^ 255);
            i++;
          }
          return new this(octets);
        } catch (e) {
          throw new Error(`ipaddr: the address does not have IPv6 CIDR format (${e})`);
        }
      };
      ipaddr2.IPv6.isIPv6 = function(string2) {
        return this.parser(string2) !== null;
      };
      ipaddr2.IPv6.isValid = function(string2) {
        if (typeof string2 === "string" && string2.indexOf(":") === -1) {
          return false;
        }
        try {
          const addr = this.parser(string2);
          new this(addr.parts, addr.zoneId);
          return true;
        } catch (e) {
          return false;
        }
      };
      ipaddr2.IPv6.isValidCIDR = function(string2) {
        if (typeof string2 === "string" && string2.indexOf(":") === -1) {
          return false;
        }
        try {
          this.parseCIDR(string2);
          return true;
        } catch (e) {
          return false;
        }
      };
      ipaddr2.IPv6.networkAddressFromCIDR = function(string2) {
        let cidr, i, ipInterfaceOctets, octets, subnetMaskOctets;
        try {
          cidr = this.parseCIDR(string2);
          ipInterfaceOctets = cidr[0].toByteArray();
          subnetMaskOctets = this.subnetMaskFromPrefixLength(cidr[1]).toByteArray();
          octets = [];
          i = 0;
          while (i < 16) {
            octets.push(parseInt(ipInterfaceOctets[i], 10) & parseInt(subnetMaskOctets[i], 10));
            i++;
          }
          return new this(octets);
        } catch (e) {
          throw new Error(`ipaddr: the address does not have IPv6 CIDR format (${e})`);
        }
      };
      ipaddr2.IPv6.parse = function(string2) {
        const addr = this.parser(string2);
        if (addr.parts === null) {
          throw new Error("ipaddr: string is not formatted like an IPv6 Address");
        }
        return new this(addr.parts, addr.zoneId);
      };
      ipaddr2.IPv6.parseCIDR = function(string2) {
        let maskLength, match, parsed;
        if (match = string2.match(/^(.+)\/(\d+)$/)) {
          maskLength = parseInt(match[2]);
          if (maskLength >= 0 && maskLength <= 128) {
            parsed = [this.parse(match[1]), maskLength];
            Object.defineProperty(parsed, "toString", {
              value: function() {
                return this.join("/");
              }
            });
            return parsed;
          }
        }
        throw new Error("ipaddr: string is not formatted like an IPv6 CIDR range");
      };
      ipaddr2.IPv6.parser = function(string2) {
        let addr, i, match, octet, octets, zoneId;
        if (match = string2.match(ipv6Regexes.deprecatedTransitional)) {
          return this.parser(`::ffff:${match[1]}`);
        }
        if (ipv6Regexes.native.test(string2)) {
          return expandIPv6(string2, 8);
        }
        if (match = string2.match(ipv6Regexes.transitional)) {
          zoneId = match[6] || "";
          addr = match[1];
          if (!match[1].endsWith("::")) {
            addr = addr.slice(0, -1);
          }
          addr = expandIPv6(addr + zoneId, 6);
          if (addr.parts) {
            octets = [
              parseInt(match[2]),
              parseInt(match[3]),
              parseInt(match[4]),
              parseInt(match[5])
            ];
            for (i = 0; i < octets.length; i++) {
              octet = octets[i];
              if (!(0 <= octet && octet <= 255)) {
                return null;
              }
            }
            addr.parts.push(octets[0] << 8 | octets[1]);
            addr.parts.push(octets[2] << 8 | octets[3]);
            return {
              parts: addr.parts,
              zoneId: addr.zoneId
            };
          }
        }
        return null;
      };
      ipaddr2.IPv6.subnetMaskFromPrefixLength = function(prefix) {
        prefix = parseInt(prefix);
        if (prefix < 0 || prefix > 128) {
          throw new Error("ipaddr: invalid IPv6 prefix length");
        }
        const octets = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        let j = 0;
        const filledOctetCount = Math.floor(prefix / 8);
        while (j < filledOctetCount) {
          octets[j] = 255;
          j++;
        }
        if (filledOctetCount < 16) {
          octets[filledOctetCount] = Math.pow(2, prefix % 8) - 1 << 8 - prefix % 8;
        }
        return new this(octets);
      };
      ipaddr2.fromByteArray = function(bytes) {
        const length = bytes.length;
        if (length === 4) {
          return new ipaddr2.IPv4(bytes);
        } else if (length === 16) {
          return new ipaddr2.IPv6(bytes);
        } else {
          throw new Error("ipaddr: the binary input is neither an IPv6 nor IPv4 address");
        }
      };
      ipaddr2.isValid = function(string2) {
        return ipaddr2.IPv6.isValid(string2) || ipaddr2.IPv4.isValid(string2);
      };
      ipaddr2.isValidCIDR = function(string2) {
        return ipaddr2.IPv6.isValidCIDR(string2) || ipaddr2.IPv4.isValidCIDR(string2);
      };
      ipaddr2.parse = function(string2) {
        if (ipaddr2.IPv6.isValid(string2)) {
          return ipaddr2.IPv6.parse(string2);
        } else if (ipaddr2.IPv4.isValid(string2)) {
          return ipaddr2.IPv4.parse(string2);
        } else {
          throw new Error("ipaddr: the address has neither IPv6 nor IPv4 format");
        }
      };
      ipaddr2.parseCIDR = function(string2) {
        try {
          return ipaddr2.IPv6.parseCIDR(string2);
        } catch (e) {
          try {
            return ipaddr2.IPv4.parseCIDR(string2);
          } catch (e2) {
            throw new Error("ipaddr: the address has neither IPv6 nor IPv4 CIDR format");
          }
        }
      };
      ipaddr2.process = function(string2) {
        const addr = this.parse(string2);
        if (addr.kind() === "ipv6" && addr.isIPv4MappedAddress()) {
          return addr.toIPv4Address();
        } else {
          return addr;
        }
      };
      ipaddr2.subnetMatch = function(address, rangeList, defaultName) {
        let i, rangeName, rangeSubnets, subnet;
        if (defaultName === void 0 || defaultName === null) {
          defaultName = "unicast";
        }
        for (rangeName in rangeList) {
          if (Object.prototype.hasOwnProperty.call(rangeList, rangeName)) {
            rangeSubnets = rangeList[rangeName];
            if (rangeSubnets[0] && !(rangeSubnets[0] instanceof Array)) {
              rangeSubnets = [rangeSubnets];
            }
            for (i = 0; i < rangeSubnets.length; i++) {
              subnet = rangeSubnets[i];
              if (address.kind() === subnet[0].kind() && address.match.apply(address, subnet)) {
                return rangeName;
              }
            }
          }
        }
        return defaultName;
      };
      if (typeof module2 !== "undefined" && module2.exports) {
        module2.exports = ipaddr2;
      } else {
        root.ipaddr = ipaddr2;
      }
    })(exports2);
  }
});

// main.ts
var main_exports = {};
__export(main_exports, {
  default: () => VaultVersionControlPlugin
});
module.exports = __toCommonJS(main_exports);

// src/events.ts
var import_obsidian = require("obsidian");

// src/validation.ts
function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function parseRecord(text) {
  const value = JSON.parse(text);
  if (!isRecord(value)) throw new Error("Expected a JSON object.");
  return value;
}
function failureMessage(error) {
  return isRecord(error) && typeof error.message === "string" ? error.message : String(error);
}
function errorCode(error) {
  return isRecord(error) && typeof error.code === "string" ? error.code : void 0;
}
async function revealFile(absolute) {
  const { default: electron } = await Promise.resolve().then(() => __toESM(require("electron")));
  if (typeof electron?.shell?.showItemInFolder !== "function") throw new Error("File manager unavailable.");
  electron.shell.showItemInFolder(absolute);
}

// src/events.ts
function onAsync(element, type, run) {
  element.addEventListener(type, (event) => {
    void run(event).catch((error) => {
      new import_obsidian.Notice(failureMessage(error));
    });
  });
}

// main.ts
var import_promises = require("stream/promises");
var import_child_process2 = require("child_process");
var os = __toESM(require("os"));
var crypto2 = __toESM(require("crypto"));

// src/attachments/CleanupNotice.ts
var import_obsidian4 = require("obsidian");

// src/attachments/CleanupHistory.ts
var bufferApi = __toESM(require("buffer"));
var cryptoApi2 = __toESM(require("crypto"));

// src/attachments/ImageEdits.ts
var cryptoApi = __toESM(require("crypto"));

// node_modules/@lezer/common/dist/index.js
var DefaultBufferLength = 1024;
var nextPropID = 0;
var Range = class {
  constructor(from, to) {
    this.from = from;
    this.to = to;
  }
};
var NodeProp = class {
  /**
  Create a new node prop type.
  */
  constructor(config = {}) {
    this.id = nextPropID++;
    this.perNode = !!config.perNode;
    this.deserialize = config.deserialize || (() => {
      throw new Error("This node type doesn't define a deserialize function");
    });
    this.combine = config.combine || null;
  }
  /**
  This is meant to be used with
  [`NodeSet.extend`](#common.NodeSet.extend) or
  [`LRParser.configure`](#lr.ParserConfig.props) to compute
  prop values for each node type in the set. Takes a [match
  object](#common.NodeType^match) or function that returns undefined
  if the node type doesn't get this prop, and the prop's value if
  it does.
  */
  add(match) {
    if (this.perNode)
      throw new RangeError("Can't add per-node props to node types");
    if (typeof match != "function")
      match = NodeType.match(match);
    return (type) => {
      let result = match(type);
      return result === void 0 ? null : [this, result];
    };
  }
};
NodeProp.closedBy = new NodeProp({ deserialize: (str) => str.split(" ") });
NodeProp.openedBy = new NodeProp({ deserialize: (str) => str.split(" ") });
NodeProp.group = new NodeProp({ deserialize: (str) => str.split(" ") });
NodeProp.isolate = new NodeProp({ deserialize: (value) => {
  if (value && value != "rtl" && value != "ltr" && value != "auto")
    throw new RangeError("Invalid value for isolate: " + value);
  return value || "auto";
} });
NodeProp.contextHash = new NodeProp({ perNode: true });
NodeProp.lookAhead = new NodeProp({ perNode: true });
NodeProp.mounted = new NodeProp({ perNode: true });
var MountedTree = class {
  constructor(tree, overlay, parser2, bracketed = false) {
    this.tree = tree;
    this.overlay = overlay;
    this.parser = parser2;
    this.bracketed = bracketed;
  }
  /**
  @internal
  */
  static get(tree) {
    return tree && tree.props && tree.props[NodeProp.mounted.id];
  }
};
var noProps = /* @__PURE__ */ Object.create(null);
var NodeType = class _NodeType {
  /**
  @internal
  */
  constructor(name2, props, id2, flags = 0) {
    this.name = name2;
    this.props = props;
    this.id = id2;
    this.flags = flags;
  }
  /**
  Define a node type.
  */
  static define(spec) {
    let props = spec.props && spec.props.length ? /* @__PURE__ */ Object.create(null) : noProps;
    let flags = (spec.top ? 1 : 0) | (spec.skipped ? 2 : 0) | (spec.error ? 4 : 0) | (spec.name == null ? 8 : 0);
    let type = new _NodeType(spec.name || "", props, spec.id, flags);
    if (spec.props)
      for (let src of spec.props) {
        if (!Array.isArray(src))
          src = src(type);
        if (src) {
          if (src[0].perNode)
            throw new RangeError("Can't store a per-node prop on a node type");
          props[src[0].id] = src[1];
        }
      }
    return type;
  }
  /**
  Retrieves a node prop for this type. Will return `undefined` if
  the prop isn't present on this node.
  */
  prop(prop) {
    return this.props[prop.id];
  }
  /**
  True when this is the top node of a grammar.
  */
  get isTop() {
    return (this.flags & 1) > 0;
  }
  /**
  True when this node is produced by a skip rule.
  */
  get isSkipped() {
    return (this.flags & 2) > 0;
  }
  /**
  Indicates whether this is an error node.
  */
  get isError() {
    return (this.flags & 4) > 0;
  }
  /**
  When true, this node type doesn't correspond to a user-declared
  named node, for example because it is used to cache repetition.
  */
  get isAnonymous() {
    return (this.flags & 8) > 0;
  }
  /**
  Returns true when this node's name or one of its
  [groups](#common.NodeProp^group) matches the given string.
  */
  is(name2) {
    if (typeof name2 == "string") {
      if (this.name == name2)
        return true;
      let group = this.prop(NodeProp.group);
      return group ? group.indexOf(name2) > -1 : false;
    }
    return this.id == name2;
  }
  /**
  Create a function from node types to arbitrary values by
  specifying an object whose property names are node or
  [group](#common.NodeProp^group) names. Often useful with
  [`NodeProp.add`](#common.NodeProp.add). You can put multiple
  names, separated by spaces, in a single property name to map
  multiple node names to a single value.
  */
  static match(map) {
    let direct = /* @__PURE__ */ Object.create(null);
    for (let prop in map)
      for (let name2 of prop.split(" "))
        direct[name2] = map[prop];
    return (node) => {
      for (let groups = node.prop(NodeProp.group), i = -1; i < (groups ? groups.length : 0); i++) {
        let found = direct[i < 0 ? node.name : groups[i]];
        if (found)
          return found;
      }
    };
  }
};
NodeType.none = new NodeType(
  "",
  /* @__PURE__ */ Object.create(null),
  0,
  8
  /* NodeFlag.Anonymous */
);
var NodeSet = class _NodeSet {
  /**
  Create a set with the given types. The `id` property of each
  type should correspond to its position within the array.
  */
  constructor(types) {
    this.types = types;
    for (let i = 0; i < types.length; i++)
      if (types[i].id != i)
        throw new RangeError("Node type ids should correspond to array positions when creating a node set");
  }
  /**
  Create a copy of this set with some node properties added. The
  arguments to this method can be created with
  [`NodeProp.add`](#common.NodeProp.add).
  */
  extend(...props) {
    let newTypes = [];
    for (let type of this.types) {
      let newProps = null;
      for (let source2 of props) {
        let add = source2(type);
        if (add) {
          if (!newProps)
            newProps = Object.assign({}, type.props);
          let value = add[1], prop = add[0];
          if (prop.combine && prop.id in newProps)
            value = prop.combine(newProps[prop.id], value);
          newProps[prop.id] = value;
        }
      }
      newTypes.push(newProps ? new NodeType(type.name, newProps, type.id, type.flags) : type);
    }
    return new _NodeSet(newTypes);
  }
};
var CachedNode = /* @__PURE__ */ new WeakMap();
var CachedInnerNode = /* @__PURE__ */ new WeakMap();
var IterMode;
(function(IterMode2) {
  IterMode2[IterMode2["ExcludeBuffers"] = 1] = "ExcludeBuffers";
  IterMode2[IterMode2["IncludeAnonymous"] = 2] = "IncludeAnonymous";
  IterMode2[IterMode2["IgnoreMounts"] = 4] = "IgnoreMounts";
  IterMode2[IterMode2["IgnoreOverlays"] = 8] = "IgnoreOverlays";
  IterMode2[IterMode2["EnterBracketed"] = 16] = "EnterBracketed";
})(IterMode || (IterMode = {}));
var Tree = class _Tree {
  /**
  Construct a new tree. See also [`Tree.build`](#common.Tree^build).
  */
  constructor(type, children, positions, length, props) {
    this.type = type;
    this.children = children;
    this.positions = positions;
    this.length = length;
    this.props = null;
    if (props && props.length) {
      this.props = /* @__PURE__ */ Object.create(null);
      for (let [prop, value] of props)
        this.props[typeof prop == "number" ? prop : prop.id] = value;
    }
  }
  /**
  @internal
  */
  toString() {
    let mounted = MountedTree.get(this);
    if (mounted && !mounted.overlay)
      return mounted.tree.toString();
    let children = "";
    for (let ch of this.children) {
      let str = ch.toString();
      if (str) {
        if (children)
          children += ",";
        children += str;
      }
    }
    return !this.type.name ? children : (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (children.length ? "(" + children + ")" : "");
  }
  /**
  Get a [tree cursor](#common.TreeCursor) positioned at the top of
  the tree. Mode can be used to [control](#common.IterMode) which
  nodes the cursor visits.
  */
  cursor(mode = 0) {
    return new TreeCursor(this.topNode, mode);
  }
  /**
  Get a [tree cursor](#common.TreeCursor) pointing into this tree
  at the given position and side (see
  [`moveTo`](#common.TreeCursor.moveTo).
  */
  cursorAt(pos, side = 0, mode = 0) {
    let scope = CachedNode.get(this) || this.topNode;
    let cursor = new TreeCursor(scope);
    cursor.moveTo(pos, side);
    CachedNode.set(this, cursor._tree);
    return cursor;
  }
  /**
  Get a [syntax node](#common.SyntaxNode) object for the top of the
  tree.
  */
  get topNode() {
    return new TreeNode(this, 0, 0, null);
  }
  /**
  Get the [syntax node](#common.SyntaxNode) at the given position.
  If `side` is -1, this will move into nodes that end at the
  position. If 1, it'll move into nodes that start at the
  position. With 0, it'll only enter nodes that cover the position
  from both sides.

  Note that this will not enter
  [overlays](#common.MountedTree.overlay), and you often want
  [`resolveInner`](#common.Tree.resolveInner) instead.
  */
  resolve(pos, side = 0) {
    let node = resolveNode(CachedNode.get(this) || this.topNode, pos, side, false);
    CachedNode.set(this, node);
    return node;
  }
  /**
  Like [`resolve`](#common.Tree.resolve), but will enter
  [overlaid](#common.MountedTree.overlay) nodes, producing a syntax node
  pointing into the innermost overlaid tree at the given position
  (with parent links going through all parent structure, including
  the host trees).
  */
  resolveInner(pos, side = 0) {
    let node = resolveNode(CachedInnerNode.get(this) || this.topNode, pos, side, true);
    CachedInnerNode.set(this, node);
    return node;
  }
  /**
  In some situations, it can be useful to iterate through all
  nodes around a position, including those in overlays that don't
  directly cover the position. This method gives you an iterator
  that will produce all nodes, from small to big, around the given
  position.
  */
  resolveStack(pos, side = 0) {
    return stackIterator(this, pos, side);
  }
  /**
  Iterate over the tree and its children, calling `enter` for any
  node that touches the `from`/`to` region (if given) before
  running over such a node's children, and `leave` (if given) when
  leaving the node. When `enter` returns `false`, that node will
  not have its children iterated over (or `leave` called).
  */
  iterate(spec) {
    let { enter, leave, from = 0, to = this.length } = spec;
    let mode = spec.mode || 0, anon = (mode & IterMode.IncludeAnonymous) > 0;
    for (let c = this.cursor(mode | IterMode.IncludeAnonymous); ; ) {
      let entered = false;
      if (c.from <= to && c.to >= from && (!anon && c.type.isAnonymous || enter(c) !== false)) {
        if (c.firstChild())
          continue;
        entered = true;
      }
      for (; ; ) {
        if (entered && leave && (anon || !c.type.isAnonymous))
          leave(c);
        if (c.nextSibling())
          break;
        if (!c.parent())
          return;
        entered = true;
      }
    }
  }
  /**
  Get the value of the given [node prop](#common.NodeProp) for this
  node. Works with both per-node and per-type props.
  */
  prop(prop) {
    return !prop.perNode ? this.type.prop(prop) : this.props ? this.props[prop.id] : void 0;
  }
  /**
  Returns the node's [per-node props](#common.NodeProp.perNode) in a
  format that can be passed to the [`Tree`](#common.Tree)
  constructor.
  */
  get propValues() {
    let result = [];
    if (this.props)
      for (let id2 in this.props)
        result.push([+id2, this.props[id2]]);
    return result;
  }
  /**
  Balance the direct children of this tree, producing a copy of
  which may have children grouped into subtrees with type
  [`NodeType.none`](#common.NodeType^none).
  */
  balance(config = {}) {
    return this.children.length <= 8 ? this : balanceRange(NodeType.none, this.children, this.positions, 0, this.children.length, 0, this.length, (children, positions, length) => new _Tree(this.type, children, positions, length, this.propValues), config.makeTree || ((children, positions, length) => new _Tree(NodeType.none, children, positions, length)));
  }
  /**
  Build a tree from a postfix-ordered buffer of node information,
  or a cursor over such a buffer.
  */
  static build(data) {
    return buildTree(data);
  }
};
Tree.empty = new Tree(NodeType.none, [], [], 0);
var FlatBufferCursor = class _FlatBufferCursor {
  constructor(buffer, index) {
    this.buffer = buffer;
    this.index = index;
  }
  get id() {
    return this.buffer[this.index - 4];
  }
  get start() {
    return this.buffer[this.index - 3];
  }
  get end() {
    return this.buffer[this.index - 2];
  }
  get size() {
    return this.buffer[this.index - 1];
  }
  get pos() {
    return this.index;
  }
  next() {
    this.index -= 4;
  }
  fork() {
    return new _FlatBufferCursor(this.buffer, this.index);
  }
};
var TreeBuffer = class _TreeBuffer {
  /**
  Create a tree buffer.
  */
  constructor(buffer, length, set) {
    this.buffer = buffer;
    this.length = length;
    this.set = set;
  }
  /**
  @internal
  */
  get type() {
    return NodeType.none;
  }
  /**
  @internal
  */
  toString() {
    let result = [];
    for (let index = 0; index < this.buffer.length; ) {
      result.push(this.childString(index));
      index = this.buffer[index + 3];
    }
    return result.join(",");
  }
  /**
  @internal
  */
  childString(index) {
    let id2 = this.buffer[index], endIndex = this.buffer[index + 3];
    let type = this.set.types[id2], result = type.name;
    if (/\W/.test(result) && !type.isError)
      result = JSON.stringify(result);
    index += 4;
    if (endIndex == index)
      return result;
    let children = [];
    while (index < endIndex) {
      children.push(this.childString(index));
      index = this.buffer[index + 3];
    }
    return result + "(" + children.join(",") + ")";
  }
  /**
  @internal
  */
  findChild(startIndex, endIndex, dir, pos, side) {
    let { buffer } = this, pick = -1;
    for (let i = startIndex; i != endIndex; i = buffer[i + 3]) {
      if (checkSide(side, pos, buffer[i + 1], buffer[i + 2])) {
        pick = i;
        if (dir > 0)
          break;
      }
    }
    return pick;
  }
  /**
  @internal
  */
  slice(startI, endI, from) {
    let b = this.buffer;
    let copy = new Uint16Array(endI - startI), len = 0;
    for (let i = startI, j = 0; i < endI; ) {
      copy[j++] = b[i++];
      copy[j++] = b[i++] - from;
      let to = copy[j++] = b[i++] - from;
      copy[j++] = b[i++] - startI;
      len = Math.max(len, to);
    }
    return new _TreeBuffer(copy, len, this.set);
  }
};
function checkSide(side, pos, from, to) {
  switch (side) {
    case -2:
      return from < pos;
    case -1:
      return to >= pos && from < pos;
    case 0:
      return from < pos && to > pos;
    case 1:
      return from <= pos && to > pos;
    case 2:
      return to > pos;
    case 4:
      return true;
  }
}
function resolveNode(node, pos, side, overlays) {
  var _a2;
  while (node.from == node.to || (side < 1 ? node.from >= pos : node.from > pos) || (side > -1 ? node.to <= pos : node.to < pos)) {
    let parent = !overlays && node instanceof TreeNode && node.index < 0 ? null : node.parent;
    if (!parent)
      return node;
    node = parent;
  }
  let mode = overlays ? 0 : IterMode.IgnoreOverlays;
  if (overlays)
    for (let scan = node, parent = scan.parent; parent; scan = parent, parent = scan.parent) {
      if (scan instanceof TreeNode && scan.index < 0 && ((_a2 = parent.enter(pos, side, mode)) === null || _a2 === void 0 ? void 0 : _a2.from) != scan.from)
        node = parent;
    }
  for (; ; ) {
    let inner = node.enter(pos, side, mode);
    if (!inner)
      return node;
    node = inner;
  }
}
var BaseNode = class {
  cursor(mode = 0) {
    return new TreeCursor(this, mode);
  }
  getChild(type, before = null, after = null) {
    let r = getChildren(this, type, before, after);
    return r.length ? r[0] : null;
  }
  getChildren(type, before = null, after = null) {
    return getChildren(this, type, before, after);
  }
  resolve(pos, side = 0) {
    return resolveNode(this, pos, side, false);
  }
  resolveInner(pos, side = 0) {
    return resolveNode(this, pos, side, true);
  }
  matchContext(context) {
    return matchNodeContext(this.parent, context);
  }
  enterUnfinishedNodesBefore(pos) {
    let scan = this.childBefore(pos), node = this;
    while (scan) {
      let last = scan.lastChild;
      if (!last || last.to != scan.to)
        break;
      if (last.type.isError && last.from == last.to) {
        node = scan;
        scan = last.prevSibling;
      } else {
        scan = last;
      }
    }
    return node;
  }
  get node() {
    return this;
  }
  get next() {
    return this.parent;
  }
};
var TreeNode = class _TreeNode extends BaseNode {
  constructor(_tree, from, index, _parent) {
    super();
    this._tree = _tree;
    this.from = from;
    this.index = index;
    this._parent = _parent;
  }
  get type() {
    return this._tree.type;
  }
  get name() {
    return this._tree.type.name;
  }
  get to() {
    return this.from + this._tree.length;
  }
  nextChild(i, dir, pos, side, mode = 0) {
    for (let parent = this; ; ) {
      for (let { children, positions } = parent._tree, e = dir > 0 ? children.length : -1; i != e; i += dir) {
        let next = children[i], start = positions[i] + parent.from, mounted;
        if (!(mode & IterMode.EnterBracketed && next instanceof Tree && (mounted = MountedTree.get(next)) && !mounted.overlay && mounted.bracketed && pos >= start && pos <= start + next.length) && !checkSide(side, pos, start, start + next.length))
          continue;
        if (next instanceof TreeBuffer) {
          if (mode & IterMode.ExcludeBuffers)
            continue;
          let index = next.findChild(0, next.buffer.length, dir, pos - start, side);
          if (index > -1)
            return new BufferNode(new BufferContext(parent, next, i, start), null, index);
        } else if (mode & IterMode.IncludeAnonymous || (!next.type.isAnonymous || hasChild(next))) {
          let mounted2;
          if (!(mode & IterMode.IgnoreMounts) && (mounted2 = MountedTree.get(next)) && !mounted2.overlay)
            return new _TreeNode(mounted2.tree, start, i, parent);
          let inner = new _TreeNode(next, start, i, parent);
          return mode & IterMode.IncludeAnonymous || !inner.type.isAnonymous ? inner : inner.nextChild(dir < 0 ? next.children.length - 1 : 0, dir, pos, side, mode);
        }
      }
      if (mode & IterMode.IncludeAnonymous || !parent.type.isAnonymous)
        return null;
      if (parent.index >= 0)
        i = parent.index + dir;
      else
        i = dir < 0 ? -1 : parent._parent._tree.children.length;
      parent = parent._parent;
      if (!parent)
        return null;
    }
  }
  get firstChild() {
    return this.nextChild(
      0,
      1,
      0,
      4
      /* Side.DontCare */
    );
  }
  get lastChild() {
    return this.nextChild(
      this._tree.children.length - 1,
      -1,
      0,
      4
      /* Side.DontCare */
    );
  }
  childAfter(pos) {
    return this.nextChild(
      0,
      1,
      pos,
      2
      /* Side.After */
    );
  }
  childBefore(pos) {
    return this.nextChild(
      this._tree.children.length - 1,
      -1,
      pos,
      -2
      /* Side.Before */
    );
  }
  prop(prop) {
    return this._tree.prop(prop);
  }
  enter(pos, side, mode = 0) {
    let mounted;
    if (!(mode & IterMode.IgnoreOverlays) && (mounted = MountedTree.get(this._tree)) && mounted.overlay) {
      let rPos = pos - this.from, enterBracketed = mode & IterMode.EnterBracketed && mounted.bracketed;
      for (let { from, to } of mounted.overlay) {
        if ((side > 0 || enterBracketed ? from <= rPos : from < rPos) && (side < 0 || enterBracketed ? to >= rPos : to > rPos))
          return new _TreeNode(mounted.tree, mounted.overlay[0].from + this.from, -1, this);
      }
    }
    return this.nextChild(0, 1, pos, side, mode);
  }
  nextSignificantParent() {
    let val = this;
    while (val.type.isAnonymous && val._parent)
      val = val._parent;
    return val;
  }
  get parent() {
    return this._parent ? this._parent.nextSignificantParent() : null;
  }
  get nextSibling() {
    return this._parent && this.index >= 0 ? this._parent.nextChild(
      this.index + 1,
      1,
      0,
      4
      /* Side.DontCare */
    ) : null;
  }
  get prevSibling() {
    return this._parent && this.index >= 0 ? this._parent.nextChild(
      this.index - 1,
      -1,
      0,
      4
      /* Side.DontCare */
    ) : null;
  }
  get tree() {
    return this._tree;
  }
  toTree() {
    return this._tree;
  }
  /**
  @internal
  */
  toString() {
    return this._tree.toString();
  }
};
function getChildren(node, type, before, after) {
  let cur = node.cursor(), result = [];
  if (!cur.firstChild())
    return result;
  if (before != null)
    for (let found = false; !found; ) {
      found = cur.type.is(before);
      if (!cur.nextSibling())
        return result;
    }
  for (; ; ) {
    if (after != null && cur.type.is(after))
      return result;
    if (cur.type.is(type))
      result.push(cur.node);
    if (!cur.nextSibling())
      return after == null ? result : [];
  }
}
function matchNodeContext(node, context, i = context.length - 1) {
  for (let p = node; i >= 0; p = p.parent) {
    if (!p)
      return false;
    if (!p.type.isAnonymous) {
      if (context[i] && context[i] != p.name)
        return false;
      i--;
    }
  }
  return true;
}
var BufferContext = class {
  constructor(parent, buffer, index, start) {
    this.parent = parent;
    this.buffer = buffer;
    this.index = index;
    this.start = start;
  }
};
var BufferNode = class _BufferNode extends BaseNode {
  get name() {
    return this.type.name;
  }
  get from() {
    return this.context.start + this.context.buffer.buffer[this.index + 1];
  }
  get to() {
    return this.context.start + this.context.buffer.buffer[this.index + 2];
  }
  constructor(context, _parent, index) {
    super();
    this.context = context;
    this._parent = _parent;
    this.index = index;
    this.type = context.buffer.set.types[context.buffer.buffer[index]];
  }
  child(dir, pos, side) {
    let { buffer } = this.context;
    let index = buffer.findChild(this.index + 4, buffer.buffer[this.index + 3], dir, pos - this.context.start, side);
    return index < 0 ? null : new _BufferNode(this.context, this, index);
  }
  get firstChild() {
    return this.child(
      1,
      0,
      4
      /* Side.DontCare */
    );
  }
  get lastChild() {
    return this.child(
      -1,
      0,
      4
      /* Side.DontCare */
    );
  }
  childAfter(pos) {
    return this.child(
      1,
      pos,
      2
      /* Side.After */
    );
  }
  childBefore(pos) {
    return this.child(
      -1,
      pos,
      -2
      /* Side.Before */
    );
  }
  prop(prop) {
    return this.type.prop(prop);
  }
  enter(pos, side, mode = 0) {
    if (mode & IterMode.ExcludeBuffers)
      return null;
    let { buffer } = this.context;
    let index = buffer.findChild(this.index + 4, buffer.buffer[this.index + 3], side > 0 ? 1 : -1, pos - this.context.start, side);
    return index < 0 ? null : new _BufferNode(this.context, this, index);
  }
  get parent() {
    return this._parent || this.context.parent.nextSignificantParent();
  }
  externalSibling(dir) {
    return this._parent ? null : this.context.parent.nextChild(
      this.context.index + dir,
      dir,
      0,
      4
      /* Side.DontCare */
    );
  }
  get nextSibling() {
    let { buffer } = this.context;
    let after = buffer.buffer[this.index + 3];
    if (after < (this._parent ? buffer.buffer[this._parent.index + 3] : buffer.buffer.length))
      return new _BufferNode(this.context, this._parent, after);
    return this.externalSibling(1);
  }
  get prevSibling() {
    let { buffer } = this.context;
    let parentStart = this._parent ? this._parent.index + 4 : 0;
    if (this.index == parentStart)
      return this.externalSibling(-1);
    return new _BufferNode(this.context, this._parent, buffer.findChild(
      parentStart,
      this.index,
      -1,
      0,
      4
      /* Side.DontCare */
    ));
  }
  get tree() {
    return null;
  }
  toTree() {
    let children = [], positions = [];
    let { buffer } = this.context;
    let startI = this.index + 4, endI = buffer.buffer[this.index + 3];
    if (endI > startI) {
      let from = buffer.buffer[this.index + 1];
      children.push(buffer.slice(startI, endI, from));
      positions.push(0);
    }
    return new Tree(this.type, children, positions, this.to - this.from);
  }
  /**
  @internal
  */
  toString() {
    return this.context.buffer.childString(this.index);
  }
};
function iterStack(heads) {
  if (!heads.length)
    return null;
  let pick = 0, picked = heads[0];
  for (let i = 1; i < heads.length; i++) {
    let node = heads[i];
    if (node.from > picked.from || node.to < picked.to) {
      picked = node;
      pick = i;
    }
  }
  let next = picked instanceof TreeNode && picked.index < 0 ? null : picked.parent;
  let newHeads = heads.slice();
  if (next)
    newHeads[pick] = next;
  else
    newHeads.splice(pick, 1);
  return new StackIterator(newHeads, picked);
}
var StackIterator = class {
  constructor(heads, node) {
    this.heads = heads;
    this.node = node;
  }
  get next() {
    return iterStack(this.heads);
  }
};
function stackIterator(tree, pos, side) {
  let inner = tree.resolveInner(pos, side), layers = null;
  for (let scan = inner instanceof TreeNode ? inner : inner.context.parent; scan; scan = scan.parent) {
    if (scan.index < 0) {
      let parent = scan.parent;
      (layers || (layers = [inner])).push(parent.resolve(pos, side));
      scan = parent;
    } else {
      let mount = MountedTree.get(scan.tree);
      if (mount && mount.overlay && mount.overlay[0].from <= pos && mount.overlay[mount.overlay.length - 1].to >= pos) {
        let root = new TreeNode(mount.tree, mount.overlay[0].from + scan.from, -1, scan);
        (layers || (layers = [inner])).push(resolveNode(root, pos, side, false));
      }
    }
  }
  return layers ? iterStack(layers) : inner;
}
var TreeCursor = class {
  /**
  Shorthand for `.type.name`.
  */
  get name() {
    return this.type.name;
  }
  /**
  @internal
  */
  constructor(node, mode = 0) {
    this.buffer = null;
    this.stack = [];
    this.index = 0;
    this.bufferNode = null;
    this.mode = mode & ~IterMode.EnterBracketed;
    if (node instanceof TreeNode) {
      this.yieldNode(node);
    } else {
      this._tree = node.context.parent;
      this.buffer = node.context;
      for (let n = node._parent; n; n = n._parent)
        this.stack.unshift(n.index);
      this.bufferNode = node;
      this.yieldBuf(node.index);
    }
  }
  yieldNode(node) {
    if (!node)
      return false;
    this._tree = node;
    this.type = node.type;
    this.from = node.from;
    this.to = node.to;
    return true;
  }
  yieldBuf(index, type) {
    this.index = index;
    let { start, buffer } = this.buffer;
    this.type = type || buffer.set.types[buffer.buffer[index]];
    this.from = start + buffer.buffer[index + 1];
    this.to = start + buffer.buffer[index + 2];
    return true;
  }
  /**
  @internal
  */
  yield(node) {
    if (!node)
      return false;
    if (node instanceof TreeNode) {
      this.buffer = null;
      return this.yieldNode(node);
    }
    this.buffer = node.context;
    return this.yieldBuf(node.index, node.type);
  }
  /**
  @internal
  */
  toString() {
    return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString();
  }
  /**
  @internal
  */
  enterChild(dir, pos, side) {
    if (!this.buffer)
      return this.yield(this._tree.nextChild(dir < 0 ? this._tree._tree.children.length - 1 : 0, dir, pos, side, this.mode));
    let { buffer } = this.buffer;
    let index = buffer.findChild(this.index + 4, buffer.buffer[this.index + 3], dir, pos - this.buffer.start, side);
    if (index < 0)
      return false;
    this.stack.push(this.index);
    return this.yieldBuf(index);
  }
  /**
  Move the cursor to this node's first child. When this returns
  false, the node has no child, and the cursor has not been moved.
  */
  firstChild() {
    return this.enterChild(
      1,
      0,
      4
      /* Side.DontCare */
    );
  }
  /**
  Move the cursor to this node's last child.
  */
  lastChild() {
    return this.enterChild(
      -1,
      0,
      4
      /* Side.DontCare */
    );
  }
  /**
  Move the cursor to the first child that ends after `pos`.
  */
  childAfter(pos) {
    return this.enterChild(
      1,
      pos,
      2
      /* Side.After */
    );
  }
  /**
  Move to the last child that starts before `pos`.
  */
  childBefore(pos) {
    return this.enterChild(
      -1,
      pos,
      -2
      /* Side.Before */
    );
  }
  /**
  Move the cursor to the child around `pos`. If side is -1 the
  child may end at that position, when 1 it may start there. This
  will also enter [overlaid](#common.MountedTree.overlay)
  [mounted](#common.NodeProp^mounted) trees unless `overlays` is
  set to false.
  */
  enter(pos, side, mode = this.mode) {
    if (!this.buffer)
      return this.yield(this._tree.enter(pos, side, mode));
    return mode & IterMode.ExcludeBuffers ? false : this.enterChild(1, pos, side);
  }
  /**
  Move to the node's parent node, if this isn't the top node.
  */
  parent() {
    if (!this.buffer)
      return this.yieldNode(this.mode & IterMode.IncludeAnonymous ? this._tree._parent : this._tree.parent);
    if (this.stack.length)
      return this.yieldBuf(this.stack.pop());
    let parent = this.mode & IterMode.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
    this.buffer = null;
    return this.yieldNode(parent);
  }
  /**
  @internal
  */
  sibling(dir) {
    if (!this.buffer)
      return !this._tree._parent ? false : this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + dir, dir, 0, 4, this.mode));
    let { buffer } = this.buffer, d = this.stack.length - 1;
    if (dir < 0) {
      let parentStart = d < 0 ? 0 : this.stack[d] + 4;
      if (this.index != parentStart)
        return this.yieldBuf(buffer.findChild(
          parentStart,
          this.index,
          -1,
          0,
          4
          /* Side.DontCare */
        ));
    } else {
      let after = buffer.buffer[this.index + 3];
      if (after < (d < 0 ? buffer.buffer.length : buffer.buffer[this.stack[d] + 3]))
        return this.yieldBuf(after);
    }
    return d < 0 ? this.yield(this.buffer.parent.nextChild(this.buffer.index + dir, dir, 0, 4, this.mode)) : false;
  }
  /**
  Move to this node's next sibling, if any.
  */
  nextSibling() {
    return this.sibling(1);
  }
  /**
  Move to this node's previous sibling, if any.
  */
  prevSibling() {
    return this.sibling(-1);
  }
  atLastNode(dir) {
    let index, parent, { buffer } = this;
    if (buffer) {
      if (dir > 0) {
        if (this.index < buffer.buffer.buffer.length)
          return false;
      } else {
        for (let i = 0; i < this.index; i++)
          if (buffer.buffer.buffer[i + 3] < this.index)
            return false;
      }
      ({ index, parent } = buffer);
    } else {
      ({ index, _parent: parent } = this._tree);
    }
    for (; parent; { index, _parent: parent } = parent) {
      if (index > -1)
        for (let i = index + dir, e = dir < 0 ? -1 : parent._tree.children.length; i != e; i += dir) {
          let child = parent._tree.children[i];
          if (this.mode & IterMode.IncludeAnonymous || child instanceof TreeBuffer || !child.type.isAnonymous || hasChild(child))
            return false;
        }
    }
    return true;
  }
  move(dir, enter) {
    if (enter && this.enterChild(
      dir,
      0,
      4
      /* Side.DontCare */
    ))
      return true;
    for (; ; ) {
      if (this.sibling(dir))
        return true;
      if (this.atLastNode(dir) || !this.parent())
        return false;
    }
  }
  /**
  Move to the next node in a
  [pre-order](https://en.wikipedia.org/wiki/Tree_traversal#Pre-order,_NLR)
  traversal, going from a node to its first child or, if the
  current node is empty or `enter` is false, its next sibling or
  the next sibling of the first parent node that has one.
  */
  next(enter = true) {
    return this.move(1, enter);
  }
  /**
  Move to the next node in a last-to-first pre-order traversal. A
  node is followed by its last child or, if it has none, its
  previous sibling or the previous sibling of the first parent
  node that has one.
  */
  prev(enter = true) {
    return this.move(-1, enter);
  }
  /**
  Move the cursor to the innermost node that covers `pos`. If
  `side` is -1, it will enter nodes that end at `pos`. If it is 1,
  it will enter nodes that start at `pos`.
  */
  moveTo(pos, side = 0) {
    while (this.from == this.to || (side < 1 ? this.from >= pos : this.from > pos) || (side > -1 ? this.to <= pos : this.to < pos))
      if (!this.parent())
        break;
    while (this.enterChild(1, pos, side)) {
    }
    return this;
  }
  /**
  Get a [syntax node](#common.SyntaxNode) at the cursor's current
  position.
  */
  get node() {
    if (!this.buffer)
      return this._tree;
    let cache = this.bufferNode, result = null, depth = 0;
    if (cache && cache.context == this.buffer) {
      scan: for (let index = this.index, d = this.stack.length; d >= 0; ) {
        for (let c = cache; c; c = c._parent)
          if (c.index == index) {
            if (index == this.index)
              return c;
            result = c;
            depth = d + 1;
            break scan;
          }
        index = this.stack[--d];
      }
    }
    for (let i = depth; i < this.stack.length; i++)
      result = new BufferNode(this.buffer, result, this.stack[i]);
    return this.bufferNode = new BufferNode(this.buffer, result, this.index);
  }
  /**
  Get the [tree](#common.Tree) that represents the current node, if
  any. Will return null when the node is in a [tree
  buffer](#common.TreeBuffer).
  */
  get tree() {
    return this.buffer ? null : this._tree._tree;
  }
  /**
  Iterate over the current node and all its descendants, calling
  `enter` when entering a node and `leave`, if given, when leaving
  one. When `enter` returns `false`, any children of that node are
  skipped, and `leave` isn't called for it.
  */
  iterate(enter, leave) {
    for (let depth = 0; ; ) {
      let mustLeave = false;
      if (this.type.isAnonymous || enter(this) !== false) {
        if (this.firstChild()) {
          depth++;
          continue;
        }
        if (!this.type.isAnonymous)
          mustLeave = true;
      }
      for (; ; ) {
        if (mustLeave && leave)
          leave(this);
        mustLeave = this.type.isAnonymous;
        if (!depth)
          return;
        if (this.nextSibling())
          break;
        this.parent();
        depth--;
        mustLeave = true;
      }
    }
  }
  /**
  Test whether the current node matches a given context—a sequence
  of direct parent node names. Empty strings in the context array
  are treated as wildcards.
  */
  matchContext(context) {
    if (!this.buffer)
      return matchNodeContext(this.node.parent, context);
    let { buffer } = this.buffer, { types } = buffer.set;
    for (let i = context.length - 1, d = this.stack.length - 1; i >= 0; d--) {
      if (d < 0)
        return matchNodeContext(this._tree, context, i);
      let type = types[buffer.buffer[this.stack[d]]];
      if (!type.isAnonymous) {
        if (context[i] && context[i] != type.name)
          return false;
        i--;
      }
    }
    return true;
  }
};
function hasChild(tree) {
  return tree.children.some((ch) => ch instanceof TreeBuffer || !ch.type.isAnonymous || hasChild(ch));
}
function buildTree(data) {
  var _a2;
  let { buffer, nodeSet, maxBufferLength = DefaultBufferLength, reused = [], minRepeatType = nodeSet.types.length } = data;
  let cursor = Array.isArray(buffer) ? new FlatBufferCursor(buffer, buffer.length) : buffer;
  let types = nodeSet.types;
  let contextHash = 0, lookAhead = 0;
  function takeNode(parentStart, minPos, children2, positions2, inRepeat, depth) {
    let { id: id2, start, end, size: size2 } = cursor;
    if (size2 < 0) {
      cursor.next();
      if (size2 == -1) {
        let node2 = reused[id2];
        children2.push(node2);
        positions2.push(start - parentStart);
        return;
      } else if (size2 == -3) {
        contextHash = id2;
        return;
      } else if (size2 == -4) {
        lookAhead = id2;
        return;
      } else {
        throw new RangeError(`Unrecognized record size: ${size2}`);
      }
    }
    let type = types[id2], node, buffer2;
    let startPos = start - parentStart;
    if (end - start <= maxBufferLength && (buffer2 = findBufferSize(cursor.pos - minPos, inRepeat))) {
      let data2 = new Uint16Array(buffer2.size - buffer2.skip);
      let endPos = cursor.pos - buffer2.size, index = data2.length;
      while (cursor.pos > endPos)
        index = copyToBuffer(buffer2.start, data2, index);
      node = new TreeBuffer(data2, end - buffer2.start, nodeSet);
      startPos = buffer2.start - parentStart;
    } else {
      let lookAheadAtStart = lookAhead, contextAtStart = contextHash;
      let endPos = cursor.pos - size2;
      cursor.next();
      let localChildren = [], localPositions = [];
      let localInRepeat = id2 >= minRepeatType ? id2 : -1;
      let lastGroup = 0, lastEnd = end, groupLookAhead = lookAheadAtStart;
      while (cursor.pos > endPos) {
        if (localInRepeat >= 0 && cursor.id == localInRepeat && cursor.size >= 0) {
          if (cursor.end <= lastEnd - maxBufferLength) {
            makeRepeatLeaf(localChildren, localPositions, start, lastGroup, cursor.end, lastEnd, localInRepeat, groupLookAhead, contextHash);
            lastGroup = localChildren.length;
            lastEnd = cursor.end;
            groupLookAhead = lookAhead;
          }
          cursor.next();
        } else if (depth > 2500) {
          takeFlatNode(start, endPos, localChildren, localPositions);
        } else {
          if (localInRepeat >= 0 && cursor.size == -1 && reused[cursor.id].type == nodeSet.types[localInRepeat]) {
            if (lastGroup < localChildren.length)
              makeRepeatLeaf(localChildren, localPositions, start, lastGroup, cursor.end, lastEnd, localInRepeat, groupLookAhead, contextHash);
            lastGroup = localChildren.length + 1;
            lastEnd = cursor.start;
            groupLookAhead = lookAhead;
          }
          takeNode(start, endPos, localChildren, localPositions, localInRepeat, depth + 1);
        }
      }
      if (localInRepeat >= 0 && lastGroup > 0 && lastGroup < localChildren.length)
        makeRepeatLeaf(localChildren, localPositions, start, lastGroup, start, lastEnd, localInRepeat, groupLookAhead, contextHash);
      localChildren.reverse();
      localPositions.reverse();
      if (localInRepeat > -1 && lastGroup > 0) {
        let make = makeBalanced(type);
        node = balanceRange(type, localChildren, localPositions, 0, localChildren.length, 0, end - start, make, make);
      } else {
        node = makeTree(type, localChildren, localPositions, end - start, lookAheadAtStart - end, contextAtStart);
      }
    }
    children2.push(node);
    positions2.push(startPos);
  }
  function takeFlatNode(parentStart, minPos, children2, positions2) {
    let nodes = [];
    let nodeCount = 0, stopAt = -1;
    while (cursor.pos > minPos) {
      let { id: id2, start, end, size: size2 } = cursor;
      if (size2 > 4) {
        cursor.next();
      } else if (stopAt > -1 && start < stopAt) {
        break;
      } else {
        if (stopAt < 0)
          stopAt = end - maxBufferLength;
        nodes.push(id2, start, end);
        nodeCount++;
        cursor.next();
      }
    }
    if (nodeCount) {
      let buffer2 = new Uint16Array(nodeCount * 4);
      let start = nodes[nodes.length - 2];
      for (let i = nodes.length - 3, j = 0; i >= 0; i -= 3) {
        buffer2[j++] = nodes[i];
        buffer2[j++] = nodes[i + 1] - start;
        buffer2[j++] = nodes[i + 2] - start;
        buffer2[j++] = j;
      }
      children2.push(new TreeBuffer(buffer2, nodes[2] - start, nodeSet));
      positions2.push(start - parentStart);
    }
  }
  function makeBalanced(type) {
    return (children2, positions2, length2) => {
      var _a3;
      let lookAhead2 = 0, lastI = children2.length - 1, last, lookAheadProp;
      if (lastI >= 0 && (last = children2[lastI]) instanceof Tree) {
        if (!lastI && last.type == type && last.length == length2)
          return last;
        if (lookAheadProp = last.prop(NodeProp.lookAhead))
          lookAhead2 = positions2[lastI] + last.length + lookAheadProp - length2;
      }
      let contextHash2 = 0;
      for (let i = 0; i < children2.length; i++)
        if (children2[i] instanceof Tree) {
          contextHash2 = (_a3 = children2[i].prop(NodeProp.contextHash)) !== null && _a3 !== void 0 ? _a3 : 0;
          break;
        }
      return makeTree(type, children2, positions2, length2, lookAhead2, contextHash2);
    };
  }
  function makeRepeatLeaf(children2, positions2, base2, i, from, to, type, lookAhead2, contextHash2) {
    let localChildren = [], localPositions = [];
    while (children2.length > i) {
      localChildren.push(children2.pop());
      localPositions.push(positions2.pop() + base2 - from);
    }
    children2.push(makeTree(nodeSet.types[type], localChildren, localPositions, to - from, lookAhead2 - to, contextHash2));
    positions2.push(from - base2);
  }
  function makeTree(type, children2, positions2, length2, lookAhead2, contextHash2, props) {
    if (contextHash2) {
      let pair = [NodeProp.contextHash, contextHash2];
      props = props ? [pair].concat(props) : [pair];
    }
    if (lookAhead2 > 25) {
      let pair = [NodeProp.lookAhead, lookAhead2];
      props = props ? [pair].concat(props) : [pair];
    }
    return new Tree(type, children2, positions2, length2, props);
  }
  function findBufferSize(maxSize, inRepeat) {
    let fork = cursor.fork();
    let size2 = 0, start = 0, skip = 0, minStart = fork.end - maxBufferLength;
    let result = { size: 0, start: 0, skip: 0 };
    scan: for (let minPos = fork.pos - maxSize; fork.pos > minPos; ) {
      let nodeSize2 = fork.size;
      if (fork.id == inRepeat && nodeSize2 >= 0) {
        result.size = size2;
        result.start = start;
        result.skip = skip;
        skip += 4;
        size2 += 4;
        fork.next();
        continue;
      }
      let startPos = fork.pos - nodeSize2;
      if (nodeSize2 < 0 || startPos < minPos || fork.start < minStart)
        break;
      let localSkipped = fork.id >= minRepeatType ? 4 : 0;
      let nodeStart = fork.start;
      fork.next();
      while (fork.pos > startPos) {
        if (fork.size < 0) {
          if (fork.size == -3 || fork.size == -4)
            localSkipped += 4;
          else
            break scan;
        } else if (fork.id >= minRepeatType) {
          localSkipped += 4;
        }
        fork.next();
      }
      start = nodeStart;
      size2 += nodeSize2;
      skip += localSkipped;
    }
    if (inRepeat < 0 || size2 == maxSize) {
      result.size = size2;
      result.start = start;
      result.skip = skip;
    }
    return result.size > 4 ? result : void 0;
  }
  function copyToBuffer(bufferStart, buffer2, index) {
    let { id: id2, start, end, size: size2 } = cursor;
    cursor.next();
    if (size2 >= 0 && id2 < minRepeatType) {
      let startIndex = index;
      if (size2 > 4) {
        let endPos = cursor.pos - (size2 - 4);
        while (cursor.pos > endPos)
          index = copyToBuffer(bufferStart, buffer2, index);
      }
      buffer2[--index] = startIndex;
      buffer2[--index] = end - bufferStart;
      buffer2[--index] = start - bufferStart;
      buffer2[--index] = id2;
    } else if (size2 == -3) {
      contextHash = id2;
    } else if (size2 == -4) {
      lookAhead = id2;
    }
    return index;
  }
  let children = [], positions = [];
  while (cursor.pos > 0)
    takeNode(data.start || 0, data.bufferStart || 0, children, positions, -1, 0);
  let length = (_a2 = data.length) !== null && _a2 !== void 0 ? _a2 : children.length ? positions[0] + children[0].length : 0;
  return new Tree(types[data.topID], children.reverse(), positions.reverse(), length);
}
var nodeSizeCache = /* @__PURE__ */ new WeakMap();
function nodeSize(balanceType, node) {
  if (!balanceType.isAnonymous || node instanceof TreeBuffer || node.type != balanceType)
    return 1;
  let size2 = nodeSizeCache.get(node);
  if (size2 == null) {
    size2 = 1;
    for (let child of node.children) {
      if (child.type != balanceType || !(child instanceof Tree)) {
        size2 = 1;
        break;
      }
      size2 += nodeSize(balanceType, child);
    }
    nodeSizeCache.set(node, size2);
  }
  return size2;
}
function balanceRange(balanceType, children, positions, from, to, start, length, mkTop, mkTree) {
  let total2 = 0;
  for (let i = from; i < to; i++)
    total2 += nodeSize(balanceType, children[i]);
  let maxChild = Math.ceil(
    total2 * 1.5 / 8
    /* Balance.BranchFactor */
  );
  let localChildren = [], localPositions = [];
  function divide(children2, positions2, from2, to2, offset) {
    for (let i = from2; i < to2; ) {
      let groupFrom = i, groupStart = positions2[i], groupSize = nodeSize(balanceType, children2[i]);
      i++;
      for (; i < to2; i++) {
        let nextSize = nodeSize(balanceType, children2[i]);
        if (groupSize + nextSize >= maxChild)
          break;
        groupSize += nextSize;
      }
      if (i == groupFrom + 1) {
        if (groupSize > maxChild) {
          let only = children2[groupFrom];
          divide(only.children, only.positions, 0, only.children.length, positions2[groupFrom] + offset);
          continue;
        }
        localChildren.push(children2[groupFrom]);
      } else {
        let length2 = positions2[i - 1] + children2[i - 1].length - groupStart;
        localChildren.push(balanceRange(balanceType, children2, positions2, groupFrom, i, groupStart, length2, null, mkTree));
      }
      localPositions.push(groupStart + offset - start);
    }
  }
  divide(children, positions, from, to, 0);
  return (mkTop || mkTree)(localChildren, localPositions, length);
}
var Parser = class {
  /**
  Start a parse, returning a [partial parse](#common.PartialParse)
  object. [`fragments`](#common.TreeFragment) can be passed in to
  make the parse incremental.

  By default, the entire input is parsed. You can pass `ranges`,
  which should be a sorted array of non-empty, non-overlapping
  ranges, to parse only those ranges. The tree returned in that
  case will start at `ranges[0].from`.
  */
  startParse(input, fragments, ranges) {
    if (typeof input == "string")
      input = new StringInput(input);
    ranges = !ranges ? [new Range(0, input.length)] : ranges.length ? ranges.map((r) => new Range(r.from, r.to)) : [new Range(0, 0)];
    return this.createParse(input, fragments || [], ranges);
  }
  /**
  Run a full parse, returning the resulting tree.
  */
  parse(input, fragments, ranges) {
    let parse2 = this.startParse(input, fragments, ranges);
    for (; ; ) {
      let done = parse2.advance();
      if (done)
        return done;
    }
  }
};
var StringInput = class {
  constructor(string2) {
    this.string = string2;
  }
  get length() {
    return this.string.length;
  }
  chunk(from) {
    return this.string.slice(from);
  }
  get lineChunks() {
    return false;
  }
  read(from, to) {
    return this.string.slice(from, to);
  }
};
var stoppedInner = new NodeProp({ perNode: true });

// node_modules/@lezer/highlight/dist/index.js
var nextTagID = 0;
var Tag = class _Tag {
  /**
  @internal
  */
  constructor(name2, set, base2, modified) {
    this.name = name2;
    this.set = set;
    this.base = base2;
    this.modified = modified;
    this.id = nextTagID++;
  }
  toString() {
    let { name: name2 } = this;
    for (let mod of this.modified)
      if (mod.name)
        name2 = `${mod.name}(${name2})`;
    return name2;
  }
  static define(nameOrParent, parent) {
    let name2 = typeof nameOrParent == "string" ? nameOrParent : "?";
    if (nameOrParent instanceof _Tag)
      parent = nameOrParent;
    if (parent === null || parent === void 0 ? void 0 : parent.base)
      throw new Error("Can not derive from a modified tag");
    let tag = new _Tag(name2, [], null, []);
    tag.set.push(tag);
    if (parent)
      for (let t2 of parent.set)
        tag.set.push(t2);
    return tag;
  }
  /**
  Define a tag _modifier_, which is a function that, given a tag,
  will return a tag that is a subtag of the original. Applying the
  same modifier to a twice tag will return the same value (`m1(t1)
  == m1(t1)`) and applying multiple modifiers will, regardless or
  order, produce the same tag (`m1(m2(t1)) == m2(m1(t1))`).

  When multiple modifiers are applied to a given base tag, each
  smaller set of modifiers is registered as a parent, so that for
  example `m1(m2(m3(t1)))` is a subtype of `m1(m2(t1))`,
  `m1(m3(t1)`, and so on.
  */
  static defineModifier(name2) {
    let mod = new Modifier(name2);
    return (tag) => {
      if (tag.modified.indexOf(mod) > -1)
        return tag;
      return Modifier.get(tag.base || tag, tag.modified.concat(mod).sort((a, b) => a.id - b.id));
    };
  }
};
var nextModifierID = 0;
var Modifier = class _Modifier {
  constructor(name2) {
    this.name = name2;
    this.instances = [];
    this.id = nextModifierID++;
  }
  static get(base2, mods) {
    if (!mods.length)
      return base2;
    let exists = mods[0].instances.find((t2) => t2.base == base2 && sameArray(mods, t2.modified));
    if (exists)
      return exists;
    let set = [], tag = new Tag(base2.name, set, base2, mods);
    for (let m of mods)
      m.instances.push(tag);
    let configs = powerSet(mods);
    for (let parent of base2.set)
      if (!parent.modified.length)
        for (let config of configs)
          set.push(_Modifier.get(parent, config));
    return tag;
  }
};
function sameArray(a, b) {
  return a.length == b.length && a.every((x, i) => x == b[i]);
}
function powerSet(array) {
  let sets = [[]];
  for (let i = 0; i < array.length; i++) {
    for (let j = 0, e = sets.length; j < e; j++) {
      sets.push(sets[j].concat(array[i]));
    }
  }
  return sets.sort((a, b) => b.length - a.length);
}
function styleTags(spec) {
  let byName = /* @__PURE__ */ Object.create(null);
  for (let prop in spec) {
    let tags2 = spec[prop];
    if (!Array.isArray(tags2))
      tags2 = [tags2];
    for (let part of prop.split(" "))
      if (part) {
        let pieces = [], mode = 2, rest = part;
        for (let pos = 0; ; ) {
          if (rest == "..." && pos > 0 && pos + 3 == part.length) {
            mode = 1;
            break;
          }
          let m = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(rest);
          if (!m)
            throw new RangeError("Invalid path: " + part);
          pieces.push(m[0] == "*" ? "" : m[0][0] == '"' ? JSON.parse(m[0]) : m[0]);
          pos += m[0].length;
          if (pos == part.length)
            break;
          let next = part[pos++];
          if (pos == part.length && next == "!") {
            mode = 0;
            break;
          }
          if (next != "/")
            throw new RangeError("Invalid path: " + part);
          rest = part.slice(pos);
        }
        let last = pieces.length - 1, inner = pieces[last];
        if (!inner)
          throw new RangeError("Invalid path: " + part);
        let rule = new Rule(tags2, mode, last > 0 ? pieces.slice(0, last) : null);
        byName[inner] = rule.sort(byName[inner]);
      }
  }
  return ruleNodeProp.add(byName);
}
var ruleNodeProp = new NodeProp({
  combine(a, b) {
    let cur, root, take;
    while (a || b) {
      if (!a || b && a.depth <= b.depth) {
        take = b;
        b = b.next;
      } else {
        take = a;
        a = a.next;
      }
      if (cur && cur.mode == take.mode && !take.context && !cur.context)
        continue;
      let copy = new Rule(take.tags, take.mode, take.context);
      if (cur)
        cur.next = copy;
      else
        root = copy;
      cur = copy;
    }
    return root;
  }
});
var Rule = class {
  constructor(tags2, mode, context, next) {
    this.tags = tags2;
    this.mode = mode;
    this.context = context;
    this.next = next;
  }
  get opaque() {
    return this.mode == 0;
  }
  get inherit() {
    return this.mode == 1;
  }
  sort(other) {
    if (!other || other.depth < this.depth) {
      this.next = other;
      return this;
    }
    other.next = this.sort(other.next);
    return other;
  }
  get depth() {
    return this.context ? this.context.length : 0;
  }
};
Rule.empty = new Rule([], 2, null);
function tagHighlighter(tags2, options) {
  let map = /* @__PURE__ */ Object.create(null);
  for (let style of tags2) {
    if (!Array.isArray(style.tag))
      map[style.tag.id] = style.class;
    else
      for (let tag of style.tag)
        map[tag.id] = style.class;
  }
  let { scope, all = null } = options || {};
  return {
    style: (tags3) => {
      let cls = all;
      for (let tag of tags3) {
        for (let sub of tag.set) {
          let tagClass = map[sub.id];
          if (tagClass) {
            cls = cls ? cls + " " + tagClass : tagClass;
            break;
          }
        }
      }
      return cls;
    },
    scope
  };
}
var t = Tag.define;
var comment = t();
var name = t();
var typeName = t(name);
var propertyName = t(name);
var literal = t();
var string = t(literal);
var number = t(literal);
var content = t();
var heading = t(content);
var keyword = t();
var operator = t();
var punctuation = t();
var bracket = t(punctuation);
var meta = t();
var tags = {
  /**
  A comment.
  */
  comment,
  /**
  A line [comment](#highlight.tags.comment).
  */
  lineComment: t(comment),
  /**
  A block [comment](#highlight.tags.comment).
  */
  blockComment: t(comment),
  /**
  A documentation [comment](#highlight.tags.comment).
  */
  docComment: t(comment),
  /**
  Any kind of identifier.
  */
  name,
  /**
  The [name](#highlight.tags.name) of a variable.
  */
  variableName: t(name),
  /**
  A type [name](#highlight.tags.name).
  */
  typeName,
  /**
  A tag name (subtag of [`typeName`](#highlight.tags.typeName)).
  */
  tagName: t(typeName),
  /**
  A property or field [name](#highlight.tags.name).
  */
  propertyName,
  /**
  An attribute name (subtag of [`propertyName`](#highlight.tags.propertyName)).
  */
  attributeName: t(propertyName),
  /**
  The [name](#highlight.tags.name) of a class.
  */
  className: t(name),
  /**
  A label [name](#highlight.tags.name).
  */
  labelName: t(name),
  /**
  A namespace [name](#highlight.tags.name).
  */
  namespace: t(name),
  /**
  The [name](#highlight.tags.name) of a macro.
  */
  macroName: t(name),
  /**
  A literal value.
  */
  literal,
  /**
  A string [literal](#highlight.tags.literal).
  */
  string,
  /**
  A documentation [string](#highlight.tags.string).
  */
  docString: t(string),
  /**
  A character literal (subtag of [string](#highlight.tags.string)).
  */
  character: t(string),
  /**
  An attribute value (subtag of [string](#highlight.tags.string)).
  */
  attributeValue: t(string),
  /**
  A number [literal](#highlight.tags.literal).
  */
  number,
  /**
  An integer [number](#highlight.tags.number) literal.
  */
  integer: t(number),
  /**
  A floating-point [number](#highlight.tags.number) literal.
  */
  float: t(number),
  /**
  A boolean [literal](#highlight.tags.literal).
  */
  bool: t(literal),
  /**
  Regular expression [literal](#highlight.tags.literal).
  */
  regexp: t(literal),
  /**
  An escape [literal](#highlight.tags.literal), for example a
  backslash escape in a string.
  */
  escape: t(literal),
  /**
  A color [literal](#highlight.tags.literal).
  */
  color: t(literal),
  /**
  A URL [literal](#highlight.tags.literal).
  */
  url: t(literal),
  /**
  A language keyword.
  */
  keyword,
  /**
  The [keyword](#highlight.tags.keyword) for the self or this
  object.
  */
  self: t(keyword),
  /**
  The [keyword](#highlight.tags.keyword) for null.
  */
  null: t(keyword),
  /**
  A [keyword](#highlight.tags.keyword) denoting some atomic value.
  */
  atom: t(keyword),
  /**
  A [keyword](#highlight.tags.keyword) that represents a unit.
  */
  unit: t(keyword),
  /**
  A modifier [keyword](#highlight.tags.keyword).
  */
  modifier: t(keyword),
  /**
  A [keyword](#highlight.tags.keyword) that acts as an operator.
  */
  operatorKeyword: t(keyword),
  /**
  A control-flow related [keyword](#highlight.tags.keyword).
  */
  controlKeyword: t(keyword),
  /**
  A [keyword](#highlight.tags.keyword) that defines something.
  */
  definitionKeyword: t(keyword),
  /**
  A [keyword](#highlight.tags.keyword) related to defining or
  interfacing with modules.
  */
  moduleKeyword: t(keyword),
  /**
  An operator.
  */
  operator,
  /**
  An [operator](#highlight.tags.operator) that dereferences something.
  */
  derefOperator: t(operator),
  /**
  Arithmetic-related [operator](#highlight.tags.operator).
  */
  arithmeticOperator: t(operator),
  /**
  Logical [operator](#highlight.tags.operator).
  */
  logicOperator: t(operator),
  /**
  Bit [operator](#highlight.tags.operator).
  */
  bitwiseOperator: t(operator),
  /**
  Comparison [operator](#highlight.tags.operator).
  */
  compareOperator: t(operator),
  /**
  [Operator](#highlight.tags.operator) that updates its operand.
  */
  updateOperator: t(operator),
  /**
  [Operator](#highlight.tags.operator) that defines something.
  */
  definitionOperator: t(operator),
  /**
  Type-related [operator](#highlight.tags.operator).
  */
  typeOperator: t(operator),
  /**
  Control-flow [operator](#highlight.tags.operator).
  */
  controlOperator: t(operator),
  /**
  Program or markup punctuation.
  */
  punctuation,
  /**
  [Punctuation](#highlight.tags.punctuation) that separates
  things.
  */
  separator: t(punctuation),
  /**
  Bracket-style [punctuation](#highlight.tags.punctuation).
  */
  bracket,
  /**
  Angle [brackets](#highlight.tags.bracket) (usually `<` and `>`
  tokens).
  */
  angleBracket: t(bracket),
  /**
  Square [brackets](#highlight.tags.bracket) (usually `[` and `]`
  tokens).
  */
  squareBracket: t(bracket),
  /**
  Parentheses (usually `(` and `)` tokens). Subtag of
  [bracket](#highlight.tags.bracket).
  */
  paren: t(bracket),
  /**
  Braces (usually `{` and `}` tokens). Subtag of
  [bracket](#highlight.tags.bracket).
  */
  brace: t(bracket),
  /**
  Content, for example plain text in XML or markup documents.
  */
  content,
  /**
  [Content](#highlight.tags.content) that represents a heading.
  */
  heading,
  /**
  A level 1 [heading](#highlight.tags.heading).
  */
  heading1: t(heading),
  /**
  A level 2 [heading](#highlight.tags.heading).
  */
  heading2: t(heading),
  /**
  A level 3 [heading](#highlight.tags.heading).
  */
  heading3: t(heading),
  /**
  A level 4 [heading](#highlight.tags.heading).
  */
  heading4: t(heading),
  /**
  A level 5 [heading](#highlight.tags.heading).
  */
  heading5: t(heading),
  /**
  A level 6 [heading](#highlight.tags.heading).
  */
  heading6: t(heading),
  /**
  A prose [content](#highlight.tags.content) separator (such as a horizontal rule).
  */
  contentSeparator: t(content),
  /**
  [Content](#highlight.tags.content) that represents a list.
  */
  list: t(content),
  /**
  [Content](#highlight.tags.content) that represents a quote.
  */
  quote: t(content),
  /**
  [Content](#highlight.tags.content) that is emphasized.
  */
  emphasis: t(content),
  /**
  [Content](#highlight.tags.content) that is styled strong.
  */
  strong: t(content),
  /**
  [Content](#highlight.tags.content) that is part of a link.
  */
  link: t(content),
  /**
  [Content](#highlight.tags.content) that is styled as code or
  monospace.
  */
  monospace: t(content),
  /**
  [Content](#highlight.tags.content) that has a strike-through
  style.
  */
  strikethrough: t(content),
  /**
  Inserted text in a change-tracking format.
  */
  inserted: t(),
  /**
  Deleted text.
  */
  deleted: t(),
  /**
  Changed text.
  */
  changed: t(),
  /**
  An invalid or unsyntactic element.
  */
  invalid: t(),
  /**
  Metadata or meta-instruction.
  */
  meta,
  /**
  [Metadata](#highlight.tags.meta) that applies to the entire
  document.
  */
  documentMeta: t(meta),
  /**
  [Metadata](#highlight.tags.meta) that annotates or adds
  attributes to a given syntactic element.
  */
  annotation: t(meta),
  /**
  Processing instruction or preprocessor directive. Subtag of
  [meta](#highlight.tags.meta).
  */
  processingInstruction: t(meta),
  /**
  [Modifier](#highlight.Tag^defineModifier) that indicates that a
  given element is being defined. Expected to be used with the
  various [name](#highlight.tags.name) tags.
  */
  definition: Tag.defineModifier("definition"),
  /**
  [Modifier](#highlight.Tag^defineModifier) that indicates that
  something is constant. Mostly expected to be used with
  [variable names](#highlight.tags.variableName).
  */
  constant: Tag.defineModifier("constant"),
  /**
  [Modifier](#highlight.Tag^defineModifier) used to indicate that
  a [variable](#highlight.tags.variableName) or [property
  name](#highlight.tags.propertyName) is being called or defined
  as a function.
  */
  function: Tag.defineModifier("function"),
  /**
  [Modifier](#highlight.Tag^defineModifier) that can be applied to
  [names](#highlight.tags.name) to indicate that they belong to
  the language's standard environment.
  */
  standard: Tag.defineModifier("standard"),
  /**
  [Modifier](#highlight.Tag^defineModifier) that indicates a given
  [names](#highlight.tags.name) is local to some scope.
  */
  local: Tag.defineModifier("local"),
  /**
  A generic variant [modifier](#highlight.Tag^defineModifier) that
  can be used to tag language-specific alternative variants of
  some common tag. It is recommended for themes to define special
  forms of at least the [string](#highlight.tags.string) and
  [variable name](#highlight.tags.variableName) tags, since those
  come up a lot.
  */
  special: Tag.defineModifier("special")
};
for (let name2 in tags) {
  let val = tags[name2];
  if (val instanceof Tag)
    val.name = name2;
}
var classHighlighter = tagHighlighter([
  { tag: tags.link, class: "tok-link" },
  { tag: tags.heading, class: "tok-heading" },
  { tag: tags.emphasis, class: "tok-emphasis" },
  { tag: tags.strong, class: "tok-strong" },
  { tag: tags.keyword, class: "tok-keyword" },
  { tag: tags.atom, class: "tok-atom" },
  { tag: tags.bool, class: "tok-bool" },
  { tag: tags.url, class: "tok-url" },
  { tag: tags.labelName, class: "tok-labelName" },
  { tag: tags.inserted, class: "tok-inserted" },
  { tag: tags.deleted, class: "tok-deleted" },
  { tag: tags.literal, class: "tok-literal" },
  { tag: tags.string, class: "tok-string" },
  { tag: tags.number, class: "tok-number" },
  { tag: [tags.regexp, tags.escape, tags.special(tags.string)], class: "tok-string2" },
  { tag: tags.variableName, class: "tok-variableName" },
  { tag: tags.local(tags.variableName), class: "tok-variableName tok-local" },
  { tag: tags.definition(tags.variableName), class: "tok-variableName tok-definition" },
  { tag: tags.special(tags.variableName), class: "tok-variableName2" },
  { tag: tags.definition(tags.propertyName), class: "tok-propertyName tok-definition" },
  { tag: tags.typeName, class: "tok-typeName" },
  { tag: tags.namespace, class: "tok-namespace" },
  { tag: tags.className, class: "tok-className" },
  { tag: tags.macroName, class: "tok-macroName" },
  { tag: tags.propertyName, class: "tok-propertyName" },
  { tag: tags.operator, class: "tok-operator" },
  { tag: tags.comment, class: "tok-comment" },
  { tag: tags.meta, class: "tok-meta" },
  { tag: tags.invalid, class: "tok-invalid" },
  { tag: tags.punctuation, class: "tok-punctuation" }
]);

// node_modules/@lezer/markdown/dist/index.js
var CompositeBlock = class _CompositeBlock {
  static create(type, value, from, parentHash, end) {
    let hash2 = parentHash + (parentHash << 8) + type + (value << 4) | 0;
    return new _CompositeBlock(type, value, from, hash2, end, [], []);
  }
  constructor(type, value, from, hash2, end, children, positions) {
    this.type = type;
    this.value = value;
    this.from = from;
    this.hash = hash2;
    this.end = end;
    this.children = children;
    this.positions = positions;
    this.hashProp = [[NodeProp.contextHash, hash2]];
  }
  addChild(child, pos) {
    if (child.prop(NodeProp.contextHash) != this.hash)
      child = new Tree(child.type, child.children, child.positions, child.length, this.hashProp);
    this.children.push(child);
    this.positions.push(pos);
  }
  toTree(nodeSet, end = this.end) {
    let last = this.children.length - 1;
    if (last >= 0)
      end = Math.max(end, this.positions[last] + this.children[last].length + this.from);
    return new Tree(nodeSet.types[this.type], this.children, this.positions, end - this.from).balance({
      makeTree: (children, positions, length) => new Tree(NodeType.none, children, positions, length, this.hashProp)
    });
  }
};
var Type;
(function(Type2) {
  Type2[Type2["Document"] = 1] = "Document";
  Type2[Type2["CodeBlock"] = 2] = "CodeBlock";
  Type2[Type2["FencedCode"] = 3] = "FencedCode";
  Type2[Type2["Blockquote"] = 4] = "Blockquote";
  Type2[Type2["HorizontalRule"] = 5] = "HorizontalRule";
  Type2[Type2["BulletList"] = 6] = "BulletList";
  Type2[Type2["OrderedList"] = 7] = "OrderedList";
  Type2[Type2["ListItem"] = 8] = "ListItem";
  Type2[Type2["ATXHeading1"] = 9] = "ATXHeading1";
  Type2[Type2["ATXHeading2"] = 10] = "ATXHeading2";
  Type2[Type2["ATXHeading3"] = 11] = "ATXHeading3";
  Type2[Type2["ATXHeading4"] = 12] = "ATXHeading4";
  Type2[Type2["ATXHeading5"] = 13] = "ATXHeading5";
  Type2[Type2["ATXHeading6"] = 14] = "ATXHeading6";
  Type2[Type2["SetextHeading1"] = 15] = "SetextHeading1";
  Type2[Type2["SetextHeading2"] = 16] = "SetextHeading2";
  Type2[Type2["HTMLBlock"] = 17] = "HTMLBlock";
  Type2[Type2["LinkReference"] = 18] = "LinkReference";
  Type2[Type2["Paragraph"] = 19] = "Paragraph";
  Type2[Type2["CommentBlock"] = 20] = "CommentBlock";
  Type2[Type2["ProcessingInstructionBlock"] = 21] = "ProcessingInstructionBlock";
  Type2[Type2["Escape"] = 22] = "Escape";
  Type2[Type2["Entity"] = 23] = "Entity";
  Type2[Type2["HardBreak"] = 24] = "HardBreak";
  Type2[Type2["Emphasis"] = 25] = "Emphasis";
  Type2[Type2["StrongEmphasis"] = 26] = "StrongEmphasis";
  Type2[Type2["Link"] = 27] = "Link";
  Type2[Type2["Image"] = 28] = "Image";
  Type2[Type2["InlineCode"] = 29] = "InlineCode";
  Type2[Type2["HTMLTag"] = 30] = "HTMLTag";
  Type2[Type2["Comment"] = 31] = "Comment";
  Type2[Type2["ProcessingInstruction"] = 32] = "ProcessingInstruction";
  Type2[Type2["Autolink"] = 33] = "Autolink";
  Type2[Type2["HeaderMark"] = 34] = "HeaderMark";
  Type2[Type2["QuoteMark"] = 35] = "QuoteMark";
  Type2[Type2["ListMark"] = 36] = "ListMark";
  Type2[Type2["LinkMark"] = 37] = "LinkMark";
  Type2[Type2["EmphasisMark"] = 38] = "EmphasisMark";
  Type2[Type2["CodeMark"] = 39] = "CodeMark";
  Type2[Type2["CodeText"] = 40] = "CodeText";
  Type2[Type2["CodeInfo"] = 41] = "CodeInfo";
  Type2[Type2["LinkTitle"] = 42] = "LinkTitle";
  Type2[Type2["LinkLabel"] = 43] = "LinkLabel";
  Type2[Type2["URL"] = 44] = "URL";
})(Type || (Type = {}));
var LeafBlock = class {
  /**
  @internal
  */
  constructor(start, content2) {
    this.start = start;
    this.content = content2;
    this.marks = [];
    this.parsers = [];
  }
};
var Line = class {
  constructor() {
    this.text = "";
    this.baseIndent = 0;
    this.basePos = 0;
    this.depth = 0;
    this.markers = [];
    this.pos = 0;
    this.indent = 0;
    this.next = -1;
  }
  /**
  @internal
  */
  forward() {
    if (this.basePos > this.pos)
      this.forwardInner();
  }
  /**
  @internal
  */
  forwardInner() {
    let newPos = this.skipSpace(this.basePos);
    this.indent = this.countIndent(newPos, this.pos, this.indent);
    this.pos = newPos;
    this.next = newPos == this.text.length ? -1 : this.text.charCodeAt(newPos);
  }
  /**
  Skip whitespace after the given position, return the position of
  the next non-space character or the end of the line if there's
  only space after `from`.
  */
  skipSpace(from) {
    return skipSpace(this.text, from);
  }
  /**
  @internal
  */
  reset(text) {
    this.text = text;
    this.baseIndent = this.basePos = this.pos = this.indent = 0;
    this.forwardInner();
    this.depth = 1;
    while (this.markers.length)
      this.markers.pop();
  }
  /**
  Move the line's base position forward to the given position.
  This should only be called by composite [block
  parsers](#BlockParser.parse) or [markup skipping
  functions](#NodeSpec.composite).
  */
  moveBase(to) {
    this.basePos = to;
    this.baseIndent = this.countIndent(to, this.pos, this.indent);
  }
  /**
  Move the line's base position forward to the given _column_.
  */
  moveBaseColumn(indent) {
    this.baseIndent = indent;
    this.basePos = this.findColumn(indent);
  }
  /**
  Store a composite-block-level marker. Should be called from
  [markup skipping functions](#NodeSpec.composite) when they
  consume any non-whitespace characters.
  */
  addMarker(elt2) {
    this.markers.push(elt2);
  }
  /**
  Find the column position at `to`, optionally starting at a given
  position and column.
  */
  countIndent(to, from = 0, indent = 0) {
    for (let i = from; i < to; i++)
      indent += this.text.charCodeAt(i) == 9 ? 4 - indent % 4 : 1;
    return indent;
  }
  /**
  Find the position corresponding to the given column.
  */
  findColumn(goal) {
    let i = 0;
    for (let indent = 0; i < this.text.length && indent < goal; i++)
      indent += this.text.charCodeAt(i) == 9 ? 4 - indent % 4 : 1;
    return i;
  }
  /**
  @internal
  */
  scrub() {
    if (!this.baseIndent)
      return this.text;
    let result = "";
    for (let i = 0; i < this.basePos; i++)
      result += " ";
    return result + this.text.slice(this.basePos);
  }
};
function skipForList(bl, cx, line) {
  if (line.pos == line.text.length || bl != cx.block && line.indent >= cx.stack[line.depth + 1].value + line.baseIndent)
    return true;
  if (line.indent >= line.baseIndent + 4)
    return false;
  let size2 = (bl.type == Type.OrderedList ? isOrderedList : isBulletList)(line, cx, false);
  return size2 > 0 && (bl.type != Type.BulletList || isHorizontalRule(line, cx, false) < 0) && line.text.charCodeAt(line.pos + size2 - 1) == bl.value;
}
var DefaultSkipMarkup = {
  [Type.Blockquote](bl, cx, line) {
    if (line.next != 62)
      return false;
    line.markers.push(elt(Type.QuoteMark, cx.lineStart + line.pos, cx.lineStart + line.pos + 1));
    line.moveBase(line.pos + (space(line.text.charCodeAt(line.pos + 1)) ? 2 : 1));
    bl.end = cx.lineStart + line.text.length;
    return true;
  },
  [Type.ListItem](bl, _cx, line) {
    if (line.indent < line.baseIndent + bl.value && line.next > -1)
      return false;
    line.moveBaseColumn(line.baseIndent + bl.value);
    return true;
  },
  [Type.OrderedList]: skipForList,
  [Type.BulletList]: skipForList,
  [Type.Document]() {
    return true;
  }
};
function space(ch) {
  return ch == 32 || ch == 9 || ch == 10 || ch == 13;
}
function skipSpace(line, i = 0) {
  while (i < line.length && space(line.charCodeAt(i)))
    i++;
  return i;
}
function skipSpaceBack(line, i, to) {
  while (i > to && space(line.charCodeAt(i - 1)))
    i--;
  return i;
}
function isFencedCode(line) {
  if (line.next != 96 && line.next != 126)
    return -1;
  let pos = line.pos + 1;
  while (pos < line.text.length && line.text.charCodeAt(pos) == line.next)
    pos++;
  if (pos < line.pos + 3)
    return -1;
  if (line.next == 96) {
    for (let i = pos; i < line.text.length; i++)
      if (line.text.charCodeAt(i) == 96)
        return -1;
  }
  return pos;
}
function isBlockquote(line) {
  return line.next != 62 ? -1 : line.text.charCodeAt(line.pos + 1) == 32 ? 2 : 1;
}
function isHorizontalRule(line, cx, breaking) {
  if (line.next != 42 && line.next != 45 && line.next != 95)
    return -1;
  let count = 1;
  for (let pos = line.pos + 1; pos < line.text.length; pos++) {
    let ch = line.text.charCodeAt(pos);
    if (ch == line.next)
      count++;
    else if (!space(ch))
      return -1;
  }
  if (breaking && line.next == 45 && isSetextUnderline(line) > -1 && line.depth == cx.stack.length && cx.parser.leafBlockParsers.indexOf(DefaultLeafBlocks.SetextHeading) > -1)
    return -1;
  return count < 3 ? -1 : 1;
}
function inList(cx, type) {
  for (let i = cx.stack.length - 1; i >= 0; i--)
    if (cx.stack[i].type == type)
      return true;
  return false;
}
function isBulletList(line, cx, breaking) {
  return (line.next == 45 || line.next == 43 || line.next == 42) && (line.pos == line.text.length - 1 || space(line.text.charCodeAt(line.pos + 1))) && (!breaking || inList(cx, Type.BulletList) || line.skipSpace(line.pos + 2) < line.text.length) ? 1 : -1;
}
function isOrderedList(line, cx, breaking) {
  let pos = line.pos, next = line.next;
  for (; ; ) {
    if (next >= 48 && next <= 57)
      pos++;
    else
      break;
    if (pos == line.text.length)
      return -1;
    next = line.text.charCodeAt(pos);
  }
  if (pos == line.pos || pos > line.pos + 9 || next != 46 && next != 41 || pos < line.text.length - 1 && !space(line.text.charCodeAt(pos + 1)) || breaking && !inList(cx, Type.OrderedList) && (line.skipSpace(pos + 1) == line.text.length || pos > line.pos + 1 || line.next != 49))
    return -1;
  return pos + 1 - line.pos;
}
function isAtxHeading(line) {
  if (line.next != 35)
    return -1;
  let pos = line.pos + 1;
  while (pos < line.text.length && line.text.charCodeAt(pos) == 35)
    pos++;
  if (pos < line.text.length && line.text.charCodeAt(pos) != 32)
    return -1;
  let size2 = pos - line.pos;
  return size2 > 6 ? -1 : size2;
}
function isSetextUnderline(line) {
  if (line.next != 45 && line.next != 61 || line.indent >= line.baseIndent + 4)
    return -1;
  let pos = line.pos + 1;
  while (pos < line.text.length && line.text.charCodeAt(pos) == line.next)
    pos++;
  let end = pos;
  while (pos < line.text.length && space(line.text.charCodeAt(pos)))
    pos++;
  return pos == line.text.length ? end : -1;
}
var EmptyLine = /^[ \t]*$/;
var CommentEnd = /-->/;
var ProcessingEnd = /\?>/;
var HTMLBlockStyle = [
  [/^<(?:script|pre|style)(?:\s|>|$)/i, /<\/(?:script|pre|style)>/i],
  [/^\s*<!--/, CommentEnd],
  [/^\s*<\?/, ProcessingEnd],
  [/^\s*<![A-Z]/, />/],
  [/^\s*<!\[CDATA\[/, /\]\]>/],
  [/^\s*<\/?(?:address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h1|h2|h3|h4|h5|h6|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|nav|noframes|ol|optgroup|option|p|param|section|source|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul)(?:\s|\/?>|$)/i, EmptyLine],
  [/^\s*(?:<\/[a-z][\w-]*\s*>|<[a-z][\w-]*(\s+[a-z:_][\w-.]*(?:\s*=\s*(?:[^\s"'=<>`]+|'[^']*'|"[^"]*"))?)*\s*>)\s*$/i, EmptyLine]
];
function isHTMLBlock(line, _cx, breaking) {
  if (line.next != 60)
    return -1;
  let rest = line.text.slice(line.pos);
  for (let i = 0, e = HTMLBlockStyle.length - (breaking ? 1 : 0); i < e; i++)
    if (HTMLBlockStyle[i][0].test(rest))
      return i;
  return -1;
}
function getListIndent(line, pos) {
  let indentAfter = line.countIndent(pos, line.pos, line.indent);
  let skipped = line.skipSpace(pos);
  let indented = line.countIndent(skipped, pos, indentAfter);
  return indented >= indentAfter + 5 || skipped == line.text.length ? indentAfter + 1 : indented;
}
function addCodeText(marks, from, to) {
  let last = marks.length - 1;
  if (last >= 0 && marks[last].to == from && marks[last].type == Type.CodeText)
    marks[last].to = to;
  else
    marks.push(elt(Type.CodeText, from, to));
}
var DefaultBlockParsers = {
  LinkReference: void 0,
  IndentedCode(cx, line) {
    let base2 = line.baseIndent + 4;
    if (line.indent < base2)
      return false;
    let start = line.findColumn(base2);
    let from = cx.lineStart + start, to = cx.lineStart + line.text.length;
    let marks = [], pendingMarks = [];
    addCodeText(marks, from, to);
    while (cx.nextLine() && line.depth >= cx.stack.length) {
      if (line.pos == line.text.length) {
        addCodeText(pendingMarks, cx.lineStart - 1, cx.lineStart);
        for (let m of line.markers)
          pendingMarks.push(m);
      } else if (line.indent < base2) {
        break;
      } else {
        if (pendingMarks.length) {
          for (let m of pendingMarks) {
            if (m.type == Type.CodeText)
              addCodeText(marks, m.from, m.to);
            else
              marks.push(m);
          }
          pendingMarks = [];
        }
        addCodeText(marks, cx.lineStart - 1, cx.lineStart);
        for (let m of line.markers)
          marks.push(m);
        to = cx.lineStart + line.text.length;
        let codeStart = cx.lineStart + line.findColumn(line.baseIndent + 4);
        if (codeStart < to)
          addCodeText(marks, codeStart, to);
      }
    }
    if (pendingMarks.length) {
      pendingMarks = pendingMarks.filter((m) => m.type != Type.CodeText);
      if (pendingMarks.length)
        line.markers = pendingMarks.concat(line.markers);
    }
    cx.addNode(cx.buffer.writeElements(marks, -from).finish(Type.CodeBlock, to - from), from);
    return true;
  },
  FencedCode(cx, line) {
    let fenceEnd = isFencedCode(line);
    if (fenceEnd < 0)
      return false;
    let from = cx.lineStart + line.pos, ch = line.next, len = fenceEnd - line.pos;
    let infoFrom = line.skipSpace(fenceEnd), infoTo = skipSpaceBack(line.text, line.text.length, infoFrom);
    let marks = [elt(Type.CodeMark, from, from + len)];
    if (infoFrom < infoTo)
      marks.push(elt(Type.CodeInfo, cx.lineStart + infoFrom, cx.lineStart + infoTo));
    for (let first = true, empty = true, hasLine = false; cx.nextLine() && line.depth >= cx.stack.length; first = false) {
      let i = line.pos;
      if (line.indent - line.baseIndent < 4)
        while (i < line.text.length && line.text.charCodeAt(i) == ch)
          i++;
      if (i - line.pos >= len && line.skipSpace(i) == line.text.length) {
        for (let m of line.markers)
          marks.push(m);
        if (empty && hasLine)
          addCodeText(marks, cx.lineStart - 1, cx.lineStart);
        marks.push(elt(Type.CodeMark, cx.lineStart + line.pos, cx.lineStart + i));
        cx.nextLine();
        break;
      } else {
        hasLine = true;
        if (!first) {
          addCodeText(marks, cx.lineStart - 1, cx.lineStart);
          empty = false;
        }
        for (let m of line.markers)
          marks.push(m);
        let textStart = cx.lineStart + line.basePos, textEnd = cx.lineStart + line.text.length;
        if (textStart < textEnd) {
          addCodeText(marks, textStart, textEnd);
          empty = false;
        }
      }
    }
    cx.addNode(cx.buffer.writeElements(marks, -from).finish(Type.FencedCode, cx.prevLineEnd() - from), from);
    return true;
  },
  Blockquote(cx, line) {
    let size2 = isBlockquote(line);
    if (size2 < 0)
      return false;
    cx.startContext(Type.Blockquote, line.pos);
    cx.addNode(Type.QuoteMark, cx.lineStart + line.pos, cx.lineStart + line.pos + 1);
    line.moveBase(line.pos + size2);
    return null;
  },
  HorizontalRule(cx, line) {
    if (isHorizontalRule(line, cx, false) < 0)
      return false;
    let from = cx.lineStart + line.pos;
    cx.nextLine();
    cx.addNode(Type.HorizontalRule, from);
    return true;
  },
  BulletList(cx, line) {
    let size2 = isBulletList(line, cx, false);
    if (size2 < 0)
      return false;
    if (cx.block.type != Type.BulletList)
      cx.startContext(Type.BulletList, line.basePos, line.next);
    let newBase = getListIndent(line, line.pos + 1);
    cx.startContext(Type.ListItem, line.basePos, newBase - line.baseIndent);
    cx.addNode(Type.ListMark, cx.lineStart + line.pos, cx.lineStart + line.pos + size2);
    line.moveBaseColumn(newBase);
    return null;
  },
  OrderedList(cx, line) {
    let size2 = isOrderedList(line, cx, false);
    if (size2 < 0)
      return false;
    if (cx.block.type != Type.OrderedList)
      cx.startContext(Type.OrderedList, line.basePos, line.text.charCodeAt(line.pos + size2 - 1));
    let newBase = getListIndent(line, line.pos + size2);
    cx.startContext(Type.ListItem, line.basePos, newBase - line.baseIndent);
    cx.addNode(Type.ListMark, cx.lineStart + line.pos, cx.lineStart + line.pos + size2);
    line.moveBaseColumn(newBase);
    return null;
  },
  ATXHeading(cx, line) {
    let size2 = isAtxHeading(line);
    if (size2 < 0)
      return false;
    let off = line.pos, from = cx.lineStart + off;
    let endOfSpace = skipSpaceBack(line.text, line.text.length, off), after = endOfSpace;
    while (after > off && line.text.charCodeAt(after - 1) == line.next)
      after--;
    if (after == endOfSpace || after == off || !space(line.text.charCodeAt(after - 1)))
      after = line.text.length;
    let buf = cx.buffer.write(Type.HeaderMark, 0, size2).writeElements(cx.parser.parseInline(line.text.slice(off + size2 + 1, after), from + size2 + 1), -from);
    if (after < line.text.length)
      buf.write(Type.HeaderMark, after - off, endOfSpace - off);
    let node = buf.finish(Type.ATXHeading1 - 1 + size2, line.text.length - off);
    cx.nextLine();
    cx.addNode(node, from);
    return true;
  },
  HTMLBlock(cx, line) {
    let type = isHTMLBlock(line, cx, false);
    if (type < 0)
      return false;
    let from = cx.lineStart + line.pos, end = HTMLBlockStyle[type][1];
    let marks = [], trailing = end != EmptyLine;
    while (!end.test(line.text) && cx.nextLine()) {
      if (line.depth < cx.stack.length) {
        trailing = false;
        break;
      }
      for (let m of line.markers)
        marks.push(m);
    }
    if (trailing)
      cx.nextLine();
    let nodeType = end == CommentEnd ? Type.CommentBlock : end == ProcessingEnd ? Type.ProcessingInstructionBlock : Type.HTMLBlock;
    let to = cx.prevLineEnd();
    cx.addNode(cx.buffer.writeElements(marks, -from).finish(nodeType, to - from), from);
    return true;
  },
  SetextHeading: void 0
  // Specifies relative precedence for block-continue function
};
var LinkReferenceParser = class {
  constructor(leaf) {
    this.stage = 0;
    this.elts = [];
    this.pos = 0;
    this.start = leaf.start;
    this.advance(leaf.content);
  }
  nextLine(cx, line, leaf) {
    if (this.stage == -1)
      return false;
    let content2 = leaf.content + "\n" + line.scrub();
    let finish = this.advance(content2);
    if (finish > -1 && finish < content2.length)
      return this.complete(cx, leaf, finish);
    return false;
  }
  finish(cx, leaf) {
    if ((this.stage == 2 || this.stage == 3) && skipSpace(leaf.content, this.pos) == leaf.content.length)
      return this.complete(cx, leaf, leaf.content.length);
    return false;
  }
  complete(cx, leaf, len) {
    cx.addLeafElement(leaf, elt(Type.LinkReference, this.start, this.start + len, this.elts));
    return true;
  }
  nextStage(elt2) {
    if (elt2) {
      this.pos = elt2.to - this.start;
      this.elts.push(elt2);
      this.stage++;
      return true;
    }
    if (elt2 === false)
      this.stage = -1;
    return false;
  }
  advance(content2) {
    for (; ; ) {
      if (this.stage == -1) {
        return -1;
      } else if (this.stage == 0) {
        if (!this.nextStage(parseLinkLabel(content2, this.pos, this.start, true)))
          return -1;
        if (content2.charCodeAt(this.pos) != 58)
          return this.stage = -1;
        this.elts.push(elt(Type.LinkMark, this.pos + this.start, this.pos + this.start + 1));
        this.pos++;
      } else if (this.stage == 1) {
        if (!this.nextStage(parseURL(content2, skipSpace(content2, this.pos), this.start)))
          return -1;
      } else if (this.stage == 2) {
        let skip = skipSpace(content2, this.pos), end = 0;
        if (skip > this.pos) {
          let title2 = parseLinkTitle(content2, skip, this.start);
          if (title2) {
            let titleEnd = lineEnd(content2, title2.to - this.start);
            if (titleEnd > 0) {
              this.nextStage(title2);
              end = titleEnd;
            }
          }
        }
        if (!end)
          end = lineEnd(content2, this.pos);
        return end > 0 && end < content2.length ? end : -1;
      } else {
        return lineEnd(content2, this.pos);
      }
    }
  }
};
function lineEnd(text, pos) {
  for (; pos < text.length; pos++) {
    let next = text.charCodeAt(pos);
    if (next == 10)
      break;
    if (!space(next))
      return -1;
  }
  return pos;
}
var SetextHeadingParser = class {
  nextLine(cx, line, leaf) {
    let underline = line.depth < cx.stack.length ? -1 : isSetextUnderline(line);
    let next = line.next;
    if (underline < 0)
      return false;
    let underlineMark = elt(Type.HeaderMark, cx.lineStart + line.pos, cx.lineStart + underline);
    cx.nextLine();
    cx.addLeafElement(leaf, elt(next == 61 ? Type.SetextHeading1 : Type.SetextHeading2, leaf.start, cx.prevLineEnd(), [
      ...cx.parser.parseInline(leaf.content, leaf.start),
      underlineMark
    ]));
    return true;
  }
  finish() {
    return false;
  }
};
var DefaultLeafBlocks = {
  LinkReference(_, leaf) {
    return leaf.content.charCodeAt(0) == 91 ? new LinkReferenceParser(leaf) : null;
  },
  SetextHeading() {
    return new SetextHeadingParser();
  }
};
var DefaultEndLeaf = [
  (_, line) => isAtxHeading(line) >= 0,
  (_, line) => isFencedCode(line) >= 0,
  (_, line) => isBlockquote(line) >= 0,
  (p, line) => isBulletList(line, p, true) >= 0,
  (p, line) => isOrderedList(line, p, true) >= 0,
  (p, line) => isHorizontalRule(line, p, true) >= 0,
  (p, line) => isHTMLBlock(line, p, true) >= 0
];
var scanLineResult = { text: "", end: 0 };
var BlockContext = class {
  /**
  @internal
  */
  constructor(parser2, input, fragments, ranges) {
    this.parser = parser2;
    this.input = input;
    this.ranges = ranges;
    this.line = new Line();
    this.atEnd = false;
    this.reusePlaceholders = /* @__PURE__ */ new Map();
    this.stoppedAt = null;
    this.rangeI = 0;
    this.to = ranges[ranges.length - 1].to;
    this.lineStart = this.absoluteLineStart = this.absoluteLineEnd = ranges[0].from;
    this.block = CompositeBlock.create(Type.Document, 0, this.lineStart, 0, 0);
    this.stack = [this.block];
    this.fragments = fragments.length ? new FragmentCursor(fragments, input) : null;
    this.readLine();
  }
  get parsedPos() {
    return this.absoluteLineStart;
  }
  advance() {
    if (this.stoppedAt != null && this.absoluteLineStart > this.stoppedAt)
      return this.finish();
    let { line } = this;
    for (; ; ) {
      for (let markI = 0; ; ) {
        let next = line.depth < this.stack.length ? this.stack[this.stack.length - 1] : null;
        while (markI < line.markers.length && (!next || line.markers[markI].from < next.end)) {
          let mark = line.markers[markI++];
          this.addNode(mark.type, mark.from, mark.to);
        }
        if (!next)
          break;
        this.finishContext();
      }
      if (line.pos < line.text.length)
        break;
      if (!this.nextLine())
        return this.finish();
    }
    if (this.fragments && this.reuseFragment(line.basePos))
      return null;
    start: for (; ; ) {
      for (let type of this.parser.blockParsers)
        if (type) {
          let result = type(this, line);
          if (result != false) {
            if (result == true)
              return null;
            line.forward();
            continue start;
          }
        }
      break;
    }
    if (line.pos == line.text.length)
      return this.nextLine() ? null : this.finish();
    let leaf = new LeafBlock(this.lineStart + line.pos, line.text.slice(line.pos));
    for (let parse2 of this.parser.leafBlockParsers)
      if (parse2) {
        let parser2 = parse2(this, leaf);
        if (parser2)
          leaf.parsers.push(parser2);
      }
    lines: while (this.nextLine()) {
      if (line.pos == line.text.length)
        break;
      if (line.indent < line.baseIndent + 4) {
        for (let stop of this.parser.endLeafBlock)
          if (stop(this, line, leaf))
            break lines;
      }
      for (let parser2 of leaf.parsers)
        if (parser2.nextLine(this, line, leaf))
          return null;
      leaf.content += "\n" + line.scrub();
      for (let m of line.markers)
        leaf.marks.push(m);
    }
    this.finishLeaf(leaf);
    return null;
  }
  stopAt(pos) {
    if (this.stoppedAt != null && this.stoppedAt < pos)
      throw new RangeError("Can't move stoppedAt forward");
    this.stoppedAt = pos;
  }
  reuseFragment(start) {
    if (!this.fragments.moveTo(this.absoluteLineStart + start, this.absoluteLineStart) || !this.fragments.matches(this.block.hash))
      return false;
    let taken = this.fragments.takeNodes(this);
    if (!taken)
      return false;
    this.absoluteLineStart += taken;
    this.lineStart = toRelative(this.absoluteLineStart, this.ranges);
    this.moveRangeI();
    if (this.absoluteLineStart < this.to) {
      this.lineStart++;
      this.absoluteLineStart++;
      this.readLine();
    } else {
      this.atEnd = true;
      this.readLine();
    }
    return true;
  }
  /**
  The number of parent blocks surrounding the current block.
  */
  get depth() {
    return this.stack.length;
  }
  /**
  Get the type of the parent block at the given depth. When no
  depth is passed, return the type of the innermost parent.
  */
  parentType(depth = this.depth - 1) {
    return this.parser.nodeSet.types[this.stack[depth].type];
  }
  /**
  Move to the next input line. This should only be called by
  (non-composite) [block parsers](#BlockParser.parse) that consume
  the line directly, or leaf block parser
  [`nextLine`](#LeafBlockParser.nextLine) methods when they
  consume the current line (and return true).
  */
  nextLine() {
    this.lineStart += this.line.text.length;
    if (this.absoluteLineEnd >= this.to) {
      this.absoluteLineStart = this.absoluteLineEnd;
      this.atEnd = true;
      this.readLine();
      return false;
    } else {
      this.lineStart++;
      this.absoluteLineStart = this.absoluteLineEnd + 1;
      this.moveRangeI();
      this.readLine();
      return true;
    }
  }
  /**
  Retrieve the text of the line after the current one, without
  actually moving the context's current line forward.
  */
  peekLine() {
    return this.scanLine(this.absoluteLineEnd + 1).text;
  }
  moveRangeI() {
    while (this.rangeI < this.ranges.length - 1 && this.absoluteLineStart >= this.ranges[this.rangeI].to) {
      this.rangeI++;
      this.absoluteLineStart = Math.max(this.absoluteLineStart, this.ranges[this.rangeI].from);
    }
  }
  /**
  @internal
  Collect the text for the next line.
  */
  scanLine(start) {
    let r = scanLineResult;
    r.end = start;
    if (start >= this.to) {
      r.text = "";
    } else {
      r.text = this.lineChunkAt(start);
      r.end += r.text.length;
      if (this.ranges.length > 1) {
        let textOffset = this.absoluteLineStart, rangeI = this.rangeI;
        while (this.ranges[rangeI].to < r.end) {
          rangeI++;
          let nextFrom = this.ranges[rangeI].from;
          let after = this.lineChunkAt(nextFrom);
          r.end = nextFrom + after.length;
          r.text = r.text.slice(0, this.ranges[rangeI - 1].to - textOffset) + after;
          textOffset = r.end - r.text.length;
        }
      }
    }
    return r;
  }
  /**
  @internal
  Populate this.line with the content of the next line. Skip
  leading characters covered by composite blocks.
  */
  readLine() {
    let { line } = this, { text, end } = this.scanLine(this.absoluteLineStart);
    this.absoluteLineEnd = end;
    line.reset(text);
    for (; line.depth < this.stack.length; line.depth++) {
      let cx = this.stack[line.depth], handler = this.parser.skipContextMarkup[cx.type];
      if (!handler)
        throw new Error("Unhandled block context " + Type[cx.type]);
      let marks = this.line.markers.length;
      if (!handler(cx, this, line)) {
        if (this.line.markers.length > marks)
          cx.end = this.line.markers[this.line.markers.length - 1].to;
        line.forward();
        break;
      }
      line.forward();
    }
  }
  lineChunkAt(pos) {
    let next = this.input.chunk(pos), text;
    if (!this.input.lineChunks) {
      let eol = next.indexOf("\n");
      text = eol < 0 ? next : next.slice(0, eol);
    } else {
      text = next == "\n" ? "" : next;
    }
    return pos + text.length > this.to ? text.slice(0, this.to - pos) : text;
  }
  /**
  The end position of the previous line.
  */
  prevLineEnd() {
    return this.atEnd ? this.lineStart : this.lineStart - 1;
  }
  /**
  @internal
  */
  startContext(type, start, value = 0) {
    this.block = CompositeBlock.create(type, value, this.lineStart + start, this.block.hash, this.lineStart + this.line.text.length);
    this.stack.push(this.block);
  }
  /**
  Start a composite block. Should only be called from [block
  parser functions](#BlockParser.parse) that return null.
  */
  startComposite(type, start, value = 0) {
    this.startContext(this.parser.getNodeType(type), start, value);
  }
  /**
  @internal
  */
  addNode(block, from, to) {
    if (typeof block == "number")
      block = new Tree(this.parser.nodeSet.types[block], none, none, (to !== null && to !== void 0 ? to : this.prevLineEnd()) - from);
    this.block.addChild(block, from - this.block.from);
  }
  /**
  Add a block element. Can be called by [block
  parsers](#BlockParser.parse).
  */
  addElement(elt2) {
    this.block.addChild(elt2.toTree(this.parser.nodeSet), elt2.from - this.block.from);
  }
  /**
  Add a block element from a [leaf parser](#LeafBlockParser). This
  makes sure any extra composite block markup (such as blockquote
  markers) inside the block are also added to the syntax tree.
  */
  addLeafElement(leaf, elt2) {
    this.addNode(this.buffer.writeElements(injectMarks(elt2.children, leaf.marks), -elt2.from).finish(elt2.type, elt2.to - elt2.from), elt2.from);
  }
  /**
  @internal
  */
  finishContext() {
    let cx = this.stack.pop();
    let top = this.stack[this.stack.length - 1];
    top.addChild(cx.toTree(this.parser.nodeSet), cx.from - top.from);
    this.block = top;
  }
  finish() {
    while (this.stack.length > 1)
      this.finishContext();
    return this.addGaps(this.block.toTree(this.parser.nodeSet, this.lineStart));
  }
  addGaps(tree) {
    return this.ranges.length > 1 ? injectGaps(this.ranges, 0, tree.topNode, this.ranges[0].from, this.reusePlaceholders) : tree;
  }
  /**
  @internal
  */
  finishLeaf(leaf) {
    for (let parser2 of leaf.parsers)
      if (parser2.finish(this, leaf))
        return;
    let inline = injectMarks(this.parser.parseInline(leaf.content, leaf.start), leaf.marks);
    this.addNode(this.buffer.writeElements(inline, -leaf.start).finish(Type.Paragraph, leaf.content.length), leaf.start);
  }
  elt(type, from, to, children) {
    if (typeof type == "string")
      return elt(this.parser.getNodeType(type), from, to, children);
    return new TreeElement(type, from);
  }
  /**
  @internal
  */
  get buffer() {
    return new Buffer2(this.parser.nodeSet);
  }
};
function injectGaps(ranges, rangeI, tree, offset, dummies) {
  let rangeEnd = ranges[rangeI].to;
  let children = [], positions = [], start = tree.from + offset;
  function movePastNext(upto, inclusive) {
    while (inclusive ? upto >= rangeEnd : upto > rangeEnd) {
      let size2 = ranges[rangeI + 1].from - rangeEnd;
      offset += size2;
      upto += size2;
      rangeI++;
      rangeEnd = ranges[rangeI].to;
    }
  }
  for (let ch = tree.firstChild; ch; ch = ch.nextSibling) {
    movePastNext(ch.from + offset, true);
    let from = ch.from + offset, node, reuse = dummies.get(ch.tree);
    if (reuse) {
      node = reuse;
    } else if (ch.to + offset > rangeEnd) {
      node = injectGaps(ranges, rangeI, ch, offset, dummies);
      movePastNext(ch.to + offset, false);
    } else {
      node = ch.toTree();
    }
    children.push(node);
    positions.push(from - start);
  }
  movePastNext(tree.to + offset, false);
  return new Tree(tree.type, children, positions, tree.to + offset - start, tree.tree ? tree.tree.propValues : void 0);
}
var MarkdownParser = class _MarkdownParser extends Parser {
  /**
  @internal
  */
  constructor(nodeSet, blockParsers, leafBlockParsers, blockNames, endLeafBlock, skipContextMarkup, inlineParsers, inlineNames, wrappers) {
    super();
    this.nodeSet = nodeSet;
    this.blockParsers = blockParsers;
    this.leafBlockParsers = leafBlockParsers;
    this.blockNames = blockNames;
    this.endLeafBlock = endLeafBlock;
    this.skipContextMarkup = skipContextMarkup;
    this.inlineParsers = inlineParsers;
    this.inlineNames = inlineNames;
    this.wrappers = wrappers;
    this.nodeTypes = /* @__PURE__ */ Object.create(null);
    for (let t2 of nodeSet.types)
      this.nodeTypes[t2.name] = t2.id;
  }
  createParse(input, fragments, ranges) {
    let parse2 = new BlockContext(this, input, fragments, ranges);
    for (let w of this.wrappers)
      parse2 = w(parse2, input, fragments, ranges);
    return parse2;
  }
  /**
  Reconfigure the parser.
  */
  configure(spec) {
    let config = resolveConfig(spec);
    if (!config)
      return this;
    let { nodeSet, skipContextMarkup } = this;
    let blockParsers = this.blockParsers.slice(), leafBlockParsers = this.leafBlockParsers.slice(), blockNames = this.blockNames.slice(), inlineParsers = this.inlineParsers.slice(), inlineNames = this.inlineNames.slice(), endLeafBlock = this.endLeafBlock.slice(), wrappers = this.wrappers;
    if (nonEmpty(config.defineNodes)) {
      skipContextMarkup = Object.assign({}, skipContextMarkup);
      let nodeTypes2 = nodeSet.types.slice(), styles;
      for (let s of config.defineNodes) {
        let { name: name2, block, composite, style } = typeof s == "string" ? { name: s } : s;
        if (nodeTypes2.some((t2) => t2.name == name2))
          continue;
        if (composite)
          skipContextMarkup[nodeTypes2.length] = (bl, cx, line) => composite(cx, line, bl.value);
        let id2 = nodeTypes2.length;
        let group = composite ? ["Block", "BlockContext"] : !block ? void 0 : id2 >= Type.ATXHeading1 && id2 <= Type.SetextHeading2 ? ["Block", "LeafBlock", "Heading"] : ["Block", "LeafBlock"];
        nodeTypes2.push(NodeType.define({
          id: id2,
          name: name2,
          props: group && [[NodeProp.group, group]]
        }));
        if (style) {
          if (!styles)
            styles = {};
          if (Array.isArray(style) || style instanceof Tag)
            styles[name2] = style;
          else
            Object.assign(styles, style);
        }
      }
      nodeSet = new NodeSet(nodeTypes2);
      if (styles)
        nodeSet = nodeSet.extend(styleTags(styles));
    }
    if (nonEmpty(config.props))
      nodeSet = nodeSet.extend(...config.props);
    if (nonEmpty(config.remove)) {
      for (let rm of config.remove) {
        let block = this.blockNames.indexOf(rm), inline = this.inlineNames.indexOf(rm);
        if (block > -1)
          blockParsers[block] = leafBlockParsers[block] = void 0;
        if (inline > -1)
          inlineParsers[inline] = void 0;
      }
    }
    if (nonEmpty(config.parseBlock)) {
      for (let spec2 of config.parseBlock) {
        let found = blockNames.indexOf(spec2.name);
        if (found > -1) {
          blockParsers[found] = spec2.parse;
          leafBlockParsers[found] = spec2.leaf;
        } else {
          let pos = spec2.before ? findName(blockNames, spec2.before) : spec2.after ? findName(blockNames, spec2.after) + 1 : blockNames.length - 1;
          blockParsers.splice(pos, 0, spec2.parse);
          leafBlockParsers.splice(pos, 0, spec2.leaf);
          blockNames.splice(pos, 0, spec2.name);
        }
        if (spec2.endLeaf)
          endLeafBlock.push(spec2.endLeaf);
      }
    }
    if (nonEmpty(config.parseInline)) {
      for (let spec2 of config.parseInline) {
        let found = inlineNames.indexOf(spec2.name);
        if (found > -1) {
          inlineParsers[found] = spec2.parse;
        } else {
          let pos = spec2.before ? findName(inlineNames, spec2.before) : spec2.after ? findName(inlineNames, spec2.after) + 1 : inlineNames.length - 1;
          inlineParsers.splice(pos, 0, spec2.parse);
          inlineNames.splice(pos, 0, spec2.name);
        }
      }
    }
    if (config.wrap)
      wrappers = wrappers.concat(config.wrap);
    return new _MarkdownParser(nodeSet, blockParsers, leafBlockParsers, blockNames, endLeafBlock, skipContextMarkup, inlineParsers, inlineNames, wrappers);
  }
  /**
  @internal
  */
  getNodeType(name2) {
    let found = this.nodeTypes[name2];
    if (found == null)
      throw new RangeError(`Unknown node type '${name2}'`);
    return found;
  }
  /**
  Parse the given piece of inline text at the given offset,
  returning an array of [`Element`](#Element) objects representing
  the inline content.
  */
  parseInline(text, offset) {
    let cx = new InlineContext(this, text, offset);
    outer: for (let pos = offset; pos < cx.end; ) {
      let next = cx.char(pos);
      for (let token of this.inlineParsers)
        if (token) {
          let result = token(cx, next, pos);
          if (result >= 0) {
            pos = result;
            continue outer;
          }
        }
      pos++;
    }
    return cx.resolveMarkers(0);
  }
};
function nonEmpty(a) {
  return a != null && a.length > 0;
}
function resolveConfig(spec) {
  if (!Array.isArray(spec))
    return spec;
  if (spec.length == 0)
    return null;
  let conf = resolveConfig(spec[0]);
  if (spec.length == 1)
    return conf;
  let rest = resolveConfig(spec.slice(1));
  if (!rest || !conf)
    return conf || rest;
  let conc = (a, b) => (a || none).concat(b || none);
  let wrapA = conf.wrap, wrapB = rest.wrap;
  return {
    props: conc(conf.props, rest.props),
    defineNodes: conc(conf.defineNodes, rest.defineNodes),
    parseBlock: conc(conf.parseBlock, rest.parseBlock),
    parseInline: conc(conf.parseInline, rest.parseInline),
    remove: conc(conf.remove, rest.remove),
    wrap: !wrapA ? wrapB : !wrapB ? wrapA : (inner, input, fragments, ranges) => wrapA(wrapB(inner, input, fragments, ranges), input, fragments, ranges)
  };
}
function findName(names, name2) {
  let found = names.indexOf(name2);
  if (found < 0)
    throw new RangeError(`Position specified relative to unknown parser ${name2}`);
  return found;
}
var nodeTypes = [NodeType.none];
for (let i = 1, name2; name2 = Type[i]; i++) {
  nodeTypes[i] = NodeType.define({
    id: i,
    name: name2,
    props: i >= Type.Escape ? [] : [[NodeProp.group, i in DefaultSkipMarkup ? ["Block", "BlockContext"] : ["Block", "LeafBlock"]]],
    top: name2 == "Document"
  });
}
var none = [];
var Buffer2 = class {
  constructor(nodeSet) {
    this.nodeSet = nodeSet;
    this.content = [];
    this.nodes = [];
  }
  write(type, from, to, children = 0) {
    this.content.push(type, from, to, 4 + children * 4);
    return this;
  }
  writeElements(elts, offset = 0) {
    for (let e of elts)
      e.writeTo(this, offset);
    return this;
  }
  finish(type, length) {
    return Tree.build({
      buffer: this.content,
      nodeSet: this.nodeSet,
      reused: this.nodes,
      topID: type,
      length
    });
  }
};
var Element2 = class {
  /**
  @internal
  */
  constructor(type, from, to, children = none) {
    this.type = type;
    this.from = from;
    this.to = to;
    this.children = children;
  }
  /**
  @internal
  */
  writeTo(buf, offset) {
    let startOff = buf.content.length;
    buf.writeElements(this.children, offset);
    buf.content.push(this.type, this.from + offset, this.to + offset, buf.content.length + 4 - startOff);
  }
  /**
  @internal
  */
  toTree(nodeSet) {
    return new Buffer2(nodeSet).writeElements(this.children, -this.from).finish(this.type, this.to - this.from);
  }
};
var TreeElement = class {
  constructor(tree, from) {
    this.tree = tree;
    this.from = from;
  }
  get to() {
    return this.from + this.tree.length;
  }
  get type() {
    return this.tree.type.id;
  }
  get children() {
    return none;
  }
  writeTo(buf, offset) {
    buf.nodes.push(this.tree);
    buf.content.push(buf.nodes.length - 1, this.from + offset, this.to + offset, -1);
  }
  toTree() {
    return this.tree;
  }
};
function elt(type, from, to, children) {
  return new Element2(type, from, to, children);
}
var EmphasisUnderscore = { resolve: "Emphasis", mark: "EmphasisMark" };
var EmphasisAsterisk = { resolve: "Emphasis", mark: "EmphasisMark" };
var LinkStart = {};
var ImageStart = {};
var InlineDelimiter = class {
  constructor(type, from, to, side, size2 = to - from) {
    this.type = type;
    this.from = from;
    this.to = to;
    this.side = side;
    this.size = size2;
  }
};
var Escapable = "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~";
var Punctuation = /[!"#$%&'()*+,\-.\/:;<=>?@\[\\\]^_`{|}~\xA1\u2010-\u2027]/;
try {
  Punctuation = new RegExp("[\\p{S}|\\p{P}]", "u");
} catch (_) {
}
var DefaultInline = {
  Escape(cx, next, start) {
    if (next != 92 || start == cx.end - 1)
      return -1;
    let escaped = cx.char(start + 1);
    for (let i = 0; i < Escapable.length; i++)
      if (Escapable.charCodeAt(i) == escaped)
        return cx.append(elt(Type.Escape, start, start + 2));
    return -1;
  },
  Entity(cx, next, start) {
    if (next != 38)
      return -1;
    let m = /^(?:#\d+|#x[a-f\d]+|\w+);/i.exec(cx.slice(start + 1, start + 31));
    return m ? cx.append(elt(Type.Entity, start, start + 1 + m[0].length)) : -1;
  },
  InlineCode(cx, next, start) {
    if (next != 96 || start && cx.char(start - 1) == 96)
      return -1;
    let pos = start + 1;
    while (pos < cx.end && cx.char(pos) == 96)
      pos++;
    let size2 = pos - start, curSize = 0;
    for (; pos < cx.end; pos++) {
      if (cx.char(pos) == 96) {
        curSize++;
        if (curSize == size2 && cx.char(pos + 1) != 96)
          return cx.append(elt(Type.InlineCode, start, pos + 1, [
            elt(Type.CodeMark, start, start + size2),
            elt(Type.CodeMark, pos + 1 - size2, pos + 1)
          ]));
      } else {
        curSize = 0;
      }
    }
    return -1;
  },
  HTMLTag(cx, next, start) {
    if (next != 60 || start == cx.end - 1)
      return -1;
    let after = cx.slice(start + 1, cx.end);
    let url = /^(?:[a-z][-\w+.]+:[^\s>]+|[a-z\d.!#$%&'*+/=?^_`{|}~-]+@[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?)*)>/i.exec(after);
    if (url) {
      return cx.append(elt(Type.Autolink, start, start + 1 + url[0].length, [
        elt(Type.LinkMark, start, start + 1),
        // url[0] includes the closing bracket, so exclude it from this slice
        elt(Type.URL, start + 1, start + url[0].length),
        elt(Type.LinkMark, start + url[0].length, start + 1 + url[0].length)
      ]));
    }
    let comment2 = /^!--[^>](?:-[^-]|[^-])*?-->/i.exec(after);
    if (comment2)
      return cx.append(elt(Type.Comment, start, start + 1 + comment2[0].length));
    let procInst = /^\?[^]*?\?>/.exec(after);
    if (procInst)
      return cx.append(elt(Type.ProcessingInstruction, start, start + 1 + procInst[0].length));
    let m = /^(?:![A-Z][^]*?>|!\[CDATA\[[^]*?\]\]>|\/\s*[a-zA-Z][\w-]*\s*>|\s*[a-zA-Z][\w-]*(\s+[a-zA-Z:_][\w-.:]*(?:\s*=\s*(?:[^\s"'=<>`]+|'[^']*'|"[^"]*"))?)*\s*(\/\s*)?>)/.exec(after);
    if (!m)
      return -1;
    return cx.append(elt(Type.HTMLTag, start, start + 1 + m[0].length));
  },
  Emphasis(cx, next, start) {
    if (next != 95 && next != 42)
      return -1;
    let pos = start + 1;
    while (cx.char(pos) == next)
      pos++;
    let before = cx.slice(start - 1, start), after = cx.slice(pos, pos + 1);
    let pBefore = Punctuation.test(before), pAfter = Punctuation.test(after);
    let sBefore = /\s|^$/.test(before), sAfter = /\s|^$/.test(after);
    let leftFlanking = !sAfter && (!pAfter || sBefore || pBefore);
    let rightFlanking = !sBefore && (!pBefore || sAfter || pAfter);
    let canOpen = leftFlanking && (next == 42 || !rightFlanking || pBefore);
    let canClose = rightFlanking && (next == 42 || !leftFlanking || pAfter);
    return cx.append(new InlineDelimiter(next == 95 ? EmphasisUnderscore : EmphasisAsterisk, start, pos, (canOpen ? 1 : 0) | (canClose ? 2 : 0)));
  },
  HardBreak(cx, next, start) {
    if (next == 92 && cx.char(start + 1) == 10)
      return cx.append(elt(Type.HardBreak, start, start + 2));
    if (next == 32) {
      let pos = start + 1;
      while (cx.char(pos) == 32)
        pos++;
      if (cx.char(pos) == 10 && pos >= start + 2)
        return cx.append(elt(Type.HardBreak, start, pos + 1));
    }
    return -1;
  },
  Link(cx, next, start) {
    return next == 91 ? cx.append(new InlineDelimiter(
      LinkStart,
      start,
      start + 1,
      1
      /* Mark.Open */
    )) : -1;
  },
  Image(cx, next, start) {
    return next == 33 && cx.char(start + 1) == 91 ? cx.append(new InlineDelimiter(
      ImageStart,
      start,
      start + 2,
      1
      /* Mark.Open */
    )) : -1;
  },
  LinkEnd(cx, next, start) {
    if (next != 93)
      return -1;
    for (let i = cx.parts.length - 1; i >= 0; i--) {
      let part = cx.parts[i];
      if (part instanceof InlineDelimiter && (part.type == LinkStart || part.type == ImageStart)) {
        if (!part.side || cx.skipSpace(part.to) == start && !/[(\[]/.test(cx.slice(start + 1, start + 2))) {
          cx.parts[i] = null;
          return -1;
        }
        let content2 = cx.takeContent(i);
        let link = cx.parts[i] = finishLink(cx, content2, part.type == LinkStart ? Type.Link : Type.Image, part.from, start + 1);
        if (part.type == LinkStart)
          for (let j = 0; j < i; j++) {
            let p = cx.parts[j];
            if (p instanceof InlineDelimiter && p.type == LinkStart)
              p.side = 0;
          }
        return link.to;
      }
    }
    return -1;
  }
};
function finishLink(cx, content2, type, start, startPos) {
  let { text } = cx, next = cx.char(startPos), endPos = startPos;
  content2.unshift(elt(Type.LinkMark, start, start + (type == Type.Image ? 2 : 1)));
  content2.push(elt(Type.LinkMark, startPos - 1, startPos));
  if (next == 40) {
    let pos = cx.skipSpace(startPos + 1);
    let dest = parseURL(text, pos - cx.offset, cx.offset), title2;
    if (dest) {
      pos = cx.skipSpace(dest.to);
      if (pos != dest.to) {
        title2 = parseLinkTitle(text, pos - cx.offset, cx.offset);
        if (title2)
          pos = cx.skipSpace(title2.to);
      }
    }
    if (cx.char(pos) == 41) {
      content2.push(elt(Type.LinkMark, startPos, startPos + 1));
      endPos = pos + 1;
      if (dest)
        content2.push(dest);
      if (title2)
        content2.push(title2);
      content2.push(elt(Type.LinkMark, pos, endPos));
    }
  } else if (next == 91) {
    let label = parseLinkLabel(text, startPos - cx.offset, cx.offset, false);
    if (label) {
      content2.push(label);
      endPos = label.to;
    }
  }
  return elt(type, start, endPos, content2);
}
function parseURL(text, start, offset) {
  let next = text.charCodeAt(start);
  if (next == 60) {
    for (let pos = start + 1; pos < text.length; pos++) {
      let ch = text.charCodeAt(pos);
      if (ch == 62)
        return elt(Type.URL, start + offset, pos + 1 + offset);
      if (ch == 60 || ch == 10)
        return false;
    }
    return null;
  } else {
    let depth = 0, pos = start;
    for (let escaped = false; pos < text.length; pos++) {
      let ch = text.charCodeAt(pos);
      if (space(ch)) {
        break;
      } else if (escaped) {
        escaped = false;
      } else if (ch == 40) {
        depth++;
      } else if (ch == 41) {
        if (!depth)
          break;
        depth--;
      } else if (ch == 92) {
        escaped = true;
      }
    }
    return pos > start ? elt(Type.URL, start + offset, pos + offset) : pos == text.length ? null : false;
  }
}
function parseLinkTitle(text, start, offset) {
  let next = text.charCodeAt(start);
  if (next != 39 && next != 34 && next != 40)
    return false;
  let end = next == 40 ? 41 : next;
  for (let pos = start + 1, escaped = false; pos < text.length; pos++) {
    let ch = text.charCodeAt(pos);
    if (escaped)
      escaped = false;
    else if (ch == end)
      return elt(Type.LinkTitle, start + offset, pos + 1 + offset);
    else if (ch == 92)
      escaped = true;
  }
  return null;
}
function parseLinkLabel(text, start, offset, requireNonWS) {
  for (let escaped = false, pos = start + 1, end = Math.min(text.length, pos + 999); pos < end; pos++) {
    let ch = text.charCodeAt(pos);
    if (escaped)
      escaped = false;
    else if (ch == 93)
      return requireNonWS ? false : elt(Type.LinkLabel, start + offset, pos + 1 + offset);
    else {
      if (requireNonWS && !space(ch))
        requireNonWS = false;
      if (ch == 91)
        return false;
      else if (ch == 92)
        escaped = true;
    }
  }
  return null;
}
var InlineContext = class {
  /**
  @internal
  */
  constructor(parser2, text, offset) {
    this.parser = parser2;
    this.text = text;
    this.offset = offset;
    this.parts = [];
  }
  /**
  Get the character code at the given (document-relative)
  position.
  */
  char(pos) {
    return pos >= this.end ? -1 : this.text.charCodeAt(pos - this.offset);
  }
  /**
  The position of the end of this inline section.
  */
  get end() {
    return this.offset + this.text.length;
  }
  /**
  Get a substring of this inline section. Again uses
  document-relative positions.
  */
  slice(from, to) {
    return this.text.slice(from - this.offset, to - this.offset);
  }
  /**
  @internal
  */
  append(elt2) {
    this.parts.push(elt2);
    return elt2.to;
  }
  /**
  Add a [delimiter](#DelimiterType) at this given position. `open`
  and `close` indicate whether this delimiter is opening, closing,
  or both. Returns the end of the delimiter, for convenient
  returning from [parse functions](#InlineParser.parse).
  */
  addDelimiter(type, from, to, open, close) {
    return this.append(new InlineDelimiter(type, from, to, (open ? 1 : 0) | (close ? 2 : 0)));
  }
  /**
  Returns true when there is an unmatched link or image opening
  token before the current position.
  */
  get hasOpenLink() {
    for (let i = this.parts.length - 1; i >= 0; i--) {
      let part = this.parts[i];
      if (part instanceof InlineDelimiter && (part.type == LinkStart || part.type == ImageStart))
        return true;
    }
    return false;
  }
  /**
  Add an inline element. Returns the end of the element.
  */
  addElement(elt2) {
    return this.append(elt2);
  }
  /**
  Resolve markers between this.parts.length and from, wrapping matched markers in the
  appropriate node and updating the content of this.parts. @internal
  */
  resolveMarkers(from) {
    for (let i = from; i < this.parts.length; i++) {
      let close = this.parts[i];
      if (!(close instanceof InlineDelimiter && close.type.resolve && close.side & 2))
        continue;
      let emp = close.type == EmphasisUnderscore || close.type == EmphasisAsterisk;
      let closeSize = close.to - close.from;
      let open, j = i - 1;
      for (; j >= from; j--) {
        let part = this.parts[j];
        if (part instanceof InlineDelimiter && part.side & 1 && part.type == close.type && // Ignore emphasis delimiters where the character count doesn't match
        !(emp && (close.side & 1 || part.side & 2) && (part.size + close.size) % 3 == 0 && (part.size % 3 || close.size % 3))) {
          open = part;
          break;
        }
      }
      if (!open)
        continue;
      let type = close.type.resolve, content2 = [];
      let start = open.from, end = close.to;
      if (emp) {
        let size2 = Math.min(2, open.to - open.from, closeSize);
        start = open.to - size2;
        end = close.from + size2;
        type = size2 == 1 ? "Emphasis" : "StrongEmphasis";
      }
      if (open.type.mark)
        content2.push(this.elt(open.type.mark, start, open.to));
      for (let k = j + 1; k < i; k++) {
        if (this.parts[k] instanceof Element2)
          content2.push(this.parts[k]);
        this.parts[k] = null;
      }
      if (close.type.mark)
        content2.push(this.elt(close.type.mark, close.from, end));
      let element = this.elt(type, start, end, content2);
      this.parts[j] = emp && open.from != start ? new InlineDelimiter(open.type, open.from, start, open.side, open.size) : null;
      let keep = this.parts[i] = emp && close.to != end ? new InlineDelimiter(close.type, end, close.to, close.side, close.size) : null;
      if (keep)
        this.parts.splice(i, 0, element);
      else
        this.parts[i] = element;
    }
    let result = [];
    for (let i = from; i < this.parts.length; i++) {
      let part = this.parts[i];
      if (part instanceof Element2)
        result.push(part);
    }
    return result;
  }
  /**
  Find an opening delimiter of the given type. Returns `null` if
  no delimiter is found, or an index that can be passed to
  [`takeContent`](#InlineContext.takeContent) otherwise.
  */
  findOpeningDelimiter(type) {
    for (let i = this.parts.length - 1; i >= 0; i--) {
      let part = this.parts[i];
      if (part instanceof InlineDelimiter && part.type == type && part.side & 1)
        return i;
    }
    return null;
  }
  /**
  Remove all inline elements and delimiters starting from the
  given index (which you should get from
  [`findOpeningDelimiter`](#InlineContext.findOpeningDelimiter),
  resolve delimiters inside of them, and return them as an array
  of elements.
  */
  takeContent(startIndex) {
    let content2 = this.resolveMarkers(startIndex);
    this.parts.length = startIndex;
    return content2;
  }
  /**
  Return the delimiter at the given index. Mostly useful to get
  additional info out of a delimiter index returned by
  [`findOpeningDelimiter`](#InlineContext.findOpeningDelimiter).
  Returns null if there is no delimiter at this index.
  */
  getDelimiterAt(index) {
    let part = this.parts[index];
    return part instanceof InlineDelimiter ? part : null;
  }
  /**
  Skip space after the given (document) position, returning either
  the position of the next non-space character or the end of the
  section.
  */
  skipSpace(from) {
    return skipSpace(this.text, from - this.offset) + this.offset;
  }
  elt(type, from, to, children) {
    if (typeof type == "string")
      return elt(this.parser.getNodeType(type), from, to, children);
    return new TreeElement(type, from);
  }
};
InlineContext.linkStart = LinkStart;
InlineContext.imageStart = ImageStart;
InlineContext.emphasisAsterisk = EmphasisAsterisk;
InlineContext.emphasisUnderscore = EmphasisUnderscore;
function injectMarks(elements2, marks) {
  if (!marks.length)
    return elements2;
  if (!elements2.length)
    return marks;
  let elts = elements2.slice(), eI = 0;
  for (let mark of marks) {
    while (eI < elts.length && elts[eI].to < mark.to)
      eI++;
    if (eI < elts.length && elts[eI].from < mark.from) {
      let e = elts[eI];
      if (e instanceof Element2)
        elts[eI] = new Element2(e.type, e.from, e.to, injectMarks(e.children, [mark]));
    } else {
      elts.splice(eI++, 0, mark);
    }
  }
  return elts;
}
var NotLast = [Type.CodeBlock, Type.ListItem, Type.OrderedList, Type.BulletList];
var FragmentCursor = class {
  constructor(fragments, input) {
    this.fragments = fragments;
    this.input = input;
    this.i = 0;
    this.fragment = null;
    this.fragmentEnd = -1;
    this.cursor = null;
    if (fragments.length)
      this.fragment = fragments[this.i++];
  }
  nextFragment() {
    this.fragment = this.i < this.fragments.length ? this.fragments[this.i++] : null;
    this.cursor = null;
    this.fragmentEnd = -1;
  }
  moveTo(pos, lineStart) {
    while (this.fragment && this.fragment.to <= pos)
      this.nextFragment();
    if (!this.fragment || this.fragment.from > (pos ? pos - 1 : 0))
      return false;
    if (this.fragmentEnd < 0) {
      let end = this.fragment.to;
      while (end > 0 && this.input.read(end - 1, end) != "\n")
        end--;
      this.fragmentEnd = end ? end - 1 : 0;
    }
    let c = this.cursor;
    if (!c) {
      c = this.cursor = this.fragment.tree.cursor();
      c.firstChild();
    }
    let rPos = pos + this.fragment.offset;
    while (c.to <= rPos)
      if (!c.parent())
        return false;
    for (; ; ) {
      if (c.from >= rPos)
        return this.fragment.from <= lineStart;
      if (!c.childAfter(rPos))
        return false;
    }
  }
  matches(hash2) {
    let tree = this.cursor.tree;
    return tree && tree.prop(NodeProp.contextHash) == hash2;
  }
  takeNodes(cx) {
    let cur = this.cursor, off = this.fragment.offset, fragEnd = this.fragmentEnd - (this.fragment.openEnd ? 1 : 0);
    let start = cx.absoluteLineStart, end = start, blockI = cx.block.children.length;
    let prevEnd = end, prevI = blockI;
    for (; ; ) {
      if (cur.to - off > fragEnd || cur.to - off > cx.to) {
        if (cur.type.isAnonymous && cur.firstChild())
          continue;
        break;
      }
      let pos = toRelative(cur.from - off, cx.ranges);
      if (cur.to - off <= cx.ranges[cx.rangeI].to) {
        cx.addNode(cur.tree, pos);
      } else {
        let dummy = new Tree(cx.parser.nodeSet.types[Type.Paragraph], [], [], 0, cx.block.hashProp);
        cx.reusePlaceholders.set(dummy, cur.tree);
        cx.addNode(dummy, pos);
      }
      if (cur.type.is("Block")) {
        if (NotLast.indexOf(cur.type.id) < 0) {
          end = cur.to - off;
          blockI = cx.block.children.length;
        } else {
          end = prevEnd;
          blockI = prevI;
        }
        prevEnd = cur.to - off;
        prevI = cx.block.children.length;
      }
      if (!cur.nextSibling())
        break;
    }
    while (cx.block.children.length > blockI) {
      cx.block.children.pop();
      cx.block.positions.pop();
    }
    return end - start;
  }
};
function toRelative(abs, ranges) {
  let pos = abs;
  for (let i = 1; i < ranges.length; i++) {
    let gapFrom = ranges[i - 1].to, gapTo = ranges[i].from;
    if (gapFrom < abs)
      pos -= gapTo - gapFrom;
  }
  return pos;
}
var markdownHighlighting = styleTags({
  "Blockquote/...": tags.quote,
  HorizontalRule: tags.contentSeparator,
  "ATXHeading1/... SetextHeading1/...": tags.heading1,
  "ATXHeading2/... SetextHeading2/...": tags.heading2,
  "ATXHeading3/...": tags.heading3,
  "ATXHeading4/...": tags.heading4,
  "ATXHeading5/...": tags.heading5,
  "ATXHeading6/...": tags.heading6,
  "Comment CommentBlock": tags.comment,
  Escape: tags.escape,
  Entity: tags.character,
  "Emphasis/...": tags.emphasis,
  "StrongEmphasis/...": tags.strong,
  "Link/... Image/...": tags.link,
  "OrderedList/... BulletList/...": tags.list,
  "BlockQuote/...": tags.quote,
  "InlineCode CodeText": tags.monospace,
  "URL Autolink": tags.url,
  "HeaderMark HardBreak QuoteMark ListMark LinkMark EmphasisMark CodeMark": tags.processingInstruction,
  "CodeInfo LinkLabel": tags.labelName,
  LinkTitle: tags.string,
  Paragraph: tags.content
});
var parser = new MarkdownParser(new NodeSet(nodeTypes).extend(markdownHighlighting), Object.keys(DefaultBlockParsers).map((n) => DefaultBlockParsers[n]), Object.keys(DefaultBlockParsers).map((n) => DefaultLeafBlocks[n]), Object.keys(DefaultBlockParsers), DefaultEndLeaf, DefaultSkipMarkup, Object.keys(DefaultInline).map((n) => DefaultInline[n]), Object.keys(DefaultInline), []);
var StrikethroughDelim = { resolve: "Strikethrough", mark: "StrikethroughMark" };
var Strikethrough = {
  defineNodes: [{
    name: "Strikethrough",
    style: { "Strikethrough/...": tags.strikethrough }
  }, {
    name: "StrikethroughMark",
    style: tags.processingInstruction
  }],
  parseInline: [{
    name: "Strikethrough",
    parse(cx, next, pos) {
      if (next != 126 || cx.char(pos + 1) != 126 || cx.char(pos + 2) == 126)
        return -1;
      let before = cx.slice(pos - 1, pos), after = cx.slice(pos + 2, pos + 3);
      let sBefore = /\s|^$/.test(before), sAfter = /\s|^$/.test(after);
      let pBefore = Punctuation.test(before), pAfter = Punctuation.test(after);
      return cx.addDelimiter(StrikethroughDelim, pos, pos + 2, !sAfter && (!pAfter || sBefore || pBefore), !sBefore && (!pBefore || sAfter || pAfter));
    },
    after: "Emphasis"
  }]
};
function parseRow(cx, line, startI = 0, elts, offset = 0) {
  let count = 0, first = true, cellStart = -1, cellEnd = -1, esc = false;
  let parseCell = () => {
    elts.push(cx.elt("TableCell", offset + cellStart, offset + cellEnd, cx.parser.parseInline(line.slice(cellStart, cellEnd), offset + cellStart)));
  };
  for (let i = startI; i < line.length; i++) {
    let next = line.charCodeAt(i);
    if (next == 124 && !esc) {
      if (!first || cellStart > -1)
        count++;
      first = false;
      if (elts) {
        if (cellStart > -1)
          parseCell();
        elts.push(cx.elt("TableDelimiter", i + offset, i + offset + 1));
      }
      cellStart = cellEnd = -1;
    } else if (esc || next != 32 && next != 9) {
      if (cellStart < 0)
        cellStart = i;
      cellEnd = i + 1;
    }
    esc = !esc && next == 92;
  }
  if (cellStart > -1) {
    count++;
    if (elts)
      parseCell();
  }
  return count;
}
function hasPipe(str, start) {
  for (let i = start; i < str.length; i++) {
    let next = str.charCodeAt(i);
    if (next == 124)
      return true;
    if (next == 92)
      i++;
  }
  return false;
}
var delimiterLine = /^[>\s]*\|?(\s*:?-+:?\s*\|)+(\s*:?-+:?\s*)?$/;
var TableParser = class {
  constructor() {
    this.rows = null;
  }
  nextLine(cx, line, leaf) {
    if (this.rows == null) {
      this.rows = false;
      let lineText;
      if ((line.next == 45 || line.next == 58 || line.next == 124) && delimiterLine.test(lineText = line.text.slice(line.pos))) {
        let firstRow = [], firstCount = parseRow(cx, leaf.content, 0, firstRow, leaf.start);
        if (firstCount == parseRow(cx, lineText, 0))
          this.rows = [
            cx.elt("TableHeader", leaf.start, leaf.start + leaf.content.length, firstRow),
            cx.elt("TableDelimiter", cx.lineStart + line.pos, cx.lineStart + line.text.length)
          ];
      }
    } else if (this.rows) {
      let content2 = [];
      parseRow(cx, line.text, line.pos, content2, cx.lineStart);
      this.rows.push(cx.elt("TableRow", cx.lineStart + line.pos, cx.lineStart + line.text.length, content2));
    }
    return false;
  }
  finish(cx, leaf) {
    if (!this.rows)
      return false;
    cx.addLeafElement(leaf, cx.elt("Table", leaf.start, leaf.start + leaf.content.length, this.rows));
    return true;
  }
};
var Table = {
  defineNodes: [
    { name: "Table", block: true },
    { name: "TableHeader", style: { "TableHeader/...": tags.heading } },
    "TableRow",
    { name: "TableCell", style: tags.content },
    { name: "TableDelimiter", style: tags.processingInstruction }
  ],
  parseBlock: [{
    name: "Table",
    leaf(_, leaf) {
      return hasPipe(leaf.content, 0) ? new TableParser() : null;
    },
    endLeaf(cx, line, leaf) {
      if (leaf.parsers.some((p) => p instanceof TableParser) || !hasPipe(line.text, line.basePos))
        return false;
      let next = cx.peekLine();
      return delimiterLine.test(next) && parseRow(cx, line.text, line.basePos) == parseRow(cx, next, line.basePos);
    },
    before: "SetextHeading"
  }]
};
var TaskParser = class {
  nextLine() {
    return false;
  }
  finish(cx, leaf) {
    cx.addLeafElement(leaf, cx.elt("Task", leaf.start, leaf.start + leaf.content.length, [
      cx.elt("TaskMarker", leaf.start, leaf.start + 3),
      ...cx.parser.parseInline(leaf.content.slice(3), leaf.start + 3)
    ]));
    return true;
  }
};
var TaskList = {
  defineNodes: [
    { name: "Task", block: true, style: tags.list },
    { name: "TaskMarker", style: tags.atom }
  ],
  parseBlock: [{
    name: "TaskList",
    leaf(cx, leaf) {
      return /^\[[ xX]\][ \t]/.test(leaf.content) && cx.parentType().name == "ListItem" ? new TaskParser() : null;
    },
    after: "SetextHeading"
  }]
};
function parseSubSuper(ch, node, mark) {
  return (cx, next, pos) => {
    if (next != ch || cx.char(pos + 1) == ch)
      return -1;
    let elts = [cx.elt(mark, pos, pos + 1)];
    for (let i = pos + 1; i < cx.end; i++) {
      let next2 = cx.char(i);
      if (next2 == ch)
        return cx.addElement(cx.elt(node, pos, i + 1, elts.concat(cx.elt(mark, i, i + 1))));
      if (next2 == 92)
        elts.push(cx.elt("Escape", i, i++ + 2));
      if (space(next2))
        break;
    }
    return -1;
  };
}
var Superscript = {
  defineNodes: [
    { name: "Superscript", style: tags.special(tags.content) },
    { name: "SuperscriptMark", style: tags.processingInstruction }
  ],
  parseInline: [{
    name: "Superscript",
    parse: parseSubSuper(94, "Superscript", "SuperscriptMark")
  }]
};
var Subscript = {
  defineNodes: [
    { name: "Subscript", style: tags.special(tags.content) },
    { name: "SubscriptMark", style: tags.processingInstruction }
  ],
  parseInline: [{
    name: "Subscript",
    parse: parseSubSuper(126, "Subscript", "SubscriptMark")
  }]
};
var Emoji = {
  defineNodes: [{ name: "Emoji", style: tags.character }],
  parseInline: [{
    name: "Emoji",
    parse(cx, next, pos) {
      let match;
      if (next != 58 || !(match = /^[a-zA-Z_0-9]+:/.exec(cx.slice(pos + 1, cx.end))))
        return -1;
      return cx.addElement(cx.elt("Emoji", pos, pos + 1 + match[0].length));
    }
  }]
};

// node_modules/entities/dist/esm/generated/decode-data-html.js
var htmlDecodeTree = /* @__PURE__ */ new Uint16Array(
  // prettier-ignore
  /* @__PURE__ */ '\u1D41<\xD5\u0131\u028A\u049D\u057B\u05D0\u0675\u06DE\u07A2\u07D6\u080F\u0A4A\u0A91\u0DA1\u0E6D\u0F09\u0F26\u10CA\u1228\u12E1\u1415\u149D\u14C3\u14DF\u1525\0\0\0\0\0\0\u156B\u16CD\u198D\u1C12\u1DDD\u1F7E\u2060\u21B0\u228D\u23C0\u23FB\u2442\u2824\u2912\u2D08\u2E48\u2FCE\u3016\u32BA\u3639\u37AC\u38FE\u3A28\u3A71\u3AE0\u3B2E\u0800EMabcfglmnoprstu\\bfms\x7F\x84\x8B\x90\x95\x98\xA6\xB3\xB9\xC8\xCFlig\u803B\xC6\u40C6P\u803B&\u4026cute\u803B\xC1\u40C1reve;\u4102\u0100iyx}rc\u803B\xC2\u40C2;\u4410r;\uC000\u{1D504}rave\u803B\xC0\u40C0pha;\u4391acr;\u4100d;\u6A53\u0100gp\x9D\xA1on;\u4104f;\uC000\u{1D538}plyFunction;\u6061ing\u803B\xC5\u40C5\u0100cs\xBE\xC3r;\uC000\u{1D49C}ign;\u6254ilde\u803B\xC3\u40C3ml\u803B\xC4\u40C4\u0400aceforsu\xE5\xFB\xFE\u0117\u011C\u0122\u0127\u012A\u0100cr\xEA\xF2kslash;\u6216\u0176\xF6\xF8;\u6AE7ed;\u6306y;\u4411\u0180crt\u0105\u010B\u0114ause;\u6235noullis;\u612Ca;\u4392r;\uC000\u{1D505}pf;\uC000\u{1D539}eve;\u42D8c\xF2\u0113mpeq;\u624E\u0700HOacdefhilorsu\u014D\u0151\u0156\u0180\u019E\u01A2\u01B5\u01B7\u01BA\u01DC\u0215\u0273\u0278\u027Ecy;\u4427PY\u803B\xA9\u40A9\u0180cpy\u015D\u0162\u017Aute;\u4106\u0100;i\u0167\u0168\u62D2talDifferentialD;\u6145leys;\u612D\u0200aeio\u0189\u018E\u0194\u0198ron;\u410Cdil\u803B\xC7\u40C7rc;\u4108nint;\u6230ot;\u410A\u0100dn\u01A7\u01ADilla;\u40B8terDot;\u40B7\xF2\u017Fi;\u43A7rcle\u0200DMPT\u01C7\u01CB\u01D1\u01D6ot;\u6299inus;\u6296lus;\u6295imes;\u6297o\u0100cs\u01E2\u01F8kwiseContourIntegral;\u6232eCurly\u0100DQ\u0203\u020FoubleQuote;\u601Duote;\u6019\u0200lnpu\u021E\u0228\u0247\u0255on\u0100;e\u0225\u0226\u6237;\u6A74\u0180git\u022F\u0236\u023Aruent;\u6261nt;\u622FourIntegral;\u622E\u0100fr\u024C\u024E;\u6102oduct;\u6210nterClockwiseContourIntegral;\u6233oss;\u6A2Fcr;\uC000\u{1D49E}p\u0100;C\u0284\u0285\u62D3ap;\u624D\u0580DJSZacefios\u02A0\u02AC\u02B0\u02B4\u02B8\u02CB\u02D7\u02E1\u02E6\u0333\u048D\u0100;o\u0179\u02A5trahd;\u6911cy;\u4402cy;\u4405cy;\u440F\u0180grs\u02BF\u02C4\u02C7ger;\u6021r;\u61A1hv;\u6AE4\u0100ay\u02D0\u02D5ron;\u410E;\u4414l\u0100;t\u02DD\u02DE\u6207a;\u4394r;\uC000\u{1D507}\u0100af\u02EB\u0327\u0100cm\u02F0\u0322ritical\u0200ADGT\u0300\u0306\u0316\u031Ccute;\u40B4o\u0174\u030B\u030D;\u42D9bleAcute;\u42DDrave;\u4060ilde;\u42DCond;\u62C4ferentialD;\u6146\u0470\u033D\0\0\0\u0342\u0354\0\u0405f;\uC000\u{1D53B}\u0180;DE\u0348\u0349\u034D\u40A8ot;\u60DCqual;\u6250ble\u0300CDLRUV\u0363\u0372\u0382\u03CF\u03E2\u03F8ontourIntegra\xEC\u0239o\u0274\u0379\0\0\u037B\xBB\u0349nArrow;\u61D3\u0100eo\u0387\u03A4ft\u0180ART\u0390\u0396\u03A1rrow;\u61D0ightArrow;\u61D4e\xE5\u02CAng\u0100LR\u03AB\u03C4eft\u0100AR\u03B3\u03B9rrow;\u67F8ightArrow;\u67FAightArrow;\u67F9ight\u0100AT\u03D8\u03DErrow;\u61D2ee;\u62A8p\u0241\u03E9\0\0\u03EFrrow;\u61D1ownArrow;\u61D5erticalBar;\u6225n\u0300ABLRTa\u0412\u042A\u0430\u045E\u047F\u037Crrow\u0180;BU\u041D\u041E\u0422\u6193ar;\u6913pArrow;\u61F5reve;\u4311eft\u02D2\u043A\0\u0446\0\u0450ightVector;\u6950eeVector;\u695Eector\u0100;B\u0459\u045A\u61BDar;\u6956ight\u01D4\u0467\0\u0471eeVector;\u695Fector\u0100;B\u047A\u047B\u61C1ar;\u6957ee\u0100;A\u0486\u0487\u62A4rrow;\u61A7\u0100ct\u0492\u0497r;\uC000\u{1D49F}rok;\u4110\u0800NTacdfglmopqstux\u04BD\u04C0\u04C4\u04CB\u04DE\u04E2\u04E7\u04EE\u04F5\u0521\u052F\u0536\u0552\u055D\u0560\u0565G;\u414AH\u803B\xD0\u40D0cute\u803B\xC9\u40C9\u0180aiy\u04D2\u04D7\u04DCron;\u411Arc\u803B\xCA\u40CA;\u442Dot;\u4116r;\uC000\u{1D508}rave\u803B\xC8\u40C8ement;\u6208\u0100ap\u04FA\u04FEcr;\u4112ty\u0253\u0506\0\0\u0512mallSquare;\u65FBerySmallSquare;\u65AB\u0100gp\u0526\u052Aon;\u4118f;\uC000\u{1D53C}silon;\u4395u\u0100ai\u053C\u0549l\u0100;T\u0542\u0543\u6A75ilde;\u6242librium;\u61CC\u0100ci\u0557\u055Ar;\u6130m;\u6A73a;\u4397ml\u803B\xCB\u40CB\u0100ip\u056A\u056Fsts;\u6203onentialE;\u6147\u0280cfios\u0585\u0588\u058D\u05B2\u05CCy;\u4424r;\uC000\u{1D509}lled\u0253\u0597\0\0\u05A3mallSquare;\u65FCerySmallSquare;\u65AA\u0370\u05BA\0\u05BF\0\0\u05C4f;\uC000\u{1D53D}All;\u6200riertrf;\u6131c\xF2\u05CB\u0600JTabcdfgorst\u05E8\u05EC\u05EF\u05FA\u0600\u0612\u0616\u061B\u061D\u0623\u066C\u0672cy;\u4403\u803B>\u403Emma\u0100;d\u05F7\u05F8\u4393;\u43DCreve;\u411E\u0180eiy\u0607\u060C\u0610dil;\u4122rc;\u411C;\u4413ot;\u4120r;\uC000\u{1D50A};\u62D9pf;\uC000\u{1D53E}eater\u0300EFGLST\u0635\u0644\u064E\u0656\u065B\u0666qual\u0100;L\u063E\u063F\u6265ess;\u62DBullEqual;\u6267reater;\u6AA2ess;\u6277lantEqual;\u6A7Eilde;\u6273cr;\uC000\u{1D4A2};\u626B\u0400Aacfiosu\u0685\u068B\u0696\u069B\u069E\u06AA\u06BE\u06CARDcy;\u442A\u0100ct\u0690\u0694ek;\u42C7;\u405Eirc;\u4124r;\u610ClbertSpace;\u610B\u01F0\u06AF\0\u06B2f;\u610DizontalLine;\u6500\u0100ct\u06C3\u06C5\xF2\u06A9rok;\u4126mp\u0144\u06D0\u06D8ownHum\xF0\u012Fqual;\u624F\u0700EJOacdfgmnostu\u06FA\u06FE\u0703\u0707\u070E\u071A\u071E\u0721\u0728\u0744\u0778\u078B\u078F\u0795cy;\u4415lig;\u4132cy;\u4401cute\u803B\xCD\u40CD\u0100iy\u0713\u0718rc\u803B\xCE\u40CE;\u4418ot;\u4130r;\u6111rave\u803B\xCC\u40CC\u0180;ap\u0720\u072F\u073F\u0100cg\u0734\u0737r;\u412AinaryI;\u6148lie\xF3\u03DD\u01F4\u0749\0\u0762\u0100;e\u074D\u074E\u622C\u0100gr\u0753\u0758ral;\u622Bsection;\u62C2isible\u0100CT\u076C\u0772omma;\u6063imes;\u6062\u0180gpt\u077F\u0783\u0788on;\u412Ef;\uC000\u{1D540}a;\u4399cr;\u6110ilde;\u4128\u01EB\u079A\0\u079Ecy;\u4406l\u803B\xCF\u40CF\u0280cfosu\u07AC\u07B7\u07BC\u07C2\u07D0\u0100iy\u07B1\u07B5rc;\u4134;\u4419r;\uC000\u{1D50D}pf;\uC000\u{1D541}\u01E3\u07C7\0\u07CCr;\uC000\u{1D4A5}rcy;\u4408kcy;\u4404\u0380HJacfos\u07E4\u07E8\u07EC\u07F1\u07FD\u0802\u0808cy;\u4425cy;\u440Cppa;\u439A\u0100ey\u07F6\u07FBdil;\u4136;\u441Ar;\uC000\u{1D50E}pf;\uC000\u{1D542}cr;\uC000\u{1D4A6}\u0580JTaceflmost\u0825\u0829\u082C\u0850\u0863\u09B3\u09B8\u09C7\u09CD\u0A37\u0A47cy;\u4409\u803B<\u403C\u0280cmnpr\u0837\u083C\u0841\u0844\u084Dute;\u4139bda;\u439Bg;\u67EAlacetrf;\u6112r;\u619E\u0180aey\u0857\u085C\u0861ron;\u413Ddil;\u413B;\u441B\u0100fs\u0868\u0970t\u0500ACDFRTUVar\u087E\u08A9\u08B1\u08E0\u08E6\u08FC\u092F\u095B\u0390\u096A\u0100nr\u0883\u088FgleBracket;\u67E8row\u0180;BR\u0899\u089A\u089E\u6190ar;\u61E4ightArrow;\u61C6eiling;\u6308o\u01F5\u08B7\0\u08C3bleBracket;\u67E6n\u01D4\u08C8\0\u08D2eeVector;\u6961ector\u0100;B\u08DB\u08DC\u61C3ar;\u6959loor;\u630Aight\u0100AV\u08EF\u08F5rrow;\u6194ector;\u694E\u0100er\u0901\u0917e\u0180;AV\u0909\u090A\u0910\u62A3rrow;\u61A4ector;\u695Aiangle\u0180;BE\u0924\u0925\u0929\u62B2ar;\u69CFqual;\u62B4p\u0180DTV\u0937\u0942\u094CownVector;\u6951eeVector;\u6960ector\u0100;B\u0956\u0957\u61BFar;\u6958ector\u0100;B\u0965\u0966\u61BCar;\u6952ight\xE1\u039Cs\u0300EFGLST\u097E\u098B\u0995\u099D\u09A2\u09ADqualGreater;\u62DAullEqual;\u6266reater;\u6276ess;\u6AA1lantEqual;\u6A7Dilde;\u6272r;\uC000\u{1D50F}\u0100;e\u09BD\u09BE\u62D8ftarrow;\u61DAidot;\u413F\u0180npw\u09D4\u0A16\u0A1Bg\u0200LRlr\u09DE\u09F7\u0A02\u0A10eft\u0100AR\u09E6\u09ECrrow;\u67F5ightArrow;\u67F7ightArrow;\u67F6eft\u0100ar\u03B3\u0A0Aight\xE1\u03BFight\xE1\u03CAf;\uC000\u{1D543}er\u0100LR\u0A22\u0A2CeftArrow;\u6199ightArrow;\u6198\u0180cht\u0A3E\u0A40\u0A42\xF2\u084C;\u61B0rok;\u4141;\u626A\u0400acefiosu\u0A5A\u0A5D\u0A60\u0A77\u0A7C\u0A85\u0A8B\u0A8Ep;\u6905y;\u441C\u0100dl\u0A65\u0A6FiumSpace;\u605Flintrf;\u6133r;\uC000\u{1D510}nusPlus;\u6213pf;\uC000\u{1D544}c\xF2\u0A76;\u439C\u0480Jacefostu\u0AA3\u0AA7\u0AAD\u0AC0\u0B14\u0B19\u0D91\u0D97\u0D9Ecy;\u440Acute;\u4143\u0180aey\u0AB4\u0AB9\u0ABEron;\u4147dil;\u4145;\u441D\u0180gsw\u0AC7\u0AF0\u0B0Eative\u0180MTV\u0AD3\u0ADF\u0AE8ediumSpace;\u600Bhi\u0100cn\u0AE6\u0AD8\xEB\u0AD9eryThi\xEE\u0AD9ted\u0100GL\u0AF8\u0B06reaterGreate\xF2\u0673essLes\xF3\u0A48Line;\u400Ar;\uC000\u{1D511}\u0200Bnpt\u0B22\u0B28\u0B37\u0B3Areak;\u6060BreakingSpace;\u40A0f;\u6115\u0680;CDEGHLNPRSTV\u0B55\u0B56\u0B6A\u0B7C\u0BA1\u0BEB\u0C04\u0C5E\u0C84\u0CA6\u0CD8\u0D61\u0D85\u6AEC\u0100ou\u0B5B\u0B64ngruent;\u6262pCap;\u626DoubleVerticalBar;\u6226\u0180lqx\u0B83\u0B8A\u0B9Bement;\u6209ual\u0100;T\u0B92\u0B93\u6260ilde;\uC000\u2242\u0338ists;\u6204reater\u0380;EFGLST\u0BB6\u0BB7\u0BBD\u0BC9\u0BD3\u0BD8\u0BE5\u626Fqual;\u6271ullEqual;\uC000\u2267\u0338reater;\uC000\u226B\u0338ess;\u6279lantEqual;\uC000\u2A7E\u0338ilde;\u6275ump\u0144\u0BF2\u0BFDownHump;\uC000\u224E\u0338qual;\uC000\u224F\u0338e\u0100fs\u0C0A\u0C27tTriangle\u0180;BE\u0C1A\u0C1B\u0C21\u62EAar;\uC000\u29CF\u0338qual;\u62ECs\u0300;EGLST\u0C35\u0C36\u0C3C\u0C44\u0C4B\u0C58\u626Equal;\u6270reater;\u6278ess;\uC000\u226A\u0338lantEqual;\uC000\u2A7D\u0338ilde;\u6274ested\u0100GL\u0C68\u0C79reaterGreater;\uC000\u2AA2\u0338essLess;\uC000\u2AA1\u0338recedes\u0180;ES\u0C92\u0C93\u0C9B\u6280qual;\uC000\u2AAF\u0338lantEqual;\u62E0\u0100ei\u0CAB\u0CB9verseElement;\u620CghtTriangle\u0180;BE\u0CCB\u0CCC\u0CD2\u62EBar;\uC000\u29D0\u0338qual;\u62ED\u0100qu\u0CDD\u0D0CuareSu\u0100bp\u0CE8\u0CF9set\u0100;E\u0CF0\u0CF3\uC000\u228F\u0338qual;\u62E2erset\u0100;E\u0D03\u0D06\uC000\u2290\u0338qual;\u62E3\u0180bcp\u0D13\u0D24\u0D4Eset\u0100;E\u0D1B\u0D1E\uC000\u2282\u20D2qual;\u6288ceeds\u0200;EST\u0D32\u0D33\u0D3B\u0D46\u6281qual;\uC000\u2AB0\u0338lantEqual;\u62E1ilde;\uC000\u227F\u0338erset\u0100;E\u0D58\u0D5B\uC000\u2283\u20D2qual;\u6289ilde\u0200;EFT\u0D6E\u0D6F\u0D75\u0D7F\u6241qual;\u6244ullEqual;\u6247ilde;\u6249erticalBar;\u6224cr;\uC000\u{1D4A9}ilde\u803B\xD1\u40D1;\u439D\u0700Eacdfgmoprstuv\u0DBD\u0DC2\u0DC9\u0DD5\u0DDB\u0DE0\u0DE7\u0DFC\u0E02\u0E20\u0E22\u0E32\u0E3F\u0E44lig;\u4152cute\u803B\xD3\u40D3\u0100iy\u0DCE\u0DD3rc\u803B\xD4\u40D4;\u441Eblac;\u4150r;\uC000\u{1D512}rave\u803B\xD2\u40D2\u0180aei\u0DEE\u0DF2\u0DF6cr;\u414Cga;\u43A9cron;\u439Fpf;\uC000\u{1D546}enCurly\u0100DQ\u0E0E\u0E1AoubleQuote;\u601Cuote;\u6018;\u6A54\u0100cl\u0E27\u0E2Cr;\uC000\u{1D4AA}ash\u803B\xD8\u40D8i\u016C\u0E37\u0E3Cde\u803B\xD5\u40D5es;\u6A37ml\u803B\xD6\u40D6er\u0100BP\u0E4B\u0E60\u0100ar\u0E50\u0E53r;\u603Eac\u0100ek\u0E5A\u0E5C;\u63DEet;\u63B4arenthesis;\u63DC\u0480acfhilors\u0E7F\u0E87\u0E8A\u0E8F\u0E92\u0E94\u0E9D\u0EB0\u0EFCrtialD;\u6202y;\u441Fr;\uC000\u{1D513}i;\u43A6;\u43A0usMinus;\u40B1\u0100ip\u0EA2\u0EADncareplan\xE5\u069Df;\u6119\u0200;eio\u0EB9\u0EBA\u0EE0\u0EE4\u6ABBcedes\u0200;EST\u0EC8\u0EC9\u0ECF\u0EDA\u627Aqual;\u6AAFlantEqual;\u627Cilde;\u627Eme;\u6033\u0100dp\u0EE9\u0EEEuct;\u620Fortion\u0100;a\u0225\u0EF9l;\u621D\u0100ci\u0F01\u0F06r;\uC000\u{1D4AB};\u43A8\u0200Ufos\u0F11\u0F16\u0F1B\u0F1FOT\u803B"\u4022r;\uC000\u{1D514}pf;\u611Acr;\uC000\u{1D4AC}\u0600BEacefhiorsu\u0F3E\u0F43\u0F47\u0F60\u0F73\u0FA7\u0FAA\u0FAD\u1096\u10A9\u10B4\u10BEarr;\u6910G\u803B\xAE\u40AE\u0180cnr\u0F4E\u0F53\u0F56ute;\u4154g;\u67EBr\u0100;t\u0F5C\u0F5D\u61A0l;\u6916\u0180aey\u0F67\u0F6C\u0F71ron;\u4158dil;\u4156;\u4420\u0100;v\u0F78\u0F79\u611Cerse\u0100EU\u0F82\u0F99\u0100lq\u0F87\u0F8Eement;\u620Builibrium;\u61CBpEquilibrium;\u696Fr\xBB\u0F79o;\u43A1ght\u0400ACDFTUVa\u0FC1\u0FEB\u0FF3\u1022\u1028\u105B\u1087\u03D8\u0100nr\u0FC6\u0FD2gleBracket;\u67E9row\u0180;BL\u0FDC\u0FDD\u0FE1\u6192ar;\u61E5eftArrow;\u61C4eiling;\u6309o\u01F5\u0FF9\0\u1005bleBracket;\u67E7n\u01D4\u100A\0\u1014eeVector;\u695Dector\u0100;B\u101D\u101E\u61C2ar;\u6955loor;\u630B\u0100er\u102D\u1043e\u0180;AV\u1035\u1036\u103C\u62A2rrow;\u61A6ector;\u695Biangle\u0180;BE\u1050\u1051\u1055\u62B3ar;\u69D0qual;\u62B5p\u0180DTV\u1063\u106E\u1078ownVector;\u694FeeVector;\u695Cector\u0100;B\u1082\u1083\u61BEar;\u6954ector\u0100;B\u1091\u1092\u61C0ar;\u6953\u0100pu\u109B\u109Ef;\u611DndImplies;\u6970ightarrow;\u61DB\u0100ch\u10B9\u10BCr;\u611B;\u61B1leDelayed;\u69F4\u0680HOacfhimoqstu\u10E4\u10F1\u10F7\u10FD\u1119\u111E\u1151\u1156\u1161\u1167\u11B5\u11BB\u11BF\u0100Cc\u10E9\u10EEHcy;\u4429y;\u4428FTcy;\u442Ccute;\u415A\u0280;aeiy\u1108\u1109\u110E\u1113\u1117\u6ABCron;\u4160dil;\u415Erc;\u415C;\u4421r;\uC000\u{1D516}ort\u0200DLRU\u112A\u1134\u113E\u1149ownArrow\xBB\u041EeftArrow\xBB\u089AightArrow\xBB\u0FDDpArrow;\u6191gma;\u43A3allCircle;\u6218pf;\uC000\u{1D54A}\u0272\u116D\0\0\u1170t;\u621Aare\u0200;ISU\u117B\u117C\u1189\u11AF\u65A1ntersection;\u6293u\u0100bp\u118F\u119Eset\u0100;E\u1197\u1198\u628Fqual;\u6291erset\u0100;E\u11A8\u11A9\u6290qual;\u6292nion;\u6294cr;\uC000\u{1D4AE}ar;\u62C6\u0200bcmp\u11C8\u11DB\u1209\u120B\u0100;s\u11CD\u11CE\u62D0et\u0100;E\u11CD\u11D5qual;\u6286\u0100ch\u11E0\u1205eeds\u0200;EST\u11ED\u11EE\u11F4\u11FF\u627Bqual;\u6AB0lantEqual;\u627Dilde;\u627FTh\xE1\u0F8C;\u6211\u0180;es\u1212\u1213\u1223\u62D1rset\u0100;E\u121C\u121D\u6283qual;\u6287et\xBB\u1213\u0580HRSacfhiors\u123E\u1244\u1249\u1255\u125E\u1271\u1276\u129F\u12C2\u12C8\u12D1ORN\u803B\xDE\u40DEADE;\u6122\u0100Hc\u124E\u1252cy;\u440By;\u4426\u0100bu\u125A\u125C;\u4009;\u43A4\u0180aey\u1265\u126A\u126Fron;\u4164dil;\u4162;\u4422r;\uC000\u{1D517}\u0100ei\u127B\u1289\u01F2\u1280\0\u1287efore;\u6234a;\u4398\u0100cn\u128E\u1298kSpace;\uC000\u205F\u200ASpace;\u6009lde\u0200;EFT\u12AB\u12AC\u12B2\u12BC\u623Cqual;\u6243ullEqual;\u6245ilde;\u6248pf;\uC000\u{1D54B}ipleDot;\u60DB\u0100ct\u12D6\u12DBr;\uC000\u{1D4AF}rok;\u4166\u0AE1\u12F7\u130E\u131A\u1326\0\u132C\u1331\0\0\0\0\0\u1338\u133D\u1377\u1385\0\u13FF\u1404\u140A\u1410\u0100cr\u12FB\u1301ute\u803B\xDA\u40DAr\u0100;o\u1307\u1308\u619Fcir;\u6949r\u01E3\u1313\0\u1316y;\u440Eve;\u416C\u0100iy\u131E\u1323rc\u803B\xDB\u40DB;\u4423blac;\u4170r;\uC000\u{1D518}rave\u803B\xD9\u40D9acr;\u416A\u0100di\u1341\u1369er\u0100BP\u1348\u135D\u0100ar\u134D\u1350r;\u405Fac\u0100ek\u1357\u1359;\u63DFet;\u63B5arenthesis;\u63DDon\u0100;P\u1370\u1371\u62C3lus;\u628E\u0100gp\u137B\u137Fon;\u4172f;\uC000\u{1D54C}\u0400ADETadps\u1395\u13AE\u13B8\u13C4\u03E8\u13D2\u13D7\u13F3rrow\u0180;BD\u1150\u13A0\u13A4ar;\u6912ownArrow;\u61C5ownArrow;\u6195quilibrium;\u696Eee\u0100;A\u13CB\u13CC\u62A5rrow;\u61A5own\xE1\u03F3er\u0100LR\u13DE\u13E8eftArrow;\u6196ightArrow;\u6197i\u0100;l\u13F9\u13FA\u43D2on;\u43A5ing;\u416Ecr;\uC000\u{1D4B0}ilde;\u4168ml\u803B\xDC\u40DC\u0480Dbcdefosv\u1427\u142C\u1430\u1433\u143E\u1485\u148A\u1490\u1496ash;\u62ABar;\u6AEBy;\u4412ash\u0100;l\u143B\u143C\u62A9;\u6AE6\u0100er\u1443\u1445;\u62C1\u0180bty\u144C\u1450\u147Aar;\u6016\u0100;i\u144F\u1455cal\u0200BLST\u1461\u1465\u146A\u1474ar;\u6223ine;\u407Ceparator;\u6758ilde;\u6240ThinSpace;\u600Ar;\uC000\u{1D519}pf;\uC000\u{1D54D}cr;\uC000\u{1D4B1}dash;\u62AA\u0280cefos\u14A7\u14AC\u14B1\u14B6\u14BCirc;\u4174dge;\u62C0r;\uC000\u{1D51A}pf;\uC000\u{1D54E}cr;\uC000\u{1D4B2}\u0200fios\u14CB\u14D0\u14D2\u14D8r;\uC000\u{1D51B};\u439Epf;\uC000\u{1D54F}cr;\uC000\u{1D4B3}\u0480AIUacfosu\u14F1\u14F5\u14F9\u14FD\u1504\u150F\u1514\u151A\u1520cy;\u442Fcy;\u4407cy;\u442Ecute\u803B\xDD\u40DD\u0100iy\u1509\u150Drc;\u4176;\u442Br;\uC000\u{1D51C}pf;\uC000\u{1D550}cr;\uC000\u{1D4B4}ml;\u4178\u0400Hacdefos\u1535\u1539\u153F\u154B\u154F\u155D\u1560\u1564cy;\u4416cute;\u4179\u0100ay\u1544\u1549ron;\u417D;\u4417ot;\u417B\u01F2\u1554\0\u155BoWidt\xE8\u0AD9a;\u4396r;\u6128pf;\u6124cr;\uC000\u{1D4B5}\u0BE1\u1583\u158A\u1590\0\u15B0\u15B6\u15BF\0\0\0\0\u15C6\u15DB\u15EB\u165F\u166D\0\u1695\u169B\u16B2\u16B9\0\u16BEcute\u803B\xE1\u40E1reve;\u4103\u0300;Ediuy\u159C\u159D\u15A1\u15A3\u15A8\u15AD\u623E;\uC000\u223E\u0333;\u623Frc\u803B\xE2\u40E2te\u80BB\xB4\u0306;\u4430lig\u803B\xE6\u40E6\u0100;r\xB2\u15BA;\uC000\u{1D51E}rave\u803B\xE0\u40E0\u0100ep\u15CA\u15D6\u0100fp\u15CF\u15D4sym;\u6135\xE8\u15D3ha;\u43B1\u0100ap\u15DFc\u0100cl\u15E4\u15E7r;\u4101g;\u6A3F\u0264\u15F0\0\0\u160A\u0280;adsv\u15FA\u15FB\u15FF\u1601\u1607\u6227nd;\u6A55;\u6A5Clope;\u6A58;\u6A5A\u0380;elmrsz\u1618\u1619\u161B\u161E\u163F\u164F\u1659\u6220;\u69A4e\xBB\u1619sd\u0100;a\u1625\u1626\u6221\u0461\u1630\u1632\u1634\u1636\u1638\u163A\u163C\u163E;\u69A8;\u69A9;\u69AA;\u69AB;\u69AC;\u69AD;\u69AE;\u69AFt\u0100;v\u1645\u1646\u621Fb\u0100;d\u164C\u164D\u62BE;\u699D\u0100pt\u1654\u1657h;\u6222\xBB\xB9arr;\u637C\u0100gp\u1663\u1667on;\u4105f;\uC000\u{1D552}\u0380;Eaeiop\u12C1\u167B\u167D\u1682\u1684\u1687\u168A;\u6A70cir;\u6A6F;\u624Ad;\u624Bs;\u4027rox\u0100;e\u12C1\u1692\xF1\u1683ing\u803B\xE5\u40E5\u0180cty\u16A1\u16A6\u16A8r;\uC000\u{1D4B6};\u402Amp\u0100;e\u12C1\u16AF\xF1\u0288ilde\u803B\xE3\u40E3ml\u803B\xE4\u40E4\u0100ci\u16C2\u16C8onin\xF4\u0272nt;\u6A11\u0800Nabcdefiklnoprsu\u16ED\u16F1\u1730\u173C\u1743\u1748\u1778\u177D\u17E0\u17E6\u1839\u1850\u170D\u193D\u1948\u1970ot;\u6AED\u0100cr\u16F6\u171Ek\u0200ceps\u1700\u1705\u170D\u1713ong;\u624Cpsilon;\u43F6rime;\u6035im\u0100;e\u171A\u171B\u623Dq;\u62CD\u0176\u1722\u1726ee;\u62BDed\u0100;g\u172C\u172D\u6305e\xBB\u172Drk\u0100;t\u135C\u1737brk;\u63B6\u0100oy\u1701\u1741;\u4431quo;\u601E\u0280cmprt\u1753\u175B\u1761\u1764\u1768aus\u0100;e\u010A\u0109ptyv;\u69B0s\xE9\u170Cno\xF5\u0113\u0180ahw\u176F\u1771\u1773;\u43B2;\u6136een;\u626Cr;\uC000\u{1D51F}g\u0380costuvw\u178D\u179D\u17B3\u17C1\u17D5\u17DB\u17DE\u0180aiu\u1794\u1796\u179A\xF0\u0760rc;\u65EFp\xBB\u1371\u0180dpt\u17A4\u17A8\u17ADot;\u6A00lus;\u6A01imes;\u6A02\u0271\u17B9\0\0\u17BEcup;\u6A06ar;\u6605riangle\u0100du\u17CD\u17D2own;\u65BDp;\u65B3plus;\u6A04e\xE5\u1444\xE5\u14ADarow;\u690D\u0180ako\u17ED\u1826\u1835\u0100cn\u17F2\u1823k\u0180lst\u17FA\u05AB\u1802ozenge;\u69EBriangle\u0200;dlr\u1812\u1813\u1818\u181D\u65B4own;\u65BEeft;\u65C2ight;\u65B8k;\u6423\u01B1\u182B\0\u1833\u01B2\u182F\0\u1831;\u6592;\u65914;\u6593ck;\u6588\u0100eo\u183E\u184D\u0100;q\u1843\u1846\uC000=\u20E5uiv;\uC000\u2261\u20E5t;\u6310\u0200ptwx\u1859\u185E\u1867\u186Cf;\uC000\u{1D553}\u0100;t\u13CB\u1863om\xBB\u13CCtie;\u62C8\u0600DHUVbdhmptuv\u1885\u1896\u18AA\u18BB\u18D7\u18DB\u18EC\u18FF\u1905\u190A\u1910\u1921\u0200LRlr\u188E\u1890\u1892\u1894;\u6557;\u6554;\u6556;\u6553\u0280;DUdu\u18A1\u18A2\u18A4\u18A6\u18A8\u6550;\u6566;\u6569;\u6564;\u6567\u0200LRlr\u18B3\u18B5\u18B7\u18B9;\u655D;\u655A;\u655C;\u6559\u0380;HLRhlr\u18CA\u18CB\u18CD\u18CF\u18D1\u18D3\u18D5\u6551;\u656C;\u6563;\u6560;\u656B;\u6562;\u655Fox;\u69C9\u0200LRlr\u18E4\u18E6\u18E8\u18EA;\u6555;\u6552;\u6510;\u650C\u0280;DUdu\u06BD\u18F7\u18F9\u18FB\u18FD;\u6565;\u6568;\u652C;\u6534inus;\u629Flus;\u629Eimes;\u62A0\u0200LRlr\u1919\u191B\u191D\u191F;\u655B;\u6558;\u6518;\u6514\u0380;HLRhlr\u1930\u1931\u1933\u1935\u1937\u1939\u193B\u6502;\u656A;\u6561;\u655E;\u653C;\u6524;\u651C\u0100ev\u0123\u1942bar\u803B\xA6\u40A6\u0200ceio\u1951\u1956\u195A\u1960r;\uC000\u{1D4B7}mi;\u604Fm\u0100;e\u171A\u171Cl\u0180;bh\u1968\u1969\u196B\u405C;\u69C5sub;\u67C8\u016C\u1974\u197El\u0100;e\u1979\u197A\u6022t\xBB\u197Ap\u0180;Ee\u012F\u1985\u1987;\u6AAE\u0100;q\u06DC\u06DB\u0CE1\u19A7\0\u19E8\u1A11\u1A15\u1A32\0\u1A37\u1A50\0\0\u1AB4\0\0\u1AC1\0\0\u1B21\u1B2E\u1B4D\u1B52\0\u1BFD\0\u1C0C\u0180cpr\u19AD\u19B2\u19DDute;\u4107\u0300;abcds\u19BF\u19C0\u19C4\u19CA\u19D5\u19D9\u6229nd;\u6A44rcup;\u6A49\u0100au\u19CF\u19D2p;\u6A4Bp;\u6A47ot;\u6A40;\uC000\u2229\uFE00\u0100eo\u19E2\u19E5t;\u6041\xEE\u0693\u0200aeiu\u19F0\u19FB\u1A01\u1A05\u01F0\u19F5\0\u19F8s;\u6A4Don;\u410Ddil\u803B\xE7\u40E7rc;\u4109ps\u0100;s\u1A0C\u1A0D\u6A4Cm;\u6A50ot;\u410B\u0180dmn\u1A1B\u1A20\u1A26il\u80BB\xB8\u01ADptyv;\u69B2t\u8100\xA2;e\u1A2D\u1A2E\u40A2r\xE4\u01B2r;\uC000\u{1D520}\u0180cei\u1A3D\u1A40\u1A4Dy;\u4447ck\u0100;m\u1A47\u1A48\u6713ark\xBB\u1A48;\u43C7r\u0380;Ecefms\u1A5F\u1A60\u1A62\u1A6B\u1AA4\u1AAA\u1AAE\u65CB;\u69C3\u0180;el\u1A69\u1A6A\u1A6D\u42C6q;\u6257e\u0261\u1A74\0\0\u1A88rrow\u0100lr\u1A7C\u1A81eft;\u61BAight;\u61BB\u0280RSacd\u1A92\u1A94\u1A96\u1A9A\u1A9F\xBB\u0F47;\u64C8st;\u629Birc;\u629Aash;\u629Dnint;\u6A10id;\u6AEFcir;\u69C2ubs\u0100;u\u1ABB\u1ABC\u6663it\xBB\u1ABC\u02EC\u1AC7\u1AD4\u1AFA\0\u1B0Aon\u0100;e\u1ACD\u1ACE\u403A\u0100;q\xC7\xC6\u026D\u1AD9\0\0\u1AE2a\u0100;t\u1ADE\u1ADF\u402C;\u4040\u0180;fl\u1AE8\u1AE9\u1AEB\u6201\xEE\u1160e\u0100mx\u1AF1\u1AF6ent\xBB\u1AE9e\xF3\u024D\u01E7\u1AFE\0\u1B07\u0100;d\u12BB\u1B02ot;\u6A6Dn\xF4\u0246\u0180fry\u1B10\u1B14\u1B17;\uC000\u{1D554}o\xE4\u0254\u8100\xA9;s\u0155\u1B1Dr;\u6117\u0100ao\u1B25\u1B29rr;\u61B5ss;\u6717\u0100cu\u1B32\u1B37r;\uC000\u{1D4B8}\u0100bp\u1B3C\u1B44\u0100;e\u1B41\u1B42\u6ACF;\u6AD1\u0100;e\u1B49\u1B4A\u6AD0;\u6AD2dot;\u62EF\u0380delprvw\u1B60\u1B6C\u1B77\u1B82\u1BAC\u1BD4\u1BF9arr\u0100lr\u1B68\u1B6A;\u6938;\u6935\u0270\u1B72\0\0\u1B75r;\u62DEc;\u62DFarr\u0100;p\u1B7F\u1B80\u61B6;\u693D\u0300;bcdos\u1B8F\u1B90\u1B96\u1BA1\u1BA5\u1BA8\u622Arcap;\u6A48\u0100au\u1B9B\u1B9Ep;\u6A46p;\u6A4Aot;\u628Dr;\u6A45;\uC000\u222A\uFE00\u0200alrv\u1BB5\u1BBF\u1BDE\u1BE3rr\u0100;m\u1BBC\u1BBD\u61B7;\u693Cy\u0180evw\u1BC7\u1BD4\u1BD8q\u0270\u1BCE\0\0\u1BD2re\xE3\u1B73u\xE3\u1B75ee;\u62CEedge;\u62CFen\u803B\xA4\u40A4earrow\u0100lr\u1BEE\u1BF3eft\xBB\u1B80ight\xBB\u1BBDe\xE4\u1BDD\u0100ci\u1C01\u1C07onin\xF4\u01F7nt;\u6231lcty;\u632D\u0980AHabcdefhijlorstuwz\u1C38\u1C3B\u1C3F\u1C5D\u1C69\u1C75\u1C8A\u1C9E\u1CAC\u1CB7\u1CFB\u1CFF\u1D0D\u1D7B\u1D91\u1DAB\u1DBB\u1DC6\u1DCDr\xF2\u0381ar;\u6965\u0200glrs\u1C48\u1C4D\u1C52\u1C54ger;\u6020eth;\u6138\xF2\u1133h\u0100;v\u1C5A\u1C5B\u6010\xBB\u090A\u016B\u1C61\u1C67arow;\u690Fa\xE3\u0315\u0100ay\u1C6E\u1C73ron;\u410F;\u4434\u0180;ao\u0332\u1C7C\u1C84\u0100gr\u02BF\u1C81r;\u61CAtseq;\u6A77\u0180glm\u1C91\u1C94\u1C98\u803B\xB0\u40B0ta;\u43B4ptyv;\u69B1\u0100ir\u1CA3\u1CA8sht;\u697F;\uC000\u{1D521}ar\u0100lr\u1CB3\u1CB5\xBB\u08DC\xBB\u101E\u0280aegsv\u1CC2\u0378\u1CD6\u1CDC\u1CE0m\u0180;os\u0326\u1CCA\u1CD4nd\u0100;s\u0326\u1CD1uit;\u6666amma;\u43DDin;\u62F2\u0180;io\u1CE7\u1CE8\u1CF8\u40F7de\u8100\xF7;o\u1CE7\u1CF0ntimes;\u62C7n\xF8\u1CF7cy;\u4452c\u026F\u1D06\0\0\u1D0Arn;\u631Eop;\u630D\u0280lptuw\u1D18\u1D1D\u1D22\u1D49\u1D55lar;\u4024f;\uC000\u{1D555}\u0280;emps\u030B\u1D2D\u1D37\u1D3D\u1D42q\u0100;d\u0352\u1D33ot;\u6251inus;\u6238lus;\u6214quare;\u62A1blebarwedg\xE5\xFAn\u0180adh\u112E\u1D5D\u1D67ownarrow\xF3\u1C83arpoon\u0100lr\u1D72\u1D76ef\xF4\u1CB4igh\xF4\u1CB6\u0162\u1D7F\u1D85karo\xF7\u0F42\u026F\u1D8A\0\0\u1D8Ern;\u631Fop;\u630C\u0180cot\u1D98\u1DA3\u1DA6\u0100ry\u1D9D\u1DA1;\uC000\u{1D4B9};\u4455l;\u69F6rok;\u4111\u0100dr\u1DB0\u1DB4ot;\u62F1i\u0100;f\u1DBA\u1816\u65BF\u0100ah\u1DC0\u1DC3r\xF2\u0429a\xF2\u0FA6angle;\u69A6\u0100ci\u1DD2\u1DD5y;\u445Fgrarr;\u67FF\u0900Dacdefglmnopqrstux\u1E01\u1E09\u1E19\u1E38\u0578\u1E3C\u1E49\u1E61\u1E7E\u1EA5\u1EAF\u1EBD\u1EE1\u1F2A\u1F37\u1F44\u1F4E\u1F5A\u0100Do\u1E06\u1D34o\xF4\u1C89\u0100cs\u1E0E\u1E14ute\u803B\xE9\u40E9ter;\u6A6E\u0200aioy\u1E22\u1E27\u1E31\u1E36ron;\u411Br\u0100;c\u1E2D\u1E2E\u6256\u803B\xEA\u40EAlon;\u6255;\u444Dot;\u4117\u0100Dr\u1E41\u1E45ot;\u6252;\uC000\u{1D522}\u0180;rs\u1E50\u1E51\u1E57\u6A9Aave\u803B\xE8\u40E8\u0100;d\u1E5C\u1E5D\u6A96ot;\u6A98\u0200;ils\u1E6A\u1E6B\u1E72\u1E74\u6A99nters;\u63E7;\u6113\u0100;d\u1E79\u1E7A\u6A95ot;\u6A97\u0180aps\u1E85\u1E89\u1E97cr;\u4113ty\u0180;sv\u1E92\u1E93\u1E95\u6205et\xBB\u1E93p\u01001;\u1E9D\u1EA4\u0133\u1EA1\u1EA3;\u6004;\u6005\u6003\u0100gs\u1EAA\u1EAC;\u414Bp;\u6002\u0100gp\u1EB4\u1EB8on;\u4119f;\uC000\u{1D556}\u0180als\u1EC4\u1ECE\u1ED2r\u0100;s\u1ECA\u1ECB\u62D5l;\u69E3us;\u6A71i\u0180;lv\u1EDA\u1EDB\u1EDF\u43B5on\xBB\u1EDB;\u43F5\u0200csuv\u1EEA\u1EF3\u1F0B\u1F23\u0100io\u1EEF\u1E31rc\xBB\u1E2E\u0269\u1EF9\0\0\u1EFB\xED\u0548ant\u0100gl\u1F02\u1F06tr\xBB\u1E5Dess\xBB\u1E7A\u0180aei\u1F12\u1F16\u1F1Als;\u403Dst;\u625Fv\u0100;D\u0235\u1F20D;\u6A78parsl;\u69E5\u0100Da\u1F2F\u1F33ot;\u6253rr;\u6971\u0180cdi\u1F3E\u1F41\u1EF8r;\u612Fo\xF4\u0352\u0100ah\u1F49\u1F4B;\u43B7\u803B\xF0\u40F0\u0100mr\u1F53\u1F57l\u803B\xEB\u40EBo;\u60AC\u0180cip\u1F61\u1F64\u1F67l;\u4021s\xF4\u056E\u0100eo\u1F6C\u1F74ctatio\xEE\u0559nential\xE5\u0579\u09E1\u1F92\0\u1F9E\0\u1FA1\u1FA7\0\0\u1FC6\u1FCC\0\u1FD3\0\u1FE6\u1FEA\u2000\0\u2008\u205Allingdotse\xF1\u1E44y;\u4444male;\u6640\u0180ilr\u1FAD\u1FB3\u1FC1lig;\u8000\uFB03\u0269\u1FB9\0\0\u1FBDg;\u8000\uFB00ig;\u8000\uFB04;\uC000\u{1D523}lig;\u8000\uFB01lig;\uC000fj\u0180alt\u1FD9\u1FDC\u1FE1t;\u666Dig;\u8000\uFB02ns;\u65B1of;\u4192\u01F0\u1FEE\0\u1FF3f;\uC000\u{1D557}\u0100ak\u05BF\u1FF7\u0100;v\u1FFC\u1FFD\u62D4;\u6AD9artint;\u6A0D\u0100ao\u200C\u2055\u0100cs\u2011\u2052\u03B1\u201A\u2030\u2038\u2045\u2048\0\u2050\u03B2\u2022\u2025\u2027\u202A\u202C\0\u202E\u803B\xBD\u40BD;\u6153\u803B\xBC\u40BC;\u6155;\u6159;\u615B\u01B3\u2034\0\u2036;\u6154;\u6156\u02B4\u203E\u2041\0\0\u2043\u803B\xBE\u40BE;\u6157;\u615C5;\u6158\u01B6\u204C\0\u204E;\u615A;\u615D8;\u615El;\u6044wn;\u6322cr;\uC000\u{1D4BB}\u0880Eabcdefgijlnorstv\u2082\u2089\u209F\u20A5\u20B0\u20B4\u20F0\u20F5\u20FA\u20FF\u2103\u2112\u2138\u0317\u213E\u2152\u219E\u0100;l\u064D\u2087;\u6A8C\u0180cmp\u2090\u2095\u209Dute;\u41F5ma\u0100;d\u209C\u1CDA\u43B3;\u6A86reve;\u411F\u0100iy\u20AA\u20AErc;\u411D;\u4433ot;\u4121\u0200;lqs\u063E\u0642\u20BD\u20C9\u0180;qs\u063E\u064C\u20C4lan\xF4\u0665\u0200;cdl\u0665\u20D2\u20D5\u20E5c;\u6AA9ot\u0100;o\u20DC\u20DD\u6A80\u0100;l\u20E2\u20E3\u6A82;\u6A84\u0100;e\u20EA\u20ED\uC000\u22DB\uFE00s;\u6A94r;\uC000\u{1D524}\u0100;g\u0673\u061Bmel;\u6137cy;\u4453\u0200;Eaj\u065A\u210C\u210E\u2110;\u6A92;\u6AA5;\u6AA4\u0200Eaes\u211B\u211D\u2129\u2134;\u6269p\u0100;p\u2123\u2124\u6A8Arox\xBB\u2124\u0100;q\u212E\u212F\u6A88\u0100;q\u212E\u211Bim;\u62E7pf;\uC000\u{1D558}\u0100ci\u2143\u2146r;\u610Am\u0180;el\u066B\u214E\u2150;\u6A8E;\u6A90\u8300>;cdlqr\u05EE\u2160\u216A\u216E\u2173\u2179\u0100ci\u2165\u2167;\u6AA7r;\u6A7Aot;\u62D7Par;\u6995uest;\u6A7C\u0280adels\u2184\u216A\u2190\u0656\u219B\u01F0\u2189\0\u218Epro\xF8\u209Er;\u6978q\u0100lq\u063F\u2196les\xF3\u2088i\xED\u066B\u0100en\u21A3\u21ADrtneqq;\uC000\u2269\uFE00\xC5\u21AA\u0500Aabcefkosy\u21C4\u21C7\u21F1\u21F5\u21FA\u2218\u221D\u222F\u2268\u227Dr\xF2\u03A0\u0200ilmr\u21D0\u21D4\u21D7\u21DBrs\xF0\u1484f\xBB\u2024il\xF4\u06A9\u0100dr\u21E0\u21E4cy;\u444A\u0180;cw\u08F4\u21EB\u21EFir;\u6948;\u61ADar;\u610Firc;\u4125\u0180alr\u2201\u220E\u2213rts\u0100;u\u2209\u220A\u6665it\xBB\u220Alip;\u6026con;\u62B9r;\uC000\u{1D525}s\u0100ew\u2223\u2229arow;\u6925arow;\u6926\u0280amopr\u223A\u223E\u2243\u225E\u2263rr;\u61FFtht;\u623Bk\u0100lr\u2249\u2253eftarrow;\u61A9ightarrow;\u61AAf;\uC000\u{1D559}bar;\u6015\u0180clt\u226F\u2274\u2278r;\uC000\u{1D4BD}as\xE8\u21F4rok;\u4127\u0100bp\u2282\u2287ull;\u6043hen\xBB\u1C5B\u0AE1\u22A3\0\u22AA\0\u22B8\u22C5\u22CE\0\u22D5\u22F3\0\0\u22F8\u2322\u2367\u2362\u237F\0\u2386\u23AA\u23B4cute\u803B\xED\u40ED\u0180;iy\u0771\u22B0\u22B5rc\u803B\xEE\u40EE;\u4438\u0100cx\u22BC\u22BFy;\u4435cl\u803B\xA1\u40A1\u0100fr\u039F\u22C9;\uC000\u{1D526}rave\u803B\xEC\u40EC\u0200;ino\u073E\u22DD\u22E9\u22EE\u0100in\u22E2\u22E6nt;\u6A0Ct;\u622Dfin;\u69DCta;\u6129lig;\u4133\u0180aop\u22FE\u231A\u231D\u0180cgt\u2305\u2308\u2317r;\u412B\u0180elp\u071F\u230F\u2313in\xE5\u078Ear\xF4\u0720h;\u4131f;\u62B7ed;\u41B5\u0280;cfot\u04F4\u232C\u2331\u233D\u2341are;\u6105in\u0100;t\u2338\u2339\u621Eie;\u69DDdo\xF4\u2319\u0280;celp\u0757\u234C\u2350\u235B\u2361al;\u62BA\u0100gr\u2355\u2359er\xF3\u1563\xE3\u234Darhk;\u6A17rod;\u6A3C\u0200cgpt\u236F\u2372\u2376\u237By;\u4451on;\u412Ff;\uC000\u{1D55A}a;\u43B9uest\u803B\xBF\u40BF\u0100ci\u238A\u238Fr;\uC000\u{1D4BE}n\u0280;Edsv\u04F4\u239B\u239D\u23A1\u04F3;\u62F9ot;\u62F5\u0100;v\u23A6\u23A7\u62F4;\u62F3\u0100;i\u0777\u23AElde;\u4129\u01EB\u23B8\0\u23BCcy;\u4456l\u803B\xEF\u40EF\u0300cfmosu\u23CC\u23D7\u23DC\u23E1\u23E7\u23F5\u0100iy\u23D1\u23D5rc;\u4135;\u4439r;\uC000\u{1D527}ath;\u4237pf;\uC000\u{1D55B}\u01E3\u23EC\0\u23F1r;\uC000\u{1D4BF}rcy;\u4458kcy;\u4454\u0400acfghjos\u240B\u2416\u2422\u2427\u242D\u2431\u2435\u243Bppa\u0100;v\u2413\u2414\u43BA;\u43F0\u0100ey\u241B\u2420dil;\u4137;\u443Ar;\uC000\u{1D528}reen;\u4138cy;\u4445cy;\u445Cpf;\uC000\u{1D55C}cr;\uC000\u{1D4C0}\u0B80ABEHabcdefghjlmnoprstuv\u2470\u2481\u2486\u248D\u2491\u250E\u253D\u255A\u2580\u264E\u265E\u2665\u2679\u267D\u269A\u26B2\u26D8\u275D\u2768\u278B\u27C0\u2801\u2812\u0180art\u2477\u247A\u247Cr\xF2\u09C6\xF2\u0395ail;\u691Barr;\u690E\u0100;g\u0994\u248B;\u6A8Bar;\u6962\u0963\u24A5\0\u24AA\0\u24B1\0\0\0\0\0\u24B5\u24BA\0\u24C6\u24C8\u24CD\0\u24F9ute;\u413Amptyv;\u69B4ra\xEE\u084Cbda;\u43BBg\u0180;dl\u088E\u24C1\u24C3;\u6991\xE5\u088E;\u6A85uo\u803B\xAB\u40ABr\u0400;bfhlpst\u0899\u24DE\u24E6\u24E9\u24EB\u24EE\u24F1\u24F5\u0100;f\u089D\u24E3s;\u691Fs;\u691D\xEB\u2252p;\u61ABl;\u6939im;\u6973l;\u61A2\u0180;ae\u24FF\u2500\u2504\u6AABil;\u6919\u0100;s\u2509\u250A\u6AAD;\uC000\u2AAD\uFE00\u0180abr\u2515\u2519\u251Drr;\u690Crk;\u6772\u0100ak\u2522\u252Cc\u0100ek\u2528\u252A;\u407B;\u405B\u0100es\u2531\u2533;\u698Bl\u0100du\u2539\u253B;\u698F;\u698D\u0200aeuy\u2546\u254B\u2556\u2558ron;\u413E\u0100di\u2550\u2554il;\u413C\xEC\u08B0\xE2\u2529;\u443B\u0200cqrs\u2563\u2566\u256D\u257Da;\u6936uo\u0100;r\u0E19\u1746\u0100du\u2572\u2577har;\u6967shar;\u694Bh;\u61B2\u0280;fgqs\u258B\u258C\u0989\u25F3\u25FF\u6264t\u0280ahlrt\u2598\u25A4\u25B7\u25C2\u25E8rrow\u0100;t\u0899\u25A1a\xE9\u24F6arpoon\u0100du\u25AF\u25B4own\xBB\u045Ap\xBB\u0966eftarrows;\u61C7ight\u0180ahs\u25CD\u25D6\u25DErrow\u0100;s\u08F4\u08A7arpoon\xF3\u0F98quigarro\xF7\u21F0hreetimes;\u62CB\u0180;qs\u258B\u0993\u25FAlan\xF4\u09AC\u0280;cdgs\u09AC\u260A\u260D\u261D\u2628c;\u6AA8ot\u0100;o\u2614\u2615\u6A7F\u0100;r\u261A\u261B\u6A81;\u6A83\u0100;e\u2622\u2625\uC000\u22DA\uFE00s;\u6A93\u0280adegs\u2633\u2639\u263D\u2649\u264Bppro\xF8\u24C6ot;\u62D6q\u0100gq\u2643\u2645\xF4\u0989gt\xF2\u248C\xF4\u099Bi\xED\u09B2\u0180ilr\u2655\u08E1\u265Asht;\u697C;\uC000\u{1D529}\u0100;E\u099C\u2663;\u6A91\u0161\u2669\u2676r\u0100du\u25B2\u266E\u0100;l\u0965\u2673;\u696Alk;\u6584cy;\u4459\u0280;acht\u0A48\u2688\u268B\u2691\u2696r\xF2\u25C1orne\xF2\u1D08ard;\u696Bri;\u65FA\u0100io\u269F\u26A4dot;\u4140ust\u0100;a\u26AC\u26AD\u63B0che\xBB\u26AD\u0200Eaes\u26BB\u26BD\u26C9\u26D4;\u6268p\u0100;p\u26C3\u26C4\u6A89rox\xBB\u26C4\u0100;q\u26CE\u26CF\u6A87\u0100;q\u26CE\u26BBim;\u62E6\u0400abnoptwz\u26E9\u26F4\u26F7\u271A\u272F\u2741\u2747\u2750\u0100nr\u26EE\u26F1g;\u67ECr;\u61FDr\xEB\u08C1g\u0180lmr\u26FF\u270D\u2714eft\u0100ar\u09E6\u2707ight\xE1\u09F2apsto;\u67FCight\xE1\u09FDparrow\u0100lr\u2725\u2729ef\xF4\u24EDight;\u61AC\u0180afl\u2736\u2739\u273Dr;\u6985;\uC000\u{1D55D}us;\u6A2Dimes;\u6A34\u0161\u274B\u274Fst;\u6217\xE1\u134E\u0180;ef\u2757\u2758\u1800\u65CAnge\xBB\u2758ar\u0100;l\u2764\u2765\u4028t;\u6993\u0280achmt\u2773\u2776\u277C\u2785\u2787r\xF2\u08A8orne\xF2\u1D8Car\u0100;d\u0F98\u2783;\u696D;\u600Eri;\u62BF\u0300achiqt\u2798\u279D\u0A40\u27A2\u27AE\u27BBquo;\u6039r;\uC000\u{1D4C1}m\u0180;eg\u09B2\u27AA\u27AC;\u6A8D;\u6A8F\u0100bu\u252A\u27B3o\u0100;r\u0E1F\u27B9;\u601Arok;\u4142\u8400<;cdhilqr\u082B\u27D2\u2639\u27DC\u27E0\u27E5\u27EA\u27F0\u0100ci\u27D7\u27D9;\u6AA6r;\u6A79re\xE5\u25F2mes;\u62C9arr;\u6976uest;\u6A7B\u0100Pi\u27F5\u27F9ar;\u6996\u0180;ef\u2800\u092D\u181B\u65C3r\u0100du\u2807\u280Dshar;\u694Ahar;\u6966\u0100en\u2817\u2821rtneqq;\uC000\u2268\uFE00\xC5\u281E\u0700Dacdefhilnopsu\u2840\u2845\u2882\u288E\u2893\u28A0\u28A5\u28A8\u28DA\u28E2\u28E4\u0A83\u28F3\u2902Dot;\u623A\u0200clpr\u284E\u2852\u2863\u287Dr\u803B\xAF\u40AF\u0100et\u2857\u2859;\u6642\u0100;e\u285E\u285F\u6720se\xBB\u285F\u0100;s\u103B\u2868to\u0200;dlu\u103B\u2873\u2877\u287Bow\xEE\u048Cef\xF4\u090F\xF0\u13D1ker;\u65AE\u0100oy\u2887\u288Cmma;\u6A29;\u443Cash;\u6014asuredangle\xBB\u1626r;\uC000\u{1D52A}o;\u6127\u0180cdn\u28AF\u28B4\u28C9ro\u803B\xB5\u40B5\u0200;acd\u1464\u28BD\u28C0\u28C4s\xF4\u16A7ir;\u6AF0ot\u80BB\xB7\u01B5us\u0180;bd\u28D2\u1903\u28D3\u6212\u0100;u\u1D3C\u28D8;\u6A2A\u0163\u28DE\u28E1p;\u6ADB\xF2\u2212\xF0\u0A81\u0100dp\u28E9\u28EEels;\u62A7f;\uC000\u{1D55E}\u0100ct\u28F8\u28FDr;\uC000\u{1D4C2}pos\xBB\u159D\u0180;lm\u2909\u290A\u290D\u43BCtimap;\u62B8\u0C00GLRVabcdefghijlmoprstuvw\u2942\u2953\u297E\u2989\u2998\u29DA\u29E9\u2A15\u2A1A\u2A58\u2A5D\u2A83\u2A95\u2AA4\u2AA8\u2B04\u2B07\u2B44\u2B7F\u2BAE\u2C34\u2C67\u2C7C\u2CE9\u0100gt\u2947\u294B;\uC000\u22D9\u0338\u0100;v\u2950\u0BCF\uC000\u226B\u20D2\u0180elt\u295A\u2972\u2976ft\u0100ar\u2961\u2967rrow;\u61CDightarrow;\u61CE;\uC000\u22D8\u0338\u0100;v\u297B\u0C47\uC000\u226A\u20D2ightarrow;\u61CF\u0100Dd\u298E\u2993ash;\u62AFash;\u62AE\u0280bcnpt\u29A3\u29A7\u29AC\u29B1\u29CCla\xBB\u02DEute;\u4144g;\uC000\u2220\u20D2\u0280;Eiop\u0D84\u29BC\u29C0\u29C5\u29C8;\uC000\u2A70\u0338d;\uC000\u224B\u0338s;\u4149ro\xF8\u0D84ur\u0100;a\u29D3\u29D4\u666El\u0100;s\u29D3\u0B38\u01F3\u29DF\0\u29E3p\u80BB\xA0\u0B37mp\u0100;e\u0BF9\u0C00\u0280aeouy\u29F4\u29FE\u2A03\u2A10\u2A13\u01F0\u29F9\0\u29FB;\u6A43on;\u4148dil;\u4146ng\u0100;d\u0D7E\u2A0Aot;\uC000\u2A6D\u0338p;\u6A42;\u443Dash;\u6013\u0380;Aadqsx\u0B92\u2A29\u2A2D\u2A3B\u2A41\u2A45\u2A50rr;\u61D7r\u0100hr\u2A33\u2A36k;\u6924\u0100;o\u13F2\u13F0ot;\uC000\u2250\u0338ui\xF6\u0B63\u0100ei\u2A4A\u2A4Ear;\u6928\xED\u0B98ist\u0100;s\u0BA0\u0B9Fr;\uC000\u{1D52B}\u0200Eest\u0BC5\u2A66\u2A79\u2A7C\u0180;qs\u0BBC\u2A6D\u0BE1\u0180;qs\u0BBC\u0BC5\u2A74lan\xF4\u0BE2i\xED\u0BEA\u0100;r\u0BB6\u2A81\xBB\u0BB7\u0180Aap\u2A8A\u2A8D\u2A91r\xF2\u2971rr;\u61AEar;\u6AF2\u0180;sv\u0F8D\u2A9C\u0F8C\u0100;d\u2AA1\u2AA2\u62FC;\u62FAcy;\u445A\u0380AEadest\u2AB7\u2ABA\u2ABE\u2AC2\u2AC5\u2AF6\u2AF9r\xF2\u2966;\uC000\u2266\u0338rr;\u619Ar;\u6025\u0200;fqs\u0C3B\u2ACE\u2AE3\u2AEFt\u0100ar\u2AD4\u2AD9rro\xF7\u2AC1ightarro\xF7\u2A90\u0180;qs\u0C3B\u2ABA\u2AEAlan\xF4\u0C55\u0100;s\u0C55\u2AF4\xBB\u0C36i\xED\u0C5D\u0100;r\u0C35\u2AFEi\u0100;e\u0C1A\u0C25i\xE4\u0D90\u0100pt\u2B0C\u2B11f;\uC000\u{1D55F}\u8180\xAC;in\u2B19\u2B1A\u2B36\u40ACn\u0200;Edv\u0B89\u2B24\u2B28\u2B2E;\uC000\u22F9\u0338ot;\uC000\u22F5\u0338\u01E1\u0B89\u2B33\u2B35;\u62F7;\u62F6i\u0100;v\u0CB8\u2B3C\u01E1\u0CB8\u2B41\u2B43;\u62FE;\u62FD\u0180aor\u2B4B\u2B63\u2B69r\u0200;ast\u0B7B\u2B55\u2B5A\u2B5Flle\xEC\u0B7Bl;\uC000\u2AFD\u20E5;\uC000\u2202\u0338lint;\u6A14\u0180;ce\u0C92\u2B70\u2B73u\xE5\u0CA5\u0100;c\u0C98\u2B78\u0100;e\u0C92\u2B7D\xF1\u0C98\u0200Aait\u2B88\u2B8B\u2B9D\u2BA7r\xF2\u2988rr\u0180;cw\u2B94\u2B95\u2B99\u619B;\uC000\u2933\u0338;\uC000\u219D\u0338ghtarrow\xBB\u2B95ri\u0100;e\u0CCB\u0CD6\u0380chimpqu\u2BBD\u2BCD\u2BD9\u2B04\u0B78\u2BE4\u2BEF\u0200;cer\u0D32\u2BC6\u0D37\u2BC9u\xE5\u0D45;\uC000\u{1D4C3}ort\u026D\u2B05\0\0\u2BD6ar\xE1\u2B56m\u0100;e\u0D6E\u2BDF\u0100;q\u0D74\u0D73su\u0100bp\u2BEB\u2BED\xE5\u0CF8\xE5\u0D0B\u0180bcp\u2BF6\u2C11\u2C19\u0200;Ees\u2BFF\u2C00\u0D22\u2C04\u6284;\uC000\u2AC5\u0338et\u0100;e\u0D1B\u2C0Bq\u0100;q\u0D23\u2C00c\u0100;e\u0D32\u2C17\xF1\u0D38\u0200;Ees\u2C22\u2C23\u0D5F\u2C27\u6285;\uC000\u2AC6\u0338et\u0100;e\u0D58\u2C2Eq\u0100;q\u0D60\u2C23\u0200gilr\u2C3D\u2C3F\u2C45\u2C47\xEC\u0BD7lde\u803B\xF1\u40F1\xE7\u0C43iangle\u0100lr\u2C52\u2C5Ceft\u0100;e\u0C1A\u2C5A\xF1\u0C26ight\u0100;e\u0CCB\u2C65\xF1\u0CD7\u0100;m\u2C6C\u2C6D\u43BD\u0180;es\u2C74\u2C75\u2C79\u4023ro;\u6116p;\u6007\u0480DHadgilrs\u2C8F\u2C94\u2C99\u2C9E\u2CA3\u2CB0\u2CB6\u2CD3\u2CE3ash;\u62ADarr;\u6904p;\uC000\u224D\u20D2ash;\u62AC\u0100et\u2CA8\u2CAC;\uC000\u2265\u20D2;\uC000>\u20D2nfin;\u69DE\u0180Aet\u2CBD\u2CC1\u2CC5rr;\u6902;\uC000\u2264\u20D2\u0100;r\u2CCA\u2CCD\uC000<\u20D2ie;\uC000\u22B4\u20D2\u0100At\u2CD8\u2CDCrr;\u6903rie;\uC000\u22B5\u20D2im;\uC000\u223C\u20D2\u0180Aan\u2CF0\u2CF4\u2D02rr;\u61D6r\u0100hr\u2CFA\u2CFDk;\u6923\u0100;o\u13E7\u13E5ear;\u6927\u1253\u1A95\0\0\0\0\0\0\0\0\0\0\0\0\0\u2D2D\0\u2D38\u2D48\u2D60\u2D65\u2D72\u2D84\u1B07\0\0\u2D8D\u2DAB\0\u2DC8\u2DCE\0\u2DDC\u2E19\u2E2B\u2E3E\u2E43\u0100cs\u2D31\u1A97ute\u803B\xF3\u40F3\u0100iy\u2D3C\u2D45r\u0100;c\u1A9E\u2D42\u803B\xF4\u40F4;\u443E\u0280abios\u1AA0\u2D52\u2D57\u01C8\u2D5Alac;\u4151v;\u6A38old;\u69BClig;\u4153\u0100cr\u2D69\u2D6Dir;\u69BF;\uC000\u{1D52C}\u036F\u2D79\0\0\u2D7C\0\u2D82n;\u42DBave\u803B\xF2\u40F2;\u69C1\u0100bm\u2D88\u0DF4ar;\u69B5\u0200acit\u2D95\u2D98\u2DA5\u2DA8r\xF2\u1A80\u0100ir\u2D9D\u2DA0r;\u69BEoss;\u69BBn\xE5\u0E52;\u69C0\u0180aei\u2DB1\u2DB5\u2DB9cr;\u414Dga;\u43C9\u0180cdn\u2DC0\u2DC5\u01CDron;\u43BF;\u69B6pf;\uC000\u{1D560}\u0180ael\u2DD4\u2DD7\u01D2r;\u69B7rp;\u69B9\u0380;adiosv\u2DEA\u2DEB\u2DEE\u2E08\u2E0D\u2E10\u2E16\u6228r\xF2\u1A86\u0200;efm\u2DF7\u2DF8\u2E02\u2E05\u6A5Dr\u0100;o\u2DFE\u2DFF\u6134f\xBB\u2DFF\u803B\xAA\u40AA\u803B\xBA\u40BAgof;\u62B6r;\u6A56lope;\u6A57;\u6A5B\u0180clo\u2E1F\u2E21\u2E27\xF2\u2E01ash\u803B\xF8\u40F8l;\u6298i\u016C\u2E2F\u2E34de\u803B\xF5\u40F5es\u0100;a\u01DB\u2E3As;\u6A36ml\u803B\xF6\u40F6bar;\u633D\u0AE1\u2E5E\0\u2E7D\0\u2E80\u2E9D\0\u2EA2\u2EB9\0\0\u2ECB\u0E9C\0\u2F13\0\0\u2F2B\u2FBC\0\u2FC8r\u0200;ast\u0403\u2E67\u2E72\u0E85\u8100\xB6;l\u2E6D\u2E6E\u40B6le\xEC\u0403\u0269\u2E78\0\0\u2E7Bm;\u6AF3;\u6AFDy;\u443Fr\u0280cimpt\u2E8B\u2E8F\u2E93\u1865\u2E97nt;\u4025od;\u402Eil;\u6030enk;\u6031r;\uC000\u{1D52D}\u0180imo\u2EA8\u2EB0\u2EB4\u0100;v\u2EAD\u2EAE\u43C6;\u43D5ma\xF4\u0A76ne;\u660E\u0180;tv\u2EBF\u2EC0\u2EC8\u43C0chfork\xBB\u1FFD;\u43D6\u0100au\u2ECF\u2EDFn\u0100ck\u2ED5\u2EDDk\u0100;h\u21F4\u2EDB;\u610E\xF6\u21F4s\u0480;abcdemst\u2EF3\u2EF4\u1908\u2EF9\u2EFD\u2F04\u2F06\u2F0A\u2F0E\u402Bcir;\u6A23ir;\u6A22\u0100ou\u1D40\u2F02;\u6A25;\u6A72n\u80BB\xB1\u0E9Dim;\u6A26wo;\u6A27\u0180ipu\u2F19\u2F20\u2F25ntint;\u6A15f;\uC000\u{1D561}nd\u803B\xA3\u40A3\u0500;Eaceinosu\u0EC8\u2F3F\u2F41\u2F44\u2F47\u2F81\u2F89\u2F92\u2F7E\u2FB6;\u6AB3p;\u6AB7u\xE5\u0ED9\u0100;c\u0ECE\u2F4C\u0300;acens\u0EC8\u2F59\u2F5F\u2F66\u2F68\u2F7Eppro\xF8\u2F43urlye\xF1\u0ED9\xF1\u0ECE\u0180aes\u2F6F\u2F76\u2F7Approx;\u6AB9qq;\u6AB5im;\u62E8i\xED\u0EDFme\u0100;s\u2F88\u0EAE\u6032\u0180Eas\u2F78\u2F90\u2F7A\xF0\u2F75\u0180dfp\u0EEC\u2F99\u2FAF\u0180als\u2FA0\u2FA5\u2FAAlar;\u632Eine;\u6312urf;\u6313\u0100;t\u0EFB\u2FB4\xEF\u0EFBrel;\u62B0\u0100ci\u2FC0\u2FC5r;\uC000\u{1D4C5};\u43C8ncsp;\u6008\u0300fiopsu\u2FDA\u22E2\u2FDF\u2FE5\u2FEB\u2FF1r;\uC000\u{1D52E}pf;\uC000\u{1D562}rime;\u6057cr;\uC000\u{1D4C6}\u0180aeo\u2FF8\u3009\u3013t\u0100ei\u2FFE\u3005rnion\xF3\u06B0nt;\u6A16st\u0100;e\u3010\u3011\u403F\xF1\u1F19\xF4\u0F14\u0A80ABHabcdefhilmnoprstux\u3040\u3051\u3055\u3059\u30E0\u310E\u312B\u3147\u3162\u3172\u318E\u3206\u3215\u3224\u3229\u3258\u326E\u3272\u3290\u32B0\u32B7\u0180art\u3047\u304A\u304Cr\xF2\u10B3\xF2\u03DDail;\u691Car\xF2\u1C65ar;\u6964\u0380cdenqrt\u3068\u3075\u3078\u307F\u308F\u3094\u30CC\u0100eu\u306D\u3071;\uC000\u223D\u0331te;\u4155i\xE3\u116Emptyv;\u69B3g\u0200;del\u0FD1\u3089\u308B\u308D;\u6992;\u69A5\xE5\u0FD1uo\u803B\xBB\u40BBr\u0580;abcfhlpstw\u0FDC\u30AC\u30AF\u30B7\u30B9\u30BC\u30BE\u30C0\u30C3\u30C7\u30CAp;\u6975\u0100;f\u0FE0\u30B4s;\u6920;\u6933s;\u691E\xEB\u225D\xF0\u272El;\u6945im;\u6974l;\u61A3;\u619D\u0100ai\u30D1\u30D5il;\u691Ao\u0100;n\u30DB\u30DC\u6236al\xF3\u0F1E\u0180abr\u30E7\u30EA\u30EEr\xF2\u17E5rk;\u6773\u0100ak\u30F3\u30FDc\u0100ek\u30F9\u30FB;\u407D;\u405D\u0100es\u3102\u3104;\u698Cl\u0100du\u310A\u310C;\u698E;\u6990\u0200aeuy\u3117\u311C\u3127\u3129ron;\u4159\u0100di\u3121\u3125il;\u4157\xEC\u0FF2\xE2\u30FA;\u4440\u0200clqs\u3134\u3137\u313D\u3144a;\u6937dhar;\u6969uo\u0100;r\u020E\u020Dh;\u61B3\u0180acg\u314E\u315F\u0F44l\u0200;ips\u0F78\u3158\u315B\u109Cn\xE5\u10BBar\xF4\u0FA9t;\u65AD\u0180ilr\u3169\u1023\u316Esht;\u697D;\uC000\u{1D52F}\u0100ao\u3177\u3186r\u0100du\u317D\u317F\xBB\u047B\u0100;l\u1091\u3184;\u696C\u0100;v\u318B\u318C\u43C1;\u43F1\u0180gns\u3195\u31F9\u31FCht\u0300ahlrst\u31A4\u31B0\u31C2\u31D8\u31E4\u31EErrow\u0100;t\u0FDC\u31ADa\xE9\u30C8arpoon\u0100du\u31BB\u31BFow\xEE\u317Ep\xBB\u1092eft\u0100ah\u31CA\u31D0rrow\xF3\u0FEAarpoon\xF3\u0551ightarrows;\u61C9quigarro\xF7\u30CBhreetimes;\u62CCg;\u42DAingdotse\xF1\u1F32\u0180ahm\u320D\u3210\u3213r\xF2\u0FEAa\xF2\u0551;\u600Foust\u0100;a\u321E\u321F\u63B1che\xBB\u321Fmid;\u6AEE\u0200abpt\u3232\u323D\u3240\u3252\u0100nr\u3237\u323Ag;\u67EDr;\u61FEr\xEB\u1003\u0180afl\u3247\u324A\u324Er;\u6986;\uC000\u{1D563}us;\u6A2Eimes;\u6A35\u0100ap\u325D\u3267r\u0100;g\u3263\u3264\u4029t;\u6994olint;\u6A12ar\xF2\u31E3\u0200achq\u327B\u3280\u10BC\u3285quo;\u603Ar;\uC000\u{1D4C7}\u0100bu\u30FB\u328Ao\u0100;r\u0214\u0213\u0180hir\u3297\u329B\u32A0re\xE5\u31F8mes;\u62CAi\u0200;efl\u32AA\u1059\u1821\u32AB\u65B9tri;\u69CEluhar;\u6968;\u611E\u0D61\u32D5\u32DB\u32DF\u332C\u3338\u3371\0\u337A\u33A4\0\0\u33EC\u33F0\0\u3428\u3448\u345A\u34AD\u34B1\u34CA\u34F1\0\u3616\0\0\u3633cute;\u415Bqu\xEF\u27BA\u0500;Eaceinpsy\u11ED\u32F3\u32F5\u32FF\u3302\u330B\u330F\u331F\u3326\u3329;\u6AB4\u01F0\u32FA\0\u32FC;\u6AB8on;\u4161u\xE5\u11FE\u0100;d\u11F3\u3307il;\u415Frc;\u415D\u0180Eas\u3316\u3318\u331B;\u6AB6p;\u6ABAim;\u62E9olint;\u6A13i\xED\u1204;\u4441ot\u0180;be\u3334\u1D47\u3335\u62C5;\u6A66\u0380Aacmstx\u3346\u334A\u3357\u335B\u335E\u3363\u336Drr;\u61D8r\u0100hr\u3350\u3352\xEB\u2228\u0100;o\u0A36\u0A34t\u803B\xA7\u40A7i;\u403Bwar;\u6929m\u0100in\u3369\xF0nu\xF3\xF1t;\u6736r\u0100;o\u3376\u2055\uC000\u{1D530}\u0200acoy\u3382\u3386\u3391\u33A0rp;\u666F\u0100hy\u338B\u338Fcy;\u4449;\u4448rt\u026D\u3399\0\0\u339Ci\xE4\u1464ara\xEC\u2E6F\u803B\xAD\u40AD\u0100gm\u33A8\u33B4ma\u0180;fv\u33B1\u33B2\u33B2\u43C3;\u43C2\u0400;deglnpr\u12AB\u33C5\u33C9\u33CE\u33D6\u33DE\u33E1\u33E6ot;\u6A6A\u0100;q\u12B1\u12B0\u0100;E\u33D3\u33D4\u6A9E;\u6AA0\u0100;E\u33DB\u33DC\u6A9D;\u6A9Fe;\u6246lus;\u6A24arr;\u6972ar\xF2\u113D\u0200aeit\u33F8\u3408\u340F\u3417\u0100ls\u33FD\u3404lsetm\xE9\u336Ahp;\u6A33parsl;\u69E4\u0100dl\u1463\u3414e;\u6323\u0100;e\u341C\u341D\u6AAA\u0100;s\u3422\u3423\u6AAC;\uC000\u2AAC\uFE00\u0180flp\u342E\u3433\u3442tcy;\u444C\u0100;b\u3438\u3439\u402F\u0100;a\u343E\u343F\u69C4r;\u633Ff;\uC000\u{1D564}a\u0100dr\u344D\u0402es\u0100;u\u3454\u3455\u6660it\xBB\u3455\u0180csu\u3460\u3479\u349F\u0100au\u3465\u346Fp\u0100;s\u1188\u346B;\uC000\u2293\uFE00p\u0100;s\u11B4\u3475;\uC000\u2294\uFE00u\u0100bp\u347F\u348F\u0180;es\u1197\u119C\u3486et\u0100;e\u1197\u348D\xF1\u119D\u0180;es\u11A8\u11AD\u3496et\u0100;e\u11A8\u349D\xF1\u11AE\u0180;af\u117B\u34A6\u05B0r\u0165\u34AB\u05B1\xBB\u117Car\xF2\u1148\u0200cemt\u34B9\u34BE\u34C2\u34C5r;\uC000\u{1D4C8}tm\xEE\xF1i\xEC\u3415ar\xE6\u11BE\u0100ar\u34CE\u34D5r\u0100;f\u34D4\u17BF\u6606\u0100an\u34DA\u34EDight\u0100ep\u34E3\u34EApsilo\xEE\u1EE0h\xE9\u2EAFs\xBB\u2852\u0280bcmnp\u34FB\u355E\u1209\u358B\u358E\u0480;Edemnprs\u350E\u350F\u3511\u3515\u351E\u3523\u352C\u3531\u3536\u6282;\u6AC5ot;\u6ABD\u0100;d\u11DA\u351Aot;\u6AC3ult;\u6AC1\u0100Ee\u3528\u352A;\u6ACB;\u628Alus;\u6ABFarr;\u6979\u0180eiu\u353D\u3552\u3555t\u0180;en\u350E\u3545\u354Bq\u0100;q\u11DA\u350Feq\u0100;q\u352B\u3528m;\u6AC7\u0100bp\u355A\u355C;\u6AD5;\u6AD3c\u0300;acens\u11ED\u356C\u3572\u3579\u357B\u3326ppro\xF8\u32FAurlye\xF1\u11FE\xF1\u11F3\u0180aes\u3582\u3588\u331Bppro\xF8\u331Aq\xF1\u3317g;\u666A\u0680123;Edehlmnps\u35A9\u35AC\u35AF\u121C\u35B2\u35B4\u35C0\u35C9\u35D5\u35DA\u35DF\u35E8\u35ED\u803B\xB9\u40B9\u803B\xB2\u40B2\u803B\xB3\u40B3;\u6AC6\u0100os\u35B9\u35BCt;\u6ABEub;\u6AD8\u0100;d\u1222\u35C5ot;\u6AC4s\u0100ou\u35CF\u35D2l;\u67C9b;\u6AD7arr;\u697Bult;\u6AC2\u0100Ee\u35E4\u35E6;\u6ACC;\u628Blus;\u6AC0\u0180eiu\u35F4\u3609\u360Ct\u0180;en\u121C\u35FC\u3602q\u0100;q\u1222\u35B2eq\u0100;q\u35E7\u35E4m;\u6AC8\u0100bp\u3611\u3613;\u6AD4;\u6AD6\u0180Aan\u361C\u3620\u362Drr;\u61D9r\u0100hr\u3626\u3628\xEB\u222E\u0100;o\u0A2B\u0A29war;\u692Alig\u803B\xDF\u40DF\u0BE1\u3651\u365D\u3660\u12CE\u3673\u3679\0\u367E\u36C2\0\0\0\0\0\u36DB\u3703\0\u3709\u376C\0\0\0\u3787\u0272\u3656\0\0\u365Bget;\u6316;\u43C4r\xEB\u0E5F\u0180aey\u3666\u366B\u3670ron;\u4165dil;\u4163;\u4442lrec;\u6315r;\uC000\u{1D531}\u0200eiko\u3686\u369D\u36B5\u36BC\u01F2\u368B\0\u3691e\u01004f\u1284\u1281a\u0180;sv\u3698\u3699\u369B\u43B8ym;\u43D1\u0100cn\u36A2\u36B2k\u0100as\u36A8\u36AEppro\xF8\u12C1im\xBB\u12ACs\xF0\u129E\u0100as\u36BA\u36AE\xF0\u12C1rn\u803B\xFE\u40FE\u01EC\u031F\u36C6\u22E7es\u8180\xD7;bd\u36CF\u36D0\u36D8\u40D7\u0100;a\u190F\u36D5r;\u6A31;\u6A30\u0180eps\u36E1\u36E3\u3700\xE1\u2A4D\u0200;bcf\u0486\u36EC\u36F0\u36F4ot;\u6336ir;\u6AF1\u0100;o\u36F9\u36FC\uC000\u{1D565}rk;\u6ADA\xE1\u3362rime;\u6034\u0180aip\u370F\u3712\u3764d\xE5\u1248\u0380adempst\u3721\u374D\u3740\u3751\u3757\u375C\u375Fngle\u0280;dlqr\u3730\u3731\u3736\u3740\u3742\u65B5own\xBB\u1DBBeft\u0100;e\u2800\u373E\xF1\u092E;\u625Cight\u0100;e\u32AA\u374B\xF1\u105Aot;\u65ECinus;\u6A3Alus;\u6A39b;\u69CDime;\u6A3Bezium;\u63E2\u0180cht\u3772\u377D\u3781\u0100ry\u3777\u377B;\uC000\u{1D4C9};\u4446cy;\u445Brok;\u4167\u0100io\u378B\u378Ex\xF4\u1777head\u0100lr\u3797\u37A0eftarro\xF7\u084Fightarrow\xBB\u0F5D\u0900AHabcdfghlmoprstuw\u37D0\u37D3\u37D7\u37E4\u37F0\u37FC\u380E\u381C\u3823\u3834\u3851\u385D\u386B\u38A9\u38CC\u38D2\u38EA\u38F6r\xF2\u03EDar;\u6963\u0100cr\u37DC\u37E2ute\u803B\xFA\u40FA\xF2\u1150r\u01E3\u37EA\0\u37EDy;\u445Eve;\u416D\u0100iy\u37F5\u37FArc\u803B\xFB\u40FB;\u4443\u0180abh\u3803\u3806\u380Br\xF2\u13ADlac;\u4171a\xF2\u13C3\u0100ir\u3813\u3818sht;\u697E;\uC000\u{1D532}rave\u803B\xF9\u40F9\u0161\u3827\u3831r\u0100lr\u382C\u382E\xBB\u0957\xBB\u1083lk;\u6580\u0100ct\u3839\u384D\u026F\u383F\0\0\u384Arn\u0100;e\u3845\u3846\u631Cr\xBB\u3846op;\u630Fri;\u65F8\u0100al\u3856\u385Acr;\u416B\u80BB\xA8\u0349\u0100gp\u3862\u3866on;\u4173f;\uC000\u{1D566}\u0300adhlsu\u114B\u3878\u387D\u1372\u3891\u38A0own\xE1\u13B3arpoon\u0100lr\u3888\u388Cef\xF4\u382Digh\xF4\u382Fi\u0180;hl\u3899\u389A\u389C\u43C5\xBB\u13FAon\xBB\u389Aparrows;\u61C8\u0180cit\u38B0\u38C4\u38C8\u026F\u38B6\0\0\u38C1rn\u0100;e\u38BC\u38BD\u631Dr\xBB\u38BDop;\u630Eng;\u416Fri;\u65F9cr;\uC000\u{1D4CA}\u0180dir\u38D9\u38DD\u38E2ot;\u62F0lde;\u4169i\u0100;f\u3730\u38E8\xBB\u1813\u0100am\u38EF\u38F2r\xF2\u38A8l\u803B\xFC\u40FCangle;\u69A7\u0780ABDacdeflnoprsz\u391C\u391F\u3929\u392D\u39B5\u39B8\u39BD\u39DF\u39E4\u39E8\u39F3\u39F9\u39FD\u3A01\u3A20r\xF2\u03F7ar\u0100;v\u3926\u3927\u6AE8;\u6AE9as\xE8\u03E1\u0100nr\u3932\u3937grt;\u699C\u0380eknprst\u34E3\u3946\u394B\u3952\u395D\u3964\u3996app\xE1\u2415othin\xE7\u1E96\u0180hir\u34EB\u2EC8\u3959op\xF4\u2FB5\u0100;h\u13B7\u3962\xEF\u318D\u0100iu\u3969\u396Dgm\xE1\u33B3\u0100bp\u3972\u3984setneq\u0100;q\u397D\u3980\uC000\u228A\uFE00;\uC000\u2ACB\uFE00setneq\u0100;q\u398F\u3992\uC000\u228B\uFE00;\uC000\u2ACC\uFE00\u0100hr\u399B\u399Fet\xE1\u369Ciangle\u0100lr\u39AA\u39AFeft\xBB\u0925ight\xBB\u1051y;\u4432ash\xBB\u1036\u0180elr\u39C4\u39D2\u39D7\u0180;be\u2DEA\u39CB\u39CFar;\u62BBq;\u625Alip;\u62EE\u0100bt\u39DC\u1468a\xF2\u1469r;\uC000\u{1D533}tr\xE9\u39AEsu\u0100bp\u39EF\u39F1\xBB\u0D1C\xBB\u0D59pf;\uC000\u{1D567}ro\xF0\u0EFBtr\xE9\u39B4\u0100cu\u3A06\u3A0Br;\uC000\u{1D4CB}\u0100bp\u3A10\u3A18n\u0100Ee\u3980\u3A16\xBB\u397En\u0100Ee\u3992\u3A1E\xBB\u3990igzag;\u699A\u0380cefoprs\u3A36\u3A3B\u3A56\u3A5B\u3A54\u3A61\u3A6Airc;\u4175\u0100di\u3A40\u3A51\u0100bg\u3A45\u3A49ar;\u6A5Fe\u0100;q\u15FA\u3A4F;\u6259erp;\u6118r;\uC000\u{1D534}pf;\uC000\u{1D568}\u0100;e\u1479\u3A66at\xE8\u1479cr;\uC000\u{1D4CC}\u0AE3\u178E\u3A87\0\u3A8B\0\u3A90\u3A9B\0\0\u3A9D\u3AA8\u3AAB\u3AAF\0\0\u3AC3\u3ACE\0\u3AD8\u17DC\u17DFtr\xE9\u17D1r;\uC000\u{1D535}\u0100Aa\u3A94\u3A97r\xF2\u03C3r\xF2\u09F6;\u43BE\u0100Aa\u3AA1\u3AA4r\xF2\u03B8r\xF2\u09EBa\xF0\u2713is;\u62FB\u0180dpt\u17A4\u3AB5\u3ABE\u0100fl\u3ABA\u17A9;\uC000\u{1D569}im\xE5\u17B2\u0100Aa\u3AC7\u3ACAr\xF2\u03CEr\xF2\u0A01\u0100cq\u3AD2\u17B8r;\uC000\u{1D4CD}\u0100pt\u17D6\u3ADCr\xE9\u17D4\u0400acefiosu\u3AF0\u3AFD\u3B08\u3B0C\u3B11\u3B15\u3B1B\u3B21c\u0100uy\u3AF6\u3AFBte\u803B\xFD\u40FD;\u444F\u0100iy\u3B02\u3B06rc;\u4177;\u444Bn\u803B\xA5\u40A5r;\uC000\u{1D536}cy;\u4457pf;\uC000\u{1D56A}cr;\uC000\u{1D4CE}\u0100cm\u3B26\u3B29y;\u444El\u803B\xFF\u40FF\u0500acdefhiosw\u3B42\u3B48\u3B54\u3B58\u3B64\u3B69\u3B6D\u3B74\u3B7A\u3B80cute;\u417A\u0100ay\u3B4D\u3B52ron;\u417E;\u4437ot;\u417C\u0100et\u3B5D\u3B61tr\xE6\u155Fa;\u43B6r;\uC000\u{1D537}cy;\u4436grarr;\u61DDpf;\uC000\u{1D56B}cr;\uC000\u{1D4CF}\u0100jn\u3B85\u3B87;\u600Dj;\u600C'.split("").map((c) => c.charCodeAt(0))
);

// node_modules/entities/dist/esm/decode-codepoint.js
var _a;
var decodeMap = /* @__PURE__ */ new Map([
  [0, 65533],
  // C1 Unicode control character reference replacements
  [128, 8364],
  [130, 8218],
  [131, 402],
  [132, 8222],
  [133, 8230],
  [134, 8224],
  [135, 8225],
  [136, 710],
  [137, 8240],
  [138, 352],
  [139, 8249],
  [140, 338],
  [142, 381],
  [145, 8216],
  [146, 8217],
  [147, 8220],
  [148, 8221],
  [149, 8226],
  [150, 8211],
  [151, 8212],
  [152, 732],
  [153, 8482],
  [154, 353],
  [155, 8250],
  [156, 339],
  [158, 382],
  [159, 376]
]);
var fromCodePoint = (
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition, n/no-unsupported-features/es-builtins
  (_a = String.fromCodePoint) !== null && _a !== void 0 ? _a : function(codePoint) {
    let output = "";
    if (codePoint > 65535) {
      codePoint -= 65536;
      output += String.fromCharCode(codePoint >>> 10 & 1023 | 55296);
      codePoint = 56320 | codePoint & 1023;
    }
    output += String.fromCharCode(codePoint);
    return output;
  }
);
function replaceCodePoint(codePoint) {
  var _a2;
  if (codePoint >= 55296 && codePoint <= 57343 || codePoint > 1114111) {
    return 65533;
  }
  return (_a2 = decodeMap.get(codePoint)) !== null && _a2 !== void 0 ? _a2 : codePoint;
}

// node_modules/entities/dist/esm/decode.js
var CharCodes;
(function(CharCodes2) {
  CharCodes2[CharCodes2["NUM"] = 35] = "NUM";
  CharCodes2[CharCodes2["SEMI"] = 59] = "SEMI";
  CharCodes2[CharCodes2["EQUALS"] = 61] = "EQUALS";
  CharCodes2[CharCodes2["ZERO"] = 48] = "ZERO";
  CharCodes2[CharCodes2["NINE"] = 57] = "NINE";
  CharCodes2[CharCodes2["LOWER_A"] = 97] = "LOWER_A";
  CharCodes2[CharCodes2["LOWER_F"] = 102] = "LOWER_F";
  CharCodes2[CharCodes2["LOWER_X"] = 120] = "LOWER_X";
  CharCodes2[CharCodes2["LOWER_Z"] = 122] = "LOWER_Z";
  CharCodes2[CharCodes2["UPPER_A"] = 65] = "UPPER_A";
  CharCodes2[CharCodes2["UPPER_F"] = 70] = "UPPER_F";
  CharCodes2[CharCodes2["UPPER_Z"] = 90] = "UPPER_Z";
})(CharCodes || (CharCodes = {}));
var TO_LOWER_BIT = 32;
var BinTrieFlags;
(function(BinTrieFlags2) {
  BinTrieFlags2[BinTrieFlags2["VALUE_LENGTH"] = 49152] = "VALUE_LENGTH";
  BinTrieFlags2[BinTrieFlags2["BRANCH_LENGTH"] = 16256] = "BRANCH_LENGTH";
  BinTrieFlags2[BinTrieFlags2["JUMP_TABLE"] = 127] = "JUMP_TABLE";
})(BinTrieFlags || (BinTrieFlags = {}));
function isNumber(code) {
  return code >= CharCodes.ZERO && code <= CharCodes.NINE;
}
function isHexadecimalCharacter(code) {
  return code >= CharCodes.UPPER_A && code <= CharCodes.UPPER_F || code >= CharCodes.LOWER_A && code <= CharCodes.LOWER_F;
}
function isAsciiAlphaNumeric(code) {
  return code >= CharCodes.UPPER_A && code <= CharCodes.UPPER_Z || code >= CharCodes.LOWER_A && code <= CharCodes.LOWER_Z || isNumber(code);
}
function isEntityInAttributeInvalidEnd(code) {
  return code === CharCodes.EQUALS || isAsciiAlphaNumeric(code);
}
var EntityDecoderState;
(function(EntityDecoderState2) {
  EntityDecoderState2[EntityDecoderState2["EntityStart"] = 0] = "EntityStart";
  EntityDecoderState2[EntityDecoderState2["NumericStart"] = 1] = "NumericStart";
  EntityDecoderState2[EntityDecoderState2["NumericDecimal"] = 2] = "NumericDecimal";
  EntityDecoderState2[EntityDecoderState2["NumericHex"] = 3] = "NumericHex";
  EntityDecoderState2[EntityDecoderState2["NamedEntity"] = 4] = "NamedEntity";
})(EntityDecoderState || (EntityDecoderState = {}));
var DecodingMode;
(function(DecodingMode2) {
  DecodingMode2[DecodingMode2["Legacy"] = 0] = "Legacy";
  DecodingMode2[DecodingMode2["Strict"] = 1] = "Strict";
  DecodingMode2[DecodingMode2["Attribute"] = 2] = "Attribute";
})(DecodingMode || (DecodingMode = {}));
var EntityDecoder = class {
  constructor(decodeTree, emitCodePoint, errors) {
    this.decodeTree = decodeTree;
    this.emitCodePoint = emitCodePoint;
    this.errors = errors;
    this.state = EntityDecoderState.EntityStart;
    this.consumed = 1;
    this.result = 0;
    this.treeIndex = 0;
    this.excess = 1;
    this.decodeMode = DecodingMode.Strict;
  }
  /** Resets the instance to make it reusable. */
  startEntity(decodeMode) {
    this.decodeMode = decodeMode;
    this.state = EntityDecoderState.EntityStart;
    this.result = 0;
    this.treeIndex = 0;
    this.excess = 1;
    this.consumed = 1;
  }
  /**
   * Write an entity to the decoder. This can be called multiple times with partial entities.
   * If the entity is incomplete, the decoder will return -1.
   *
   * Mirrors the implementation of `getDecoder`, but with the ability to stop decoding if the
   * entity is incomplete, and resume when the next string is written.
   *
   * @param input The string containing the entity (or a continuation of the entity).
   * @param offset The offset at which the entity begins. Should be 0 if this is not the first call.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  write(input, offset) {
    switch (this.state) {
      case EntityDecoderState.EntityStart: {
        if (input.charCodeAt(offset) === CharCodes.NUM) {
          this.state = EntityDecoderState.NumericStart;
          this.consumed += 1;
          return this.stateNumericStart(input, offset + 1);
        }
        this.state = EntityDecoderState.NamedEntity;
        return this.stateNamedEntity(input, offset);
      }
      case EntityDecoderState.NumericStart: {
        return this.stateNumericStart(input, offset);
      }
      case EntityDecoderState.NumericDecimal: {
        return this.stateNumericDecimal(input, offset);
      }
      case EntityDecoderState.NumericHex: {
        return this.stateNumericHex(input, offset);
      }
      case EntityDecoderState.NamedEntity: {
        return this.stateNamedEntity(input, offset);
      }
    }
  }
  /**
   * Switches between the numeric decimal and hexadecimal states.
   *
   * Equivalent to the `Numeric character reference state` in the HTML spec.
   *
   * @param input The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNumericStart(input, offset) {
    if (offset >= input.length) {
      return -1;
    }
    if ((input.charCodeAt(offset) | TO_LOWER_BIT) === CharCodes.LOWER_X) {
      this.state = EntityDecoderState.NumericHex;
      this.consumed += 1;
      return this.stateNumericHex(input, offset + 1);
    }
    this.state = EntityDecoderState.NumericDecimal;
    return this.stateNumericDecimal(input, offset);
  }
  addToNumericResult(input, start, end, base2) {
    if (start !== end) {
      const digitCount = end - start;
      this.result = this.result * Math.pow(base2, digitCount) + Number.parseInt(input.substr(start, digitCount), base2);
      this.consumed += digitCount;
    }
  }
  /**
   * Parses a hexadecimal numeric entity.
   *
   * Equivalent to the `Hexademical character reference state` in the HTML spec.
   *
   * @param input The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNumericHex(input, offset) {
    const startIndex = offset;
    while (offset < input.length) {
      const char = input.charCodeAt(offset);
      if (isNumber(char) || isHexadecimalCharacter(char)) {
        offset += 1;
      } else {
        this.addToNumericResult(input, startIndex, offset, 16);
        return this.emitNumericEntity(char, 3);
      }
    }
    this.addToNumericResult(input, startIndex, offset, 16);
    return -1;
  }
  /**
   * Parses a decimal numeric entity.
   *
   * Equivalent to the `Decimal character reference state` in the HTML spec.
   *
   * @param input The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNumericDecimal(input, offset) {
    const startIndex = offset;
    while (offset < input.length) {
      const char = input.charCodeAt(offset);
      if (isNumber(char)) {
        offset += 1;
      } else {
        this.addToNumericResult(input, startIndex, offset, 10);
        return this.emitNumericEntity(char, 2);
      }
    }
    this.addToNumericResult(input, startIndex, offset, 10);
    return -1;
  }
  /**
   * Validate and emit a numeric entity.
   *
   * Implements the logic from the `Hexademical character reference start
   * state` and `Numeric character reference end state` in the HTML spec.
   *
   * @param lastCp The last code point of the entity. Used to see if the
   *               entity was terminated with a semicolon.
   * @param expectedLength The minimum number of characters that should be
   *                       consumed. Used to validate that at least one digit
   *                       was consumed.
   * @returns The number of characters that were consumed.
   */
  emitNumericEntity(lastCp, expectedLength) {
    var _a2;
    if (this.consumed <= expectedLength) {
      (_a2 = this.errors) === null || _a2 === void 0 ? void 0 : _a2.absenceOfDigitsInNumericCharacterReference(this.consumed);
      return 0;
    }
    if (lastCp === CharCodes.SEMI) {
      this.consumed += 1;
    } else if (this.decodeMode === DecodingMode.Strict) {
      return 0;
    }
    this.emitCodePoint(replaceCodePoint(this.result), this.consumed);
    if (this.errors) {
      if (lastCp !== CharCodes.SEMI) {
        this.errors.missingSemicolonAfterCharacterReference();
      }
      this.errors.validateNumericCharacterReference(this.result);
    }
    return this.consumed;
  }
  /**
   * Parses a named entity.
   *
   * Equivalent to the `Named character reference state` in the HTML spec.
   *
   * @param input The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNamedEntity(input, offset) {
    const { decodeTree } = this;
    let current = decodeTree[this.treeIndex];
    let valueLength = (current & BinTrieFlags.VALUE_LENGTH) >> 14;
    for (; offset < input.length; offset++, this.excess++) {
      const char = input.charCodeAt(offset);
      this.treeIndex = determineBranch(decodeTree, current, this.treeIndex + Math.max(1, valueLength), char);
      if (this.treeIndex < 0) {
        return this.result === 0 || // If we are parsing an attribute
        this.decodeMode === DecodingMode.Attribute && // We shouldn't have consumed any characters after the entity,
        (valueLength === 0 || // And there should be no invalid characters.
        isEntityInAttributeInvalidEnd(char)) ? 0 : this.emitNotTerminatedNamedEntity();
      }
      current = decodeTree[this.treeIndex];
      valueLength = (current & BinTrieFlags.VALUE_LENGTH) >> 14;
      if (valueLength !== 0) {
        if (char === CharCodes.SEMI) {
          return this.emitNamedEntityData(this.treeIndex, valueLength, this.consumed + this.excess);
        }
        if (this.decodeMode !== DecodingMode.Strict) {
          this.result = this.treeIndex;
          this.consumed += this.excess;
          this.excess = 0;
        }
      }
    }
    return -1;
  }
  /**
   * Emit a named entity that was not terminated with a semicolon.
   *
   * @returns The number of characters consumed.
   */
  emitNotTerminatedNamedEntity() {
    var _a2;
    const { result, decodeTree } = this;
    const valueLength = (decodeTree[result] & BinTrieFlags.VALUE_LENGTH) >> 14;
    this.emitNamedEntityData(result, valueLength, this.consumed);
    (_a2 = this.errors) === null || _a2 === void 0 ? void 0 : _a2.missingSemicolonAfterCharacterReference();
    return this.consumed;
  }
  /**
   * Emit a named entity.
   *
   * @param result The index of the entity in the decode tree.
   * @param valueLength The number of bytes in the entity.
   * @param consumed The number of characters consumed.
   *
   * @returns The number of characters consumed.
   */
  emitNamedEntityData(result, valueLength, consumed) {
    const { decodeTree } = this;
    this.emitCodePoint(valueLength === 1 ? decodeTree[result] & ~BinTrieFlags.VALUE_LENGTH : decodeTree[result + 1], consumed);
    if (valueLength === 3) {
      this.emitCodePoint(decodeTree[result + 2], consumed);
    }
    return consumed;
  }
  /**
   * Signal to the parser that the end of the input was reached.
   *
   * Remaining data will be emitted and relevant errors will be produced.
   *
   * @returns The number of characters consumed.
   */
  end() {
    var _a2;
    switch (this.state) {
      case EntityDecoderState.NamedEntity: {
        return this.result !== 0 && (this.decodeMode !== DecodingMode.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
      }
      // Otherwise, emit a numeric entity if we have one.
      case EntityDecoderState.NumericDecimal: {
        return this.emitNumericEntity(0, 2);
      }
      case EntityDecoderState.NumericHex: {
        return this.emitNumericEntity(0, 3);
      }
      case EntityDecoderState.NumericStart: {
        (_a2 = this.errors) === null || _a2 === void 0 ? void 0 : _a2.absenceOfDigitsInNumericCharacterReference(this.consumed);
        return 0;
      }
      case EntityDecoderState.EntityStart: {
        return 0;
      }
    }
  }
};
function getDecoder(decodeTree) {
  let returnValue = "";
  const decoder = new EntityDecoder(decodeTree, (data) => returnValue += fromCodePoint(data));
  return function decodeWithTrie(input, decodeMode) {
    let lastIndex = 0;
    let offset = 0;
    while ((offset = input.indexOf("&", offset)) >= 0) {
      returnValue += input.slice(lastIndex, offset);
      decoder.startEntity(decodeMode);
      const length = decoder.write(
        input,
        // Skip the "&"
        offset + 1
      );
      if (length < 0) {
        lastIndex = offset + decoder.end();
        break;
      }
      lastIndex = offset + length;
      offset = length === 0 ? lastIndex + 1 : lastIndex;
    }
    const result = returnValue + input.slice(lastIndex);
    returnValue = "";
    return result;
  };
}
function determineBranch(decodeTree, current, nodeIndex, char) {
  const branchCount = (current & BinTrieFlags.BRANCH_LENGTH) >> 7;
  const jumpOffset = current & BinTrieFlags.JUMP_TABLE;
  if (branchCount === 0) {
    return jumpOffset !== 0 && char === jumpOffset ? nodeIndex : -1;
  }
  if (jumpOffset) {
    const value = char - jumpOffset;
    return value < 0 || value >= branchCount ? -1 : decodeTree[nodeIndex + value] - 1;
  }
  let lo = nodeIndex;
  let hi = lo + branchCount - 1;
  while (lo <= hi) {
    const mid = lo + hi >>> 1;
    const midValue = decodeTree[mid];
    if (midValue < char) {
      lo = mid + 1;
    } else if (midValue > char) {
      hi = mid - 1;
    } else {
      return decodeTree[mid + branchCount];
    }
  }
  return -1;
}
var htmlDecoder = /* @__PURE__ */ getDecoder(htmlDecodeTree);
function decodeHTMLStrict(htmlString) {
  return htmlDecoder(htmlString, DecodingMode.Strict);
}

// node_modules/entities/dist/esm/escape.js
var getCodePoint = (
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  String.prototype.codePointAt == null ? (c, index) => (c.charCodeAt(index) & 64512) === 55296 ? (c.charCodeAt(index) - 55296) * 1024 + c.charCodeAt(index + 1) - 56320 + 65536 : c.charCodeAt(index) : (
    // http://mathiasbynens.be/notes/javascript-encoding#surrogate-formulae
    (input, index) => input.codePointAt(index)
  )
);

// node_modules/entities/dist/esm/index.js
var EntityLevel;
(function(EntityLevel2) {
  EntityLevel2[EntityLevel2["XML"] = 0] = "XML";
  EntityLevel2[EntityLevel2["HTML"] = 1] = "HTML";
})(EntityLevel || (EntityLevel = {}));
var EncodingMode;
(function(EncodingMode2) {
  EncodingMode2[EncodingMode2["UTF8"] = 0] = "UTF8";
  EncodingMode2[EncodingMode2["ASCII"] = 1] = "ASCII";
  EncodingMode2[EncodingMode2["Extensive"] = 2] = "Extensive";
  EncodingMode2[EncodingMode2["Attribute"] = 3] = "Attribute";
  EncodingMode2[EncodingMode2["Text"] = 4] = "Text";
})(EncodingMode || (EncodingMode = {}));

// src/attachments/ImageEdits.ts
var import_obsidian2 = require("obsidian");

// src/attachments/RemoteLinks.ts
var pathApi = __toESM(require("path"));

// src/attachments/files.ts
var fs = __toESM(require("fs"));
var attachmentPattern = /\.(png|jpe?g|gif|webp|bmp|svg|avif|heic|pdf|mp3|m4a|ogg|wav|flac|webm|mp4|mov|mkv|ogv|3gp)$/i;
var imageExtensions = ["png", "jpg", "jpeg", "webp", "gif", "avif", "svg"];
function remoteType(name2) {
  const ext = /\.([^./]+)$/.exec(name2)?.[1].toLowerCase();
  return ext === "pdf" ? "pdf" : ext && imageExtensions.includes(ext) ? "image" : null;
}
function visiblePath(host, name2) {
  const config = host.app.vault.configDir;
  return !name2.split("/").some((part) => !part || part.startsWith(".")) && name2 !== config && !name2.startsWith(config + "/") && !host.isPreview(name2);
}
function editablePath(host, name2) {
  return visiblePath(host, name2) && !/(^|\/)~vault-version-control-history-preview-/.test(name2);
}
function fingerprint(s) {
  return [s.dev, s.ino, s.size, s.mtimeMs, s.ctimeMs, s.mode, s.nlink].join(":");
}
function standaloneStamp(host, name2) {
  if (!editablePath(host, name2)) throw new Error("Protected path.");
  const stat2 = fs.lstatSync(host.checkedPath(name2));
  if (!stat2.isFile() || stat2.nlink !== 1) throw new Error("Not a standalone file.");
  return fingerprint(stat2);
}

// src/attachments/StaticSvg.ts
var import_util = require("util");
var import_saxes = __toESM(require_saxes());
var svgNamespace = "http://www.w3.org/2000/svg";
var svgLimit = 2 * 1024 * 1024;
var elements = /* @__PURE__ */ new Set([
  "svg",
  "g",
  "defs",
  "title",
  "desc",
  "path",
  "circle",
  "ellipse",
  "line",
  "polygon",
  "polyline",
  "rect",
  "text",
  "tspan",
  "linearGradient",
  "radialGradient",
  "stop",
  "clipPath"
]);
var attributes = /* @__PURE__ */ new Set([
  "id",
  "class",
  "version",
  "viewBox",
  "preserveAspectRatio",
  "width",
  "height",
  "x",
  "y",
  "x1",
  "x2",
  "y1",
  "y2",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "fx",
  "fy",
  "fr",
  "dx",
  "dy",
  "d",
  "points",
  "transform",
  "pathLength",
  "rotate",
  "textLength",
  "lengthAdjust",
  "gradientUnits",
  "gradientTransform",
  "spreadMethod",
  "offset",
  "clipPathUnits",
  "role",
  "aria-label",
  "aria-labelledby",
  "aria-hidden",
  "focusable"
]);
var presentation = /* @__PURE__ */ new Set([
  "fill",
  "fill-rule",
  "fill-opacity",
  "stroke",
  "stroke-width",
  "stroke-opacity",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-dasharray",
  "stroke-dashoffset",
  "opacity",
  "color",
  "stop-color",
  "stop-opacity",
  "clip-path",
  "clip-rule",
  "vector-effect",
  "font-family",
  "font-size",
  "font-style",
  "font-weight",
  "letter-spacing",
  "text-anchor",
  "dominant-baseline",
  "display",
  "visibility",
  "shape-rendering",
  "paint-order"
]);
function reject() {
  throw new Error("Unsupported SVG");
}
function checkPaint(name2, value) {
  const v = value.trim();
  if (!presentation.has(name2)) reject();
  if (/^[a-zA-Z0-9#.,% +_-]+$/.test(v)) return;
  if (/^(?:rgb|hsl)a?\([0-9.,% +/-]+\)$/i.test(v)) return;
  if (["fill", "stroke", "clip-path"].includes(name2) && /^url\(#[a-zA-Z_][\w.-]*\)$/.test(v)) return;
  reject();
}
function validateStaticSvg(bytes) {
  if (!bytes.byteLength || bytes.byteLength > svgLimit) reject();
  const xml = new import_util.TextDecoder("utf-8", { fatal: true }).decode(bytes);
  const parser2 = new import_saxes.SaxesParser({ xmlns: true });
  let count = 0, depth = 0;
  for (const event of ["error", "doctype", "processinginstruction", "cdata"]) parser2.on(event, reject);
  parser2.on("xmldecl", (decl) => {
    if (decl.version !== "1.0" || decl.encoding && !/^utf-8$/i.test(decl.encoding)) reject();
  });
  parser2.on("opentag", (tag) => {
    if (++count > 2e4 || ++depth > 64 || count === 1 && tag.name !== "svg" || tag.uri !== svgNamespace || !elements.has(tag.name)) reject();
    for (const attr of Object.values(tag.attributes)) {
      const { name: name2, value } = attr;
      if (name2 === "xmlns" && value === svgNamespace) continue;
      if (name2 === "xmlns:xlink" && value === "http://www.w3.org/1999/xlink") continue;
      if (name2 === "xml:space" && /^(default|preserve)$/.test(value)) continue;
      if (attr.uri || attr.prefix) reject();
      if (name2 === "style") {
        for (const declaration of value.split(";")) {
          if (!declaration.trim()) continue;
          const parts = declaration.split(":");
          if (parts.length !== 2) reject();
          checkPaint(parts[0].trim(), parts[1]);
        }
      } else if (!attributes.has(name2)) checkPaint(name2, value);
    }
  });
  parser2.on("closetag", () => {
    depth--;
  });
  parser2.write(xml).close();
  if (!count || depth) reject();
}

// src/attachments/RemoteDownload.ts
var ipaddr = __toESM(require_ipaddr());
var dns = __toESM(require("dns"));
var https = __toESM(require("https"));
var net = __toESM(require("net"));
var fileLimit = 20 * 1024 * 1024;
var taskLimit = 10 * fileLimit;
var DownloadProblem = class extends Error {
};
var RetryDownload = class extends DownloadProblem {
};
function publicAddress(address) {
  if (!net.isIP(address)) return false;
  const ip = ipaddr.parse(address);
  if (ip.range() !== "unicast") return false;
  if (ip.kind() === "ipv4") return true;
  const bytes = ip.toByteArray();
  return (bytes[0] & 224) === 32 && !(bytes[0] === 32 && bytes[1] === 1 && bytes[2] <= 1) && !(bytes[0] === 63 && bytes[1] === 255 && bytes[2] < 16);
}
function checkRemote(url) {
  const host = url.hostname.replace(/^\[|\]$/g, "").replace(/\.$/, "");
  if (url.protocol !== "https:" || url.username || url.password || url.port || (net.isIP(host) ? !publicAddress(host) : !host.includes(".") || /\.(local|localhost|internal|home|lan|onion|arpa)$/i.test(host))) {
    throw new DownloadProblem("Requires a public HTTPS address on port 443 without login credentials.");
  }
}
var publicLookup = (host, options, done) => {
  const fail = (error) => done(error, void 0);
  dns.lookup(host, { all: true, order: "verbatim" }, (err, records) => {
    if (err || !records?.length) {
      fail(err?.code === "EAI_AGAIN" ? new RetryDownload("Temporary DNS failure.") : new DownloadProblem("DNS lookup failed. Check the host and network."));
      return;
    }
    if (records.some((r) => !publicAddress(r.address))) {
      fail(new DownloadProblem("Blocked non-public DNS answer. Check DNS or proxy settings, or choose a local copy."));
      return;
    }
    const eligible = records.filter((r) => !options.family || r.family === options.family);
    if (!eligible.length) {
      fail(new DownloadProblem("No compatible public address."));
      return;
    }
    if (options.all) done(null, eligible);
    else done(null, eligible[0].address, eligible[0].family);
  });
};
function validateMedia(bytes, type, kind) {
  const mime = type.split(";")[0].trim().toLowerCase();
  const start = bytes.subarray(0, 16).toString("hex");
  const tag = (a, b) => bytes.subarray(a, b).toString("latin1");
  let ext = "";
  if (kind === "pdf") {
    if (/^%PDF-[12]\.\d/.test(tag(0, 8)) && /%%EOF\s*$/.test(tag(-1024, bytes.length))) ext = "pdf";
  } else if (start.startsWith("89504e470d0a1a0a0000000d49484452") && bytes.length > 44 && tag(-8, -4) === "IEND") ext = "png";
  else if (start.startsWith("ffd8ff") && bytes.length > 16 && bytes.readUInt16BE(bytes.length - 2) === 65497) ext = "jpg";
  else if (/^GIF8[79]a/.test(tag(0, 6)) && bytes.length > 13 && bytes[bytes.length - 1] === 59) ext = "gif";
  else if (tag(0, 4) === "RIFF" && tag(8, 15) === "WEBPVP8" && bytes.readUInt32LE(4) + 8 === bytes.length) ext = "webp";
  else if (bytes.length >= 24 && tag(4, 8) === "ftyp" && /^(avif|avis)$/.test(tag(8, 12)) && bytes.readUInt32BE(0) <= bytes.length) ext = "avif";
  if (kind === "image" && !ext && (mime === "image/svg+xml" || !mime || mime === "application/octet-stream")) {
    if (bytes.length > svgLimit) throw new DownloadProblem("SVG exceeds the 2 MiB limit.");
    try {
      validateStaticSvg(bytes);
    } catch {
      throw new DownloadProblem("Unsupported or unsafe SVG. Choose a static UTF-8 SVG without scripts or external content.");
    }
    ext = "svg";
  }
  const expected = ext === "pdf" ? "application/pdf" : "image/" + (ext === "jpg" ? "jpeg" : ext === "svg" ? "svg+xml" : ext);
  if (!ext || mime && mime !== expected && mime !== "application/octet-stream" && !(ext === "jpg" && mime === "image/jpg")) {
    throw new DownloadProblem("Unsupported, incomplete or mismatched content.");
  }
  return ext;
}
function svgPath(name2) {
  try {
    return /\.svg\/*$/i.test(decodeURIComponent(name2).trim());
  } catch {
    return false;
  }
}
async function requestMedia(url, kind, signal, budget) {
  const expectSvg = kind === "image" && svgPath(url.pathname);
  for (let hop = 0; hop <= 4; hop++) {
    checkRemote(url);
    if (signal.aborted) throw new DownloadProblem("Cancelled.");
    if (budget.remaining <= 0) throw new DownloadProblem("Batch download limit reached.");
    const response = await new Promise((resolve2, reject2) => {
      const options = {
        method: "GET",
        agent: false,
        autoSelectFamily: true,
        lookup: publicLookup,
        signal,
        headers: { "Accept-Encoding": "identity", Accept: kind === "pdf" ? "application/pdf" : "image/*" }
      };
      const request2 = https.request(url, options, resolve2);
      request2.on("error", (e) => {
        if (e instanceof DownloadProblem) reject2(e);
        else if (["ECONNRESET", "ETIMEDOUT", "EAI_AGAIN", "EHOSTUNREACH", "ENETUNREACH"].includes(e.code)) {
          reject2(new RetryDownload("Temporary network failure."));
        } else if (/CERT|TLS|SSL|SELF_SIGNED|UNABLE_TO_VERIFY/.test(e.code || "")) {
          reject2(new DownloadProblem("TLS verification failed. Check the server certificate or proxy."));
        } else reject2(new DownloadProblem("Connection failed. Check the host or network."));
      });
      request2.end();
    });
    try {
      const status = response.statusCode;
      if ([301, 302, 303, 307, 308].includes(status) && response.headers.location) {
        try {
          url = new URL(response.headers.location, url);
        } catch {
          throw new DownloadProblem("Invalid redirect.");
        }
        continue;
      }
      if ([502, 503, 504].includes(status)) throw new RetryDownload("HTTP " + status + " after retries.");
      if (status !== 200) throw new DownloadProblem(Number.isInteger(status) ? "HTTP " + status : "Invalid HTTP response.");
      const expected = Number(response.headers["content-length"] ?? -1);
      const type = response.headers["content-type"] || "";
      const limit = expectSvg || /^image\/svg\+xml\s*(?:;|$)/i.test(type) ? svgLimit : fileLimit;
      if (expected > limit || expected > budget.remaining) throw new DownloadProblem("Download exceeds size limit.");
      const chunks = [];
      let size2 = 0;
      for await (const chunk of response) {
        if (!Buffer.isBuffer(chunk)) throw new DownloadProblem("Expected binary data.");
        if (signal.aborted) throw new DownloadProblem("Cancelled.");
        size2 += chunk.length;
        budget.remaining -= chunk.length;
        if (size2 > limit || budget.remaining < 0) throw new DownloadProblem("Download exceeds size limit.");
        chunks.push(chunk);
      }
      if (expected >= 0 && size2 !== expected) throw new DownloadProblem("Incomplete download.");
      const bytes = Buffer.concat(chunks);
      const ext = validateMedia(bytes, type, kind);
      if (expectSvg && ext !== "svg") throw new DownloadProblem("Expected a static SVG.");
      return { bytes, ext };
    } finally {
      response.destroy();
    }
  }
  throw new DownloadProblem("Too many redirects.");
}
async function downloadMedia(href, kind, signal, budget) {
  if (signal.aborted) throw new DownloadProblem("Cancelled.");
  const controller = new AbortController();
  const stop = () => controller.abort();
  signal.addEventListener("abort", stop, { once: true });
  const timer = window.setTimeout(stop, 3e4);
  try {
    for (let attempt = 0; ; attempt++) {
      try {
        return await requestMedia(new URL(href), kind, controller.signal, budget);
      } catch (e) {
        if (controller.signal.aborted) throw new DownloadProblem(signal.aborted ? "Cancelled." : "Download timed out.");
        if (attempt >= 2 || !(e instanceof RetryDownload)) throw e;
        await new Promise((resolve2) => window.setTimeout(resolve2, 300 * (attempt + 1)));
      }
    }
  } finally {
    window.clearTimeout(timer);
    signal.removeEventListener("abort", stop);
  }
}
async function readLocalCopy(file, kind) {
  if (!file.size || file.size > fileLimit) throw new DownloadProblem("Choose a nonempty file up to 20 MiB.");
  const expectSvg = svgPath(file.name || "") || file.type === "image/svg+xml";
  if (expectSvg && file.size > svgLimit) throw new DownloadProblem("SVG exceeds the 2 MiB limit.");
  const bytes = Buffer.from(await file.arrayBuffer());
  if (bytes.length !== file.size) throw new DownloadProblem("Local file changed. Select it again.");
  const ext = validateMedia(bytes, file.type, kind);
  if (expectSvg && ext !== "svg") throw new DownloadProblem("Expected a static SVG.");
  return { bytes, ext };
}

// src/attachments/RemoteLinks.ts
var posix2 = pathApi.posix;
function referenceKey(label) {
  return label.slice(1, -1).trim().replace(/\s+/g, " ").toLowerCase();
}
function excludedRanges(body, tree) {
  const ranges = [];
  if (!body.includes("%%") && !body.includes("$")) return ranges;
  const tokens = [];
  tree.iterate({ enter(node) {
    if (["InlineCode", "FencedCode", "CodeBlock", "URL", "Escape"].includes(node.name)) {
      tokens.push([node.from, node.to]);
      return false;
    }
  } });
  let token = 0, delimiter2 = "", start = 0;
  for (const match of body.matchAll(/%%|\$\$?/g)) {
    const at = match.index;
    while (token < tokens.length && tokens[token][1] <= at) token++;
    if (tokens[token]?.[0] <= at) continue;
    const mark = match[0];
    if (delimiter2 === "$" && (mark !== "$" || body.slice(start, at).includes("\n"))) delimiter2 = "";
    if (delimiter2) {
      if (delimiter2 !== mark || mark === "$" && /\s/.test(body[at - 1])) continue;
      ranges.push([start, at + mark.length]);
      delimiter2 = "";
    } else if (mark !== "$" || !/\s/.test(body[at + 1] || " ")) {
      start = at;
      delimiter2 = mark;
    }
  }
  if (delimiter2 === "%%" || delimiter2 === "$$") ranges.push([start, body.length]);
  return ranges;
}
function remoteLinks(text) {
  const links = [];
  let skipped = 0;
  const yaml = /^\uFEFF?---[ \t]*\r?\n[\s\S]*?\n(?:---|\.\.\.)[ \t]*(?:\r?\n|$)/.exec(text);
  const start = yaml?.[0].length || 0;
  const body = text.slice(start);
  const images = /* @__PURE__ */ new Set();
  const references = /* @__PURE__ */ new Set();
  const definitions = /* @__PURE__ */ new Map();
  const duplicates = /* @__PURE__ */ new Set();
  const add = (from, to, embed, wiki = false) => {
    if (body[from] === "<" && body[to - 1] === ">") {
      from++;
      to--;
    }
    const raw = body.slice(from, to);
    if (!/^https?:\/\//i.test(raw)) return;
    try {
      const url = new URL(raw.replace(/&amp;/gi, "&").replace(/\\([()])/g, "$1"));
      const name2 = decodeURIComponent(url.pathname).replace(/\/+$/, "").split("/").pop().trim();
      const kind = remoteType(name2);
      if (!kind) {
        if (!embed) return;
        if (name2.includes(".")) {
          skipped++;
          return;
        }
      }
      checkRemote(url);
      const hash2 = raw.indexOf("#");
      const fragment = hash2 < 0 ? "" : raw.slice(hash2);
      url.hash = "";
      links.push({ from: from + start, to: to + start, href: url.href, fragment, kind: kind || "image", wiki });
    } catch {
      skipped++;
    }
  };
  const tree = parser.parse(body);
  const excluded = excludedRanges(body, tree);
  let cursor = 0;
  tree.iterate({ enter(node) {
    const image = node.name === "Image";
    if (!image && node.name !== "Link" && node.name !== "LinkReference") return;
    while (cursor < excluded.length && excluded[cursor][1] <= node.from) cursor++;
    if (excluded[cursor]?.[0] < node.to) return false;
    const target = node.node.getChild("URL");
    const label = node.node.getChild("LinkLabel");
    if (node.name === "LinkReference") {
      if (!target || !label) return;
      const id2 = referenceKey(body.slice(label.from, label.to));
      if (definitions.has(id2)) duplicates.add(id2);
      definitions.set(id2, target);
    } else if (target) {
      add(target.from, target.to, image);
    } else {
      const whole = body.slice(node.from, node.to);
      const wiki = /^!\[\[(https?:\/\/[^|\]\n]+)(?:\|[^\]\n]*)?\]\]$/i.exec(whole);
      if (image && wiki) {
        const length = wiki[1].length - (wiki[1].endsWith("\\") && whole.includes("\\|") ? 1 : 0);
        add(node.from + 3, node.from + 3 + length, true, true);
        return false;
      }
      const alt = node.node.getChildren("LinkMark")[1];
      if (alt) {
        const id2 = referenceKey(label && label.to - label.from > 2 ? body.slice(label.from, label.to) : body.slice(node.from + (image ? 1 : 0), alt.to));
        references.add(id2);
        if (image) images.add(id2);
      }
    }
  } });
  for (const [id2, target] of definitions) {
    if (!duplicates.has(id2) && references.has(id2)) add(target.from, target.to, images.has(id2));
  }
  return { links, skipped };
}
function localTarget(source2, target, link) {
  if (link.wiki) {
    if (/[[\]#|^]/.test(target)) throw new Error("Cannot safely encode this Wiki link.");
    return target + link.fragment;
  }
  const relative3 = posix2.relative("/" + posix2.dirname(source2), "/" + target);
  return relative3.split("/").map((part) => encodeURIComponent(part).replace(/[!'()*]/g, (ch) => "%" + ch.charCodeAt(0).toString(16).toUpperCase())).join("/") + link.fragment;
}
function attachmentName(href, ext, digest2) {
  let stem = "";
  try {
    stem = decodeURIComponent(new URL(href).pathname.split("/").pop() || "");
  } catch {
  }
  stem = stem.replace(/\.[a-z0-9]{1,8}$/i, "").normalize("NFC").replace(/[^\p{L}\p{N} _-]/gu, "-").replace(/^[- ]+|[- ]+$/g, "").slice(0, 60).trim();
  if (!stem || /^(con|prn|aux|nul|com\d|lpt\d)$/i.test(stem)) stem = "attachment";
  return stem + "-" + digest2.slice(0, 10) + "." + ext;
}

// src/attachments/AttachmentReferences.ts
var key = (s) => s.normalize("NFC").toLowerCase();
var basename = (s) => s.slice(s.lastIndexOf("/") + 1);
function isDrawing(source2, text) {
  return /\.(canvas|excalidraw)(\.(md|markdown))?$/i.test(source2) || /^[\t ]*["']?excalidraw-plugin["']?[\t ]*:/mi.test(text);
}
function decode(s) {
  try {
    return decodeURIComponent(s);
  } catch {
    return s.replace(/(?:%[0-9a-f]{2})+/gi, (part) => {
      try {
        return decodeURIComponent(part);
      } catch {
        return part;
      }
    });
  }
}
function relative(source2, target) {
  const parts = target.startsWith("/") ? [] : source2.split("/").slice(0, -1);
  for (const part of target.split("/")) {
    if (part === "..") parts.pop();
    else if (part && part !== ".") parts.push(part);
  }
  return parts.join("/");
}
var AttachmentReferences = class {
  constructor(paths, cache, observe) {
    this.cache = cache;
    this.observe = observe;
    this.names = /* @__PURE__ */ new Map();
    this.paths = /* @__PURE__ */ new Set();
    this.lengths = /* @__PURE__ */ new Set();
    this.findings = /* @__PURE__ */ new Map();
    this.currentSource = "";
    for (const target of paths) {
      const name2 = key(basename(target));
      this.lengths.add(name2.length);
      const group = this.names.get(name2) || [];
      group.push(target);
      this.names.set(name2, group);
      this.paths.add(target);
    }
  }
  get(target) {
    return this.findings.get(target);
  }
  mark(target, category, reason) {
    this.observe?.(target, this.currentSource, category);
    const old = this.findings.get(target);
    if (!old || category === "Referenced" || category === "Protected" && old.category === "Uncertain") {
      this.findings.set(target, { category, reason });
    }
  }
  resolve(source2, raw, kind) {
    if (/^(?:https?:|data:|mailto:|\/\/)/i.test(raw.trim())) return;
    if (this.paths.has(raw)) this.mark(raw, kind, source2);
    const link = raw.trim().split(/[|#?]/, 1)[0].replace(/\\([ ()[\]#])/g, "$1").replace(/\\/g, "/");
    for (const candidate of /* @__PURE__ */ new Set([raw, link, decode(link).trim()])) {
      this.resolveCandidate(source2, candidate, kind);
    }
  }
  resolveCandidate(source2, decoded, kind) {
    if (!decoded) return;
    const candidates2 = this.names.get(key(basename(decoded))) || [];
    const resolved = this.cache.getFirstLinkpathDest(decoded, source2)?.path;
    if (resolved && this.paths.has(resolved)) this.mark(resolved, kind, source2);
    if (!candidates2.length) return;
    const direct = key(decoded.replace(/^\//, ""));
    const local = key(relative(source2, decoded));
    const matches = candidates2.filter((p) => key(p) === local || key(p) === direct);
    const ambiguous = candidates2.length > 1 && !decoded.includes("/");
    for (const p of candidates2) {
      if (ambiguous || matches.length > 1) {
        this.mark(p, "Uncertain", "Ambiguous name in " + source2);
      } else if (matches.includes(p) || !decoded.includes("/") && candidates2.length === 1) {
        this.mark(p, kind, source2);
      } else if (!matches.length && !resolved) {
        this.mark(p, "Uncertain", "Unresolved path in " + source2);
      }
    }
  }
  add(file, text, projected = false) {
    const source2 = this.currentSource = file.path;
    const drawing = isDrawing(source2, text);
    const kind = drawing ? "Protected" : "Referenced";
    if (/\.(canvas|excalidraw)$/i.test(source2)) {
      const data = parseRecord(text);
      if ((data.nodes !== void 0 || /\.canvas$/i.test(source2)) && !Array.isArray(data.nodes)) {
        throw new Error("Cannot inspect drawing: " + source2);
      }
      for (const node of data.nodes ?? []) {
        if (!isRecord(node)) throw new Error("Cannot inspect drawing: " + source2);
        if (typeof node.file === "string") this.resolve(source2, node.file, "Protected");
        if (typeof node.text === "string") this.readLinks(source2, node.text, "Protected");
      }
    } else if (!projected) {
      const meta2 = this.cache.getFileCache(file);
      if (!meta2 && /\.md$/i.test(source2)) throw new Error("Waiting for the Markdown index: " + source2);
      for (const target of Object.keys(this.cache.resolvedLinks[source2] || {})) {
        if (this.paths.has(target)) this.mark(target, kind, source2);
      }
      for (const link of [...meta2?.links || [], ...meta2?.embeds || [], ...meta2?.frontmatterLinks || []]) {
        this.resolve(source2, link.link, kind);
      }
      for (const link of Object.keys(this.cache.unresolvedLinks[source2] || {})) this.resolve(source2, link, "Uncertain");
    }
    this.readLinks(source2, text, kind);
  }
  readLinks(source2, text, kind) {
    const patterns = [
      /\[\[([^\]\n]+)\]\]/g,
      /\]\(\s*(?:<([^>\n]+)>|((?:\\.|\([^()\n]*\)|[^()\\\n])+?)(?:\s+["'][^"']*["'])?\s*\))/g,
      /^\s*\[[^\]\n]+\]:[ \t]*(?:<([^>\n]+)>|(\S+))/gm,
      /\b(?:src|href|poster|data)\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))/gi,
      /\burl\(\s*["']?([^"')\n]+)["']?\s*\)/gi
    ];
    const normalized = decodeHTMLStrict(text);
    if (normalized !== text) this.protectNames(source2, key(text));
    for (const pattern of patterns) {
      for (const m of normalized.matchAll(pattern)) this.resolve(source2, m[1] || m[2] || m[3] || "", kind);
    }
    const yaml = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(normalized);
    if (yaml) for (const m of yaml[1].matchAll(/^[ \t]*(?:[^:\n]+:|-)[ \t]*["']?([^"'\n]+?)["']?[ \t]*$/gm)) {
      this.resolve(source2, m[1], "Protected");
    }
    const literal2 = normalized.replace(/https?:\/\/[^\s<>"\x27\])]+/gi, " ");
    for (const raw of /* @__PURE__ */ new Set([literal2, decode(literal2)])) this.protectNames(source2, key(raw.replace(/\\([ ()[\]#])/g, "$1")));
  }
  protectNames(source2, raw) {
    for (const m of raw.matchAll(/\.[a-z0-9]{2,5}\b/g)) {
      const end = m.index + m[0].length;
      for (const length of this.lengths) {
        if (length > end) continue;
        const group = this.names.get(raw.slice(end - length, end));
        if (group) for (const path7 of group) this.mark(path7, "Uncertain", "Possible reference in " + source2);
      }
    }
  }
};

// src/attachments/ImageEdits.ts
var fs2 = __toESM(require("fs"));
var path = __toESM(require("path"));
var imagePattern = /\.(?:png|jpe?g|gif|webp|bmp|svg|avif|heic)$/i;
var digest = (text) => cryptoApi.createHash("sha256").update(text).digest("hex");
function imageSpans(text) {
  const start = /^\uFEFF?---[ \t]*\r?\n[\s\S]*?\n(?:---|\.\.\.)[ \t]*(?:\r?\n|$)/.exec(text)?.[0].length || 0;
  const body = text.slice(start);
  const tree = parser.parse(body);
  const excluded = excludedRanges(body, tree);
  const result = [];
  function add(from, to, raw) {
    if (excluded.some(([a, b]) => a < to && b > from)) return;
    const target = decodeHTMLStrict(raw.trim().replace(/\\([ ()[\]#])/g, "$1"));
    if (!/^https?:\/\//i.test(target) && (!imagePattern.test(target.split(/[?#]/)[0]) || /^(?:[a-z][\w+.-]*:|\/\/)/i.test(target))) return;
    result.push({ from: from + start, to: to + start, target });
  }
  tree.iterate({ enter(node) {
    const { from, to, name: name2 } = node;
    if (name2 === "Image") {
      const wiki = /^!\[\[([^\]\n|]+?)(?:\\?\|[^\]\n]*)?\]\]$/.exec(body.slice(from, to));
      const url = node.node.getChild("URL");
      if (wiki) add(from, to, wiki[1]);
      else if (url) add(from, to, body.slice(url.from, url.to).replace(/^<|>$/g, ""));
      return false;
    }
    if (name2 === "HTMLTag" || name2 === "HTMLBlock") {
      const html = body.slice(from, to);
      if (/<!--|<(script|style|pre|code|textarea)\b/i.test(html)) return false;
      for (const m of html.matchAll(/<img\b(?:[^<>"']|"[^"]*"|'[^']*')*>/gi)) {
        const src = /\ssrc\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))/i.exec(m[0]);
        if (src) add(from + m.index, from + m.index + m[0].length, src[1] || src[2] || src[3]);
      }
      return false;
    }
  } });
  return result;
}
function patchFor(name2, text, spans) {
  let after = "", end = 0;
  const removed = spans.map(({ from, to }) => {
    if (from < end || to <= from || to > text.length) throw new Error("Invalid image position.");
    after += text.slice(end, from);
    end = to;
    return { from, raw: text.slice(from, to) };
  });
  after += text.slice(end);
  return { patch: { name: name2, before: digest(text), after: digest(after), removed }, after };
}
function transform(text, patch, restore) {
  if (digest(text) !== (restore ? patch.after : patch.before)) throw new Error("Note changed: " + patch.name);
  const items = restore ? patch.removed : [...patch.removed].reverse();
  for (const { from, raw } of items) {
    if (from > text.length || !restore && text.slice(from, from + raw.length) !== raw) throw new Error("Image position changed.");
    text = text.slice(0, from) + (restore ? raw : "") + text.slice(restore ? from : from + raw.length);
  }
  if (digest(text) !== (restore ? patch.before : patch.after)) throw new Error("Invalid image record.");
  if (restore) {
    const spans = imageSpans(text);
    if (!items.every(({ from, raw }) => spans.some((s) => s.from === from && s.to === from + raw.length)))
      throw new Error("Invalid image markup.");
  }
  return text;
}
function safeNote(host, name2) {
  if (!/\.(md|markdown)$/i.test(name2) || isDrawing(name2, "")) throw new Error("Unsupported note.");
  const stamp = standaloneStamp(host, name2);
  let dir = host.root;
  for (const part of name2.split("/").slice(0, -1)) {
    dir = path.join(dir, part);
    if (fs2.lstatSync(path.join(dir, ".git"), { throwIfNoEntry: false })) throw new Error("Nested repository.");
  }
  return stamp;
}
async function editorsReady(host) {
  for (let i = 0; ; i++) {
    try {
      host.checkReady();
      return;
    } catch (e) {
      if (i >= 20 || !/Unsaved editor/.test(failureMessage(e))) throw e;
      await new Promise((resolve2) => window.setTimeout(resolve2, 50));
    }
  }
}
async function editNotes(host, patches, restore, signal, commit) {
  const { vault } = host.app;
  const changes = [];
  for (const patch of patches) {
    const file = vault.getAbstractFileByPath(patch.name);
    if (!(file instanceof import_obsidian2.TFile) || signal.aborted) throw new Error("Missing note or cancelled.");
    const stamp = safeNote(host, patch.name);
    const text = await vault.read(file);
    if (isDrawing(file.path, text)) throw new Error("Drawing notes are protected.");
    transform(text, patch, restore);
    changes.push({ file, stamp, patch });
  }
  const applied = [];
  const write = async (item, rollback = false) => {
    const { file, stamp, patch } = item;
    await editorsReady(host);
    await vault.process(file, (text) => {
      host.checkReady();
      const current = safeNote(host, patch.name);
      if (file.path !== patch.name || vault.getAbstractFileByPath(patch.name) !== file || !rollback && (current !== stamp || signal.aborted)) throw new Error("Note changed or cancelled.");
      return transform(text, patch, rollback ? !restore : restore);
    });
  };
  try {
    for (const change of changes) {
      await write(change);
      applied.push(change);
    }
    await editorsReady(host);
    if (signal.aborted) throw new Error("Cancelled.");
    await commit();
  } catch (e) {
    const failed = [];
    for (const item of applied.reverse()) {
      try {
        await write(item, true);
      } catch {
        failed.push(item.patch.name);
      }
    }
    if (failed.length) throw new Error("Rollback incomplete. Check " + failed.join(", "));
    throw e;
  }
}

// src/attachments/AttachmentFolders.ts
var fs3 = __toESM(require("fs"));
var path2 = __toESM(require("path"));
function attachmentRoot(host) {
  const setting = host.app.vault.getConfig?.("attachmentFolderPath");
  if (typeof setting !== "string" || !setting || setting === "/" || setting === "." || setting.startsWith("./")) return "attachments";
  const parts = [];
  for (const part of setting.replace(/\/+$/, "").split("/")) {
    if (/[{}$]/.test(part)) break;
    if (!part || part.startsWith(".") || /[\\:]/.test(part)) return "attachments";
    parts.push(part);
  }
  return parts.join("/") || "attachments";
}
function folderIdentity(info) {
  return [info.dev, info.ino, info.birthtimeMs].join(":");
}
function folderPlan(folders, moved) {
  const gone = new Set(moved?.map((name2) => name2.normalize("NFC")));
  const plan = [];
  for (let i = folders.length - 1; i >= 0; i--) {
    const folder = folders[i];
    if (moved && !folder.children.length) continue;
    if (folder.children.every((child) => gone.has((folder.path + "/" + child).normalize("NFC")))) {
      gone.add(folder.path.normalize("NFC"));
      plan.push(folder);
    }
  }
  return plan;
}
function checkedDirectory(host, name2, root) {
  if (!name2.startsWith(root + "/") || !visiblePath(host, name2) || /[\\:]/.test(name2))
    throw new Error("Outside the attachment folder.");
  const absolute = host.checkedPath(name2);
  let prefix = "";
  for (const part of name2.split("/")) {
    prefix = prefix ? prefix + "/" + part : part;
    const dir = host.checkedPath(prefix);
    const info = fs3.lstatSync(dir, { throwIfNoEntry: false });
    if (info && !info.isDirectory()) throw new Error("Unsafe folder.");
    if (info && fs3.lstatSync(path2.join(dir, ".git"), { throwIfNoEntry: false }))
      throw new Error("Nested repository.");
  }
  return absolute;
}
async function removeFolders(host, folders, signal, progress, notePaths) {
  const removed = [], skipped = [];
  const root = attachmentRoot(host);
  const ordered = [...folders].sort((a, b) => b.path.split("/").length - a.path.split("/").length);
  for (const [i, folder] of ordered.entries()) {
    if (i && i % 32 === 0) await new Promise((resolve2) => window.setTimeout(resolve2, 0));
    progress("Removing empty folders \xB7 " + (i + 1) + " / " + ordered.length);
    if (signal.aborted) break;
    host.checkReady(notePaths);
    try {
      const absolute = checkedDirectory(host, folder.path, root);
      const info = fs3.lstatSync(absolute);
      if (!info.isDirectory() || folderIdentity(info) !== folder.identity || fs3.readdirSync(absolute).length)
        throw new Error("Changed or not empty.");
      fs3.rmdirSync(absolute);
      removed.push(folder.path);
    } catch (e) {
      skipped.push(folder.path + " \xB7 " + failureMessage(e));
    }
  }
  return { removed, skipped };
}
function ensureRestoreParents(host, name2) {
  const root = attachmentRoot(host);
  let prefix = "";
  for (const part of name2.split("/").slice(0, -1)) {
    prefix = prefix ? prefix + "/" + part : part;
    const dir = host.checkedPath(prefix);
    if (!fs3.lstatSync(dir, { throwIfNoEntry: false })) {
      checkedDirectory(host, prefix, root);
      fs3.mkdirSync(dir);
    }
    if (!fs3.lstatSync(dir).isDirectory() || fs3.lstatSync(path2.join(dir, ".git"), { throwIfNoEntry: false }))
      throw new Error("Unsafe or nested repository folder.");
  }
}

// src/git/restore.ts
var import_child_process = require("child_process");
var import_crypto = require("crypto");
var fs4 = __toESM(require("fs"));
var RestoreSafetyError = class extends Error {
  constructor(message, backupPath) {
    super(message);
    this.backupPath = backupPath;
  }
};
function fileStamp(stat2) {
  if (!stat2.isFile()) throw new Error("Target is not a regular file.");
  return [stat2.dev, stat2.ino, stat2.mode, stat2.size, stat2.ctimeMs, stat2.mtimeMs].join(":");
}
function verifyTarget(absolute, snapshot) {
  if (snapshot.exists && snapshot.stamp !== fileStamp(fs4.lstatSync(absolute))) {
    throw new Error("File changed before replacement. Review and retry.");
  }
}
function sameFile(a, b) {
  return a.isFile() && b.isFile() && a.dev === b.dev && a.ino === b.ino && a.mode === b.mode && a.size === b.size && a.ctimeMs === b.ctimeMs && a.mtimeMs === b.mtimeMs;
}
async function restoreSnapshot(absolute, blobId) {
  let stat2;
  try {
    stat2 = fs4.lstatSync(absolute);
  } catch (error) {
    if (errorCode(error) !== "ENOENT" || blobId) throw error;
    return { exists: false, stamp: null, sha256: null, dev: null, ino: null, mode: null };
  }
  if (!stat2.isFile()) throw new Error("Target is not a regular file.");
  const handle = await fs4.promises.open(absolute, fs4.constants.O_RDONLY | (fs4.constants.O_NOFOLLOW || 0));
  try {
    const before = await handle.stat();
    if (!sameFile(stat2, before)) throw new Error("File changed before verification.");
    const digest2 = (0, import_crypto.createHash)("sha256");
    const gitDigest = blobId && (0, import_crypto.createHash)(blobId.length === 40 ? "sha1" : "sha256").update(`blob ${before.size}\0`);
    const chunk = Buffer.allocUnsafe(256 * 1024);
    let total2 = 0;
    while (total2 < before.size) {
      const { bytesRead } = await handle.read(chunk, 0, Math.min(chunk.length, before.size - total2), total2);
      if (!bytesRead) throw new Error("File changed during verification.");
      total2 += bytesRead;
      const bytes = chunk.subarray(0, bytesRead);
      digest2.update(bytes);
      gitDigest?.update(bytes);
    }
    if (!sameFile(before, await handle.stat()) || !sameFile(before, fs4.lstatSync(absolute))) {
      throw new Error("File changed during verification.");
    }
    if (gitDigest && gitDigest.digest("hex") !== blobId) throw new Error("Restored content does not match the Git blob.");
    return { exists: true, stamp: fileStamp(before), sha256: digest2.digest("hex"), dev: before.dev, ino: before.ino, mode: before.mode & 511 };
  } finally {
    await handle.close();
  }
}
async function writeRestoreBlob(executable, cwd, blobId, handle) {
  await new Promise((resolve2, reject2) => {
    const child = (0, import_child_process.spawn)(executable, ["cat-file", "blob", blobId], {
      cwd,
      windowsHide: true,
      stdio: ["ignore", handle.fd, "pipe"]
    });
    let diagnostic = "";
    child.stderr.on("data", (chunk) => {
      if (diagnostic.length < 4096) diagnostic += chunk.toString("utf8").slice(0, 4096 - diagnostic.length);
    });
    child.once("error", reject2);
    child.once("close", (code) => {
      if (code === 0) resolve2();
      else reject2(new Error(diagnostic.trim() || "Git failed while restoring file content."));
    });
  });
  await handle.sync();
}
function verifyRestoreTemp(absolute, verified) {
  if (!sameFile(verified, fs4.lstatSync(absolute))) throw new Error("Restore temporary file changed.");
}

// src/attachments/CleanupHistory.ts
var fs5 = __toESM(require("fs"));
var path3 = __toESM(require("path"));
var id = () => cryptoApi2.randomBytes(16).toString("hex");
var validId = /^[a-f0-9]{32}$/;
var indexedId = /^(\d{13})-([a-f0-9]{32})-[a-f0-9]{32}(?:-notes)?$/;
function validPatch(p) {
  return isRecord(p) && typeof p.name === "string" && /\.(md|markdown)$/i.test(p.name) && typeof p.before === "string" && /^[a-f0-9]{64}$/.test(p.before) && typeof p.after === "string" && /^[a-f0-9]{64}$/.test(p.after) && Array.isArray(p.removed) && p.removed.length > 0 && p.removed.every((r) => isRecord(r) && typeof r.from === "number" && Number.isSafeInteger(r.from) && r.from >= 0 && typeof r.raw === "string" && r.raw.length > 0);
}
function hasRecordFields(entry) {
  return typeof entry.id === "string" && typeof entry.batch === "string" && typeof entry.time === "number" && typeof entry.path === "string" && typeof entry.size === "number" && typeof entry.digest === "string" && typeof entry.trash === "string" && typeof entry.stamp === "string" && typeof entry.git === "string" && ["Tracked", "Ignored", "Untracked", "No repository", "Modified"].includes(entry.git) && typeof entry.state === "string" && ["pending", "moved", "restored"].includes(entry.state) && (entry.noteBatch === void 0 || typeof entry.noteBatch === "number") && (entry.notesOnly === void 0 || typeof entry.notesOnly === "boolean") && (entry.patches === void 0 || Array.isArray(entry.patches) && entry.patches.length > 0 && entry.patches.every(validPatch));
}
var managed = ".trash/vault-version-control/";
function destination(entry) {
  return managed + entry.batch + "/" + entry.path;
}
function candidates(name2) {
  return [.../* @__PURE__ */ new Set([".trash/" + name2, ".trash/" + path3.posix.basename(name2)])];
}
function stat(file) {
  return fs5.lstatSync(file, { throwIfNoEntry: false });
}
var CleanupHistory = class {
  constructor(host) {
    this.host = host;
    this.folder = host.app.vault.configDir + "/plugins/vault-version-control/cleanup-history";
  }
  start(notesOnly = false) {
    const dir = this.host.checkedPath(this.folder);
    fs5.mkdirSync(dir, { recursive: true, mode: 448 });
    this.host.checkedPath(this.folder + "/check");
    const batch = id();
    if (notesOnly) return batch;
    const folder = managed + batch;
    this.host.checkedPath(folder + "/check");
    fs5.mkdirSync(this.host.checkedPath(folder), { recursive: true, mode: 448 });
    return batch;
  }
  file(key2) {
    if (!validId.test(key2) && !indexedId.test(key2)) throw new Error("Invalid cleanup ID.");
    return this.host.checkedPath(this.folder + "/" + key2 + ".json");
  }
  async write(entry, initial = false) {
    const target = this.file(entry.id);
    if (bufferApi.Buffer.byteLength(JSON.stringify(entry)) > 2 * 1024 * 1024 - 1024) throw new Error("Too many references for one cleanup.");
    const temp = target + "." + id() + ".tmp";
    const handle = await fs5.promises.open(temp, "wx", 384);
    try {
      try {
        await handle.writeFile(JSON.stringify(entry) + "\n");
        await handle.sync();
      } finally {
        await handle.close();
      }
      this.file(entry.id);
      if (initial) {
        fs5.linkSync(temp, target);
        fs5.unlinkSync(temp);
      } else fs5.renameSync(temp, target);
    } catch (error) {
      try {
        fs5.unlinkSync(temp);
      } catch {
      }
      throw error;
    }
  }
  read(key2) {
    const file = this.file(key2);
    const info = stat(file);
    if (!info?.isFile() || info.nlink !== 1 || info.size > 2 * 1024 * 1024) throw new Error("Unsafe cleanup record.");
    const entry = parseRecord(fs5.readFileSync(file, "utf8"));
    if (!hasRecordFields(entry)) throw new Error("Invalid cleanup record.");
    const name2 = entry?.path;
    const index = indexedId.exec(key2);
    const grouped = key2.endsWith("-notes");
    const note = grouped && typeof name2 === "string" && /\.(md|markdown)$/i.test(name2);
    if (grouped ? !Number.isSafeInteger(entry.noteBatch) || entry.noteBatch < 1 || entry.notesOnly || entry.patches || entry.trash !== destination(entry) : entry?.noteBatch !== void 0) throw new Error("Invalid note batch.");
    if (entry.patches?.some((p) => !visiblePath(this.host, p.name))) throw new Error("Invalid reference record.");
    if (index && (entry?.time !== Number(index[1]) || entry?.batch !== index[2]) || entry?.id !== key2 || !validId.test(entry.batch) || !Number.isSafeInteger(entry.time) || typeof name2 !== "string" || (entry.notesOnly ? !entry.patches || entry.path !== entry.patches[0].name || entry.trash !== "" || entry.size !== 0 : !note && !attachmentPattern.test(name2)) || /[\\:\0]/.test(name2) || !visiblePath(this.host, name2) || !note && entry.git === "Modified" || !Number.isSafeInteger(entry.size) || entry.size < 0 || !/^[0-9a-f]{64}$/.test(entry.digest) || !entry.notesOnly && entry.state !== "pending" && entry.trash !== destination(entry) && !candidates(name2).includes(entry.trash)) {
      throw new Error("Invalid cleanup record.");
    }
    return entry;
  }
  index() {
    const dir = path3.dirname(this.file("0".repeat(32)));
    const keys = [];
    let invalid = 0;
    if (stat(dir)) for (const name2 of fs5.readdirSync(dir)) {
      if (!name2.endsWith(".json")) continue;
      const key2 = name2.slice(0, -5);
      const match = indexedId.exec(key2);
      if (match) keys.push({ id: key2, time: Number(match[1]), batch: match[2], noteBatch: key2.endsWith("-notes") });
      else {
        try {
          const { id: id2, time, batch } = this.read(key2);
          keys.push({ id: id2, time, batch });
        } catch {
          invalid++;
        }
      }
    }
    return { keys: keys.sort((a, b) => b.time - a.time), invalid };
  }
  load(keys) {
    const records = [];
    for (const key2 of keys) {
      try {
        const entry = this.read(key2.id);
        if (entry.batch === key2.batch && entry.time === key2.time) records.push(entry);
      } catch {
      }
    }
    return { records, invalid: keys.length - records.length };
  }
  async prepare(batch, row) {
    if (/[\\:\0]/.test(row.path)) throw new Error("Unsupported attachment path.");
    const snapshot = await restoreSnapshot(this.host.checkedPath(row.path));
    if (!snapshot.sha256) throw new Error("Attachment missing.");
    const time = Date.now();
    const record = {
      batch,
      id: time + "-" + batch + "-" + id(),
      time,
      path: row.path,
      size: row.size,
      git: row.git,
      digest: snapshot.sha256,
      state: "pending",
      trash: managed + batch + "/" + row.path,
      stamp: ""
    };
    return record;
  }
  async beginNotes(patches) {
    const batch = this.start(true), time = Date.now();
    const record = {
      batch,
      id: time + "-" + batch + "-" + id(),
      time,
      path: patches[0].name,
      patches,
      notesOnly: true,
      size: 0,
      git: "No repository",
      digest: patches[0].before,
      state: "pending",
      trash: "",
      stamp: ""
    };
    await this.write(record, true);
    return record;
  }
  async finishNotes(record) {
    await this.write({ ...record, state: "moved" });
  }
  async begin(record) {
    const target = this.host.checkedPath(destination(record));
    fs5.mkdirSync(path3.dirname(target), { recursive: true, mode: 448 });
    await this.write(record, true);
  }
  async discardPending(record) {
    if (record.state !== "pending" || JSON.stringify(this.read(record.id)) !== JSON.stringify(record))
      throw new Error("Cleanup record changed.");
    fs5.unlinkSync(this.file(record.id));
  }
  // Exclusive creation, even when a destination appears after review. An
  // interruption between link and unlink leaves both paths for manual recovery.
  transfer(record) {
    this.relocate(record.path, destination(record));
  }
  async reverseTransfer(record) {
    const trash = destination(record);
    const copy = await restoreSnapshot(this.host.checkedPath(trash));
    const file = this.host.checkedPath(trash);
    if (copy.sha256 !== record.digest || stat(file)?.nlink !== 1 || stat(this.host.checkedPath(record.path)))
      throw new Error("Rollback incomplete. Inspect the original image and trash.");
    verifyTarget(file, copy);
    this.relocate(trash, record.path);
    this.prune(trash);
  }
  async rollbackNotes(records, moved) {
    const failed = [];
    for (let i = records.length - 1; i >= 0; i--) {
      const record = records[i];
      try {
        if (i < moved) await this.reverseTransfer(record);
        const saved = this.read(record.id);
        if (saved.digest !== record.digest || saved.path !== record.path || stat(this.host.checkedPath(record.trash)))
          throw new Error("Check both paths.");
        fs5.unlinkSync(this.file(record.id));
        this.prune(record.trash);
      } catch {
        failed.push(record.path);
      }
    }
    if (failed.length) throw new Error("Rollback incomplete. Check .trash and recovery records: " + failed.join(", "));
  }
  relocate(origin, dest) {
    const from = this.host.checkedPath(origin);
    const to = this.host.checkedPath(dest);
    fs5.linkSync(from, to);
    const source2 = stat(this.host.checkedPath(origin));
    const copy = stat(this.host.checkedPath(dest));
    if (!source2?.isFile() || source2.nlink !== 2 || copy?.dev !== source2.dev || copy?.ino !== source2.ino) {
      throw new Error("Concurrent change. Inspect both paths.");
    }
    fs5.unlinkSync(from);
  }
  async finish(record) {
    const file = this.host.checkedPath(destination(record));
    const snapshot = await restoreSnapshot(file);
    verifyTarget(this.host.checkedPath(destination(record)), snapshot);
    if (stat(this.host.checkedPath(record.path)) || snapshot.sha256 !== record.digest || stat(file).nlink !== 1)
      throw new Error("Trash copy changed. Inspect .trash manually.");
    await this.write({ ...record, state: "moved", stamp: snapshot.stamp });
  }
  prune(name2) {
    if (!name2.startsWith(managed)) return;
    let dir = path3.posix.dirname(name2);
    while (dir.startsWith(managed)) {
      try {
        fs5.rmdirSync(this.host.checkedPath(dir));
      } catch {
        break;
      }
      dir = path3.posix.dirname(dir);
    }
  }
  // Never infer ownership from a filename. Unrecorded private batches,
  // interrupted moves and ambiguous journals must not enter the legacy purge.
  async inventory(cancelled) {
    const { keys, invalid } = this.index();
    let unreadable = invalid;
    const owned = [], other = [];
    const reserved = /* @__PURE__ */ new Set();
    const restored = [];
    const normalize = (s) => s.normalize("NFC").toLowerCase();
    let skipped = 0;
    for (let i = 0; i < keys.length; i += 50) {
      if (cancelled()) return;
      const page = this.load(keys.slice(i, i + 50));
      unreadable += page.invalid;
      for (const entry of page.records) {
        if (entry.state === "restored" || entry.notesOnly && entry.state === "moved") {
          restored.push(entry);
          continue;
        }
        if (entry.state === "pending") {
          candidates(entry.path).forEach((p) => reserved.add(normalize(p)));
          skipped++;
          continue;
        }
        reserved.add(normalize(entry.trash));
        try {
          const info = stat(this.host.checkedPath(entry.trash));
          if (info?.isFile() && info.nlink === 1 && info.size === entry.size && fileStamp(info) === entry.stamp)
            owned.push({ path: entry.trash, size: entry.size, stamp: entry.stamp, record: entry });
          else skipped++;
        } catch {
          skipped++;
        }
      }
      await new Promise((resolve2) => window.setTimeout(resolve2, 0));
    }
    const dirs = [".trash"];
    let seen = 0;
    while (!unreadable && dirs.length) {
      const dir = dirs.pop();
      const absolute = this.host.checkedPath(dir);
      if (!stat(absolute)?.isDirectory()) continue;
      for (const name2 of fs5.readdirSync(absolute)) {
        if (++seen % 100 === 0) await new Promise((resolve2) => window.setTimeout(resolve2, 0));
        if (cancelled()) return;
        const relative3 = dir + "/" + name2;
        if (name2.startsWith(".") || /[\\:\0]/.test(name2) || normalize(relative3) === managed.slice(0, -1) || reserved.has(normalize(relative3))) continue;
        const info = stat(this.host.checkedPath(relative3));
        if (info?.isDirectory()) dirs.push(relative3);
        else if (info?.isFile() && info.nlink === 1 && attachmentPattern.test(name2))
          other.push({ path: relative3, size: info.size, stamp: fileStamp(info) });
      }
    }
    return { owned, other, restored, skipped, unreadable };
  }
  async purge(items, restored, progress) {
    const errors = [];
    let removed = 0, bytes = 0, cleared = 0;
    const result = await this.host.batch.run([0], async (_, signal) => {
      this.host.checkReady();
      const current = await this.inventory(() => signal.aborted);
      if (!current || signal.aborted) return;
      const allowed = new Map([...current.owned, ...current.other].map((item) => [item.path, item]));
      const forget = (record) => {
        if (JSON.stringify(this.read(record.id)) !== JSON.stringify(record)) throw new Error("Record changed.");
        fs5.unlinkSync(this.file(record.id));
        cleared++;
      };
      for (const [i, item] of items.entries()) {
        progress("Permanently deleting " + (i + 1) + " / " + items.length + " \xB7 " + item.path);
        if (signal.aborted) return;
        this.host.checkReady();
        try {
          const fresh = allowed.get(item.path);
          if (!fresh || JSON.stringify(fresh) !== JSON.stringify(item)) throw new Error("Trash entry changed.");
          const record = item.record;
          if (record) {
            const copy = await restoreSnapshot(this.host.checkedPath(item.path));
            if (copy.sha256 !== record.digest || JSON.stringify(this.read(record.id)) !== JSON.stringify(record))
              throw new Error("Copy or record changed.");
          }
          if (signal.aborted) return;
          const file = this.host.checkedPath(item.path);
          const info = stat(file);
          if (!info?.isFile() || info.nlink !== 1 || fileStamp(info) !== item.stamp) throw new Error("File changed.");
          fs5.unlinkSync(file);
          removed++;
          bytes += item.size;
          if (record) {
            forget(record);
            this.prune(item.path);
          }
        } catch (e) {
          errors.push(item.path + " \xB7 " + failureMessage(e));
        }
        if (i % 50 === 0) await new Promise((resolve2) => window.setTimeout(resolve2, 0));
      }
      for (const entry of restored) {
        if (signal.aborted) return;
        try {
          if (entry.state === "restored" || entry.notesOnly && entry.state === "moved") forget(entry);
        } catch (e) {
          errors.push(entry.path + " \xB7 " + failureMessage(e));
        }
      }
    });
    if (result.cancelled) errors.push("Cancelled.");
    return { removed, bytes, cleared, errors };
  }
  async restoreNoteBatch(entries, git, signal) {
    const first = entries[0];
    const states = /* @__PURE__ */ new Map();
    if (entries.length !== first.noteBatch || new Set(entries.map((r) => r.path)).size !== entries.length)
      throw new Error("Incomplete note batch. Check Trash.");
    for (const entry of entries) {
      if (signal.aborted || entry.batch !== first.batch || entry.noteBatch !== entries.length || entry.state !== "moved" || JSON.stringify(this.read(entry.id)) !== JSON.stringify(entry))
        throw new Error("Batch changed. Reopen Trash.");
      if (stat(this.host.checkedPath(entry.path)) || this.host.app.vault.getAbstractFileByPath(entry.path))
        throw new Error("Original path occupied: " + entry.path);
      const copy = await restoreSnapshot(this.host.checkedPath(entry.trash));
      if (copy.sha256 !== entry.digest || copy.stamp !== entry.stamp) throw new Error("Trash copy changed: " + entry.path);
      const outside = entry.git === "Ignored" || entry.git === "Untracked";
      if (outside && await this.host.ignoredPath(entry.path) !== (entry.git === "Ignored"))
        throw new Error("Git ignore rules changed.");
      const state = git(entry.path);
      states.set(entry.path, state);
      if (state !== (outside ? "Untracked" : entry.git) && !(entry.git === "Tracked" && state === "Modified"))
        throw new Error("Git status changed: " + entry.path);
    }
    this.host.checkReady(new Set(entries.map((entry) => entry.path)));
    if (signal.aborted) throw new Error("Restore cancelled.");
    for (const entry of entries) {
      const info = stat(this.host.checkedPath(entry.trash));
      if (!info || info.nlink !== 1 || fileStamp(info) !== entry.stamp || git(entry.path) !== states.get(entry.path) || stat(this.host.checkedPath(entry.path)) || this.host.app.vault.getAbstractFileByPath(entry.path))
        throw new Error("Restore target changed: " + entry.path);
      ensureRestoreParents(this.host, entry.path);
    }
    const moved = [];
    const movedStamps = /* @__PURE__ */ new Map();
    try {
      for (const entry of entries) {
        this.relocate(entry.trash, entry.path);
        moved.push(entry);
        movedStamps.set(entry.path, fileStamp(stat(this.host.checkedPath(entry.path))));
      }
    } catch (error) {
      const failed = [];
      for (const entry of moved.reverse()) {
        try {
          const file = this.host.checkedPath(entry.path);
          const info = stat(file);
          if (!info || info.nlink !== 1 || fileStamp(info) !== movedStamps.get(entry.path))
            throw new Error("File changed.");
          this.relocate(entry.path, entry.trash);
        } catch {
          failed.push(entry.path);
        }
      }
      for (const entry of moved) {
        if (failed.includes(entry.path)) continue;
        await this.write({ ...entry, stamp: fileStamp(stat(this.host.checkedPath(entry.trash))) });
      }
      if (failed.length) throw new Error("Rollback incomplete. Inspect both paths: " + failed.join(", "));
      throw error;
    }
    for (const entry of entries) {
      await this.write({ ...entry, state: "restored" });
      this.prune(entry.trash);
    }
  }
  async undo(entries, progress) {
    const restored = [], errors = [];
    const result = await this.host.batch.run([0], async (_, signal) => {
      const noteBatch = entries.some((entry) => entry.noteBatch);
      this.host.checkReady(noteBatch ? new Set(entries.map((entry) => entry.path)) : void 0);
      const git = await this.host.gitStates();
      if (noteBatch) {
        try {
          progress("Checking note and attachment paths\u2026");
          await this.restoreNoteBatch(entries, git, signal);
          restored.push(...entries.map((r) => r.path));
        } catch (e) {
          errors.push(failureMessage(e));
        }
        return;
      }
      for (const selected of entries) {
        if (signal.aborted) return;
        progress("Restoring " + selected.path);
        try {
          const entry = this.read(selected.id);
          if (entry.state !== "moved" || JSON.stringify(entry) !== JSON.stringify(selected)) throw new Error("Record changed. Reopen history.");
          if (entry.notesOnly) {
            await editNotes(this.host, entry.patches, true, signal, () => this.write({ ...entry, state: "restored" }));
            restored.push(entry.path);
            continue;
          }
          const outside = entry.git === "Ignored" || entry.git === "Untracked";
          if (outside && await this.host.ignoredPath(entry.path) !== (entry.git === "Ignored")) {
            throw new Error("Git ignore rules changed.");
          }
          const snapshot = await restoreSnapshot(this.host.checkedPath(entry.trash));
          if (signal.aborted) return;
          if (!snapshot.exists || snapshot.sha256 !== entry.digest || snapshot.stamp !== entry.stamp) {
            throw new Error("Trash copy missing or changed.");
          }
          this.host.checkReady();
          const target = this.host.checkedPath(entry.path);
          const trash = this.host.checkedPath(entry.trash);
          if (stat(target) || this.host.app.vault.getAbstractFileByPath(entry.path)) throw new Error("Original path occupied.");
          const state = git(entry.path);
          if (state !== (outside ? "Untracked" : entry.git) && !(entry.git === "Tracked" && state === "Modified")) throw new Error("Git status changed.");
          const restoreFile = async () => {
            this.host.checkReady();
            if (signal.aborted || this.host.checkedPath(entry.trash) !== trash || this.host.checkedPath(entry.path) !== target || git(entry.path) !== state || this.host.app.vault.getAbstractFileByPath(entry.path))
              throw new Error("Restore target changed.");
            verifyTarget(trash, snapshot);
            if (stat(trash).nlink !== 1) throw new Error("Unsafe trash copy.");
            ensureRestoreParents(this.host, entry.path);
            fs5.linkSync(trash, target);
            for (const name2 of [entry.path, entry.trash]) {
              const info = stat(this.host.checkedPath(name2));
              if (!info?.isFile() || info.dev !== snapshot.dev || info.ino !== snapshot.ino || info.nlink !== 2) {
                throw new Error("Concurrent change. Inspect both copies.");
              }
            }
            fs5.unlinkSync(trash);
          };
          if (entry.patches) await editNotes(this.host, entry.patches, true, signal, restoreFile);
          else await restoreFile();
          this.prune(entry.trash);
          restored.push(entry.path);
          await this.write({ ...entry, state: "restored" });
        } catch (e) {
          errors.push(selected.path + " \xB7 " + failureMessage(e));
        }
      }
    });
    if (result.cancelled) errors.push("Cancelled.");
    return { restored, errors };
  }
};

// src/attachments/controls.ts
var import_obsidian3 = require("obsidian");
function el(parent, tag, cls = "", label = "") {
  const node = createEl(tag);
  node.className = cls;
  node.textContent = label;
  parent.appendChild(node);
  return node;
}
function action(parent, label, run, cls = "") {
  const button = el(parent, "button", cls, label);
  button.type = "button";
  button.addEventListener("click", run);
  return button;
}
function taskProgress(root, batch) {
  const status = el(root, "p", "vvc-modal-copy");
  status.setAttribute("role", "status");
  const cancel = action(root, "Cancel", () => {
    cancel.disabled = true;
    status.textContent = "Stopping after the current operation\u2026";
    batch.cancel();
  });
  return (message) => {
    if (!cancel.disabled) status.textContent = message;
  };
}
function size(bytes) {
  const i = Math.min(4, Math.floor(Math.log2(Math.max(1, bytes)) / 10));
  return (bytes / 1024 ** i).toFixed(i ? 1 : 0) + " " + ["B", "KiB", "MiB", "GiB", "TiB"][i];
}
function quantity(n, noun) {
  return n + " " + noun + (n === 1 ? "" : "s");
}
function problem(error) {
  const message = error?.message;
  return typeof message === "string" && message.trim() ? message : "Save your work and try again.";
}
function dropdown(root, label, options, current, change) {
  const input = el(root, "select", "dropdown");
  input.setAttribute("aria-label", label);
  el(input, "option", "", label).value = "";
  for (const value of options) el(input, "option", "", value).value = value;
  input.value = current;
  input.addEventListener("change", () => change(input.value));
  return input;
}
var pageSize = 50;
function pagedList(root, items, options) {
  let page = options.state?.page || 0;
  let matches = items;
  if (options.matches) {
    const search = el(options.searchParent || root, "input", "vvc-attachment-search");
    search.type = "search";
    search.placeholder = options.placeholder || "Filter by path";
    search.setAttribute("aria-label", search.placeholder);
    search.value = options.state?.query || "";
    if (search.value) matches = items.filter((item) => options.matches(item, search.value.trim().toLowerCase()));
    search.addEventListener("input", () => {
      if (options.state) options.state.query = search.value;
      const query = search.value.trim().toLowerCase();
      matches = query ? items.filter((item) => options.matches(item, query)) : items;
      if (options.state) options.state.scroll = 0;
      page = 0;
      draw();
    });
  }
  const list = el(root, "div", "vvc-attachment-list");
  list.addEventListener("scroll", () => {
    if (options.state && list.isConnected) options.state.scroll = list.scrollTop;
  });
  const pager = el(root, "div", "vvc-attachment-bar");
  const draw = () => {
    page = Math.min(page, Math.max(0, Math.ceil(matches.length / pageSize) - 1));
    if (options.state) {
      if (options.state.page !== page) options.state.scroll = 0;
      options.state.page = page;
    }
    const start = page * pageSize;
    const visible = matches.slice(start, start + pageSize);
    list.replaceChildren();
    visible.forEach((item, i) => options.render(list, item, start + i, i === 0));
    list.scrollTop = options.state?.scroll || 0;
    if (!visible.length) el(list, "p", "vvc-modal-copy", items.length ? "No matching results." : options.empty);
    pager.replaceChildren();
    if (options.select && visible.length) action(pager, "Select page", () => {
      options.select(visible);
      draw();
    });
    if (options.selectAll && matches.length)
      action(pager, "Select all " + matches.length + (matches.length === 1 ? " match" : " matches"), () => {
        options.selectAll(matches);
        draw();
      });
    options.visible?.(visible, matches);
    if (options.select || matches.length > pageSize) {
      el(pager, "span", "", matches.length ? `${start + 1}\u2013${start + visible.length} of ${matches.length}` : "0 results");
    }
    if (matches.length > pageSize) {
      action(pager, "Previous", () => {
        page--;
        draw();
      }).disabled = page === 0;
      action(pager, "Next", () => {
        page++;
        draw();
      }).disabled = start + pageSize >= matches.length;
    }
    pager.hidden = !pager.children.length;
  };
  draw();
  return draw;
}
function openNote(app, name2, close) {
  const file = app.vault.getAbstractFileByPath(name2);
  if (!(file instanceof import_obsidian3.TFile)) {
    new import_obsidian3.Notice("Note unavailable. Rescan.");
    return;
  }
  close();
  void app.workspace.getLeaf("tab").openFile(file).catch(() => new import_obsidian3.Notice("Could not open the note."));
}

// src/attachments/CleanupNotice.ts
function cleanupNotice(host, batch, message, refreshed) {
  const fragment = createFragment();
  const bar = createDiv();
  bar.className = "vvc-attachment-bar";
  fragment.appendChild(bar);
  el(bar, "span", "", message);
  const undo = el(bar, "button", "", "Undo");
  undo.type = "button";
  onAsync(undo, "click", async () => {
    if (host.batch.active || undo.disabled) return;
    undo.disabled = true;
    try {
      const history = new CleanupHistory(host);
      const keys = history.index().keys.filter((key2) => key2.batch === batch);
      const { records, invalid } = history.load(keys);
      const moved = records.filter((entry) => entry.state === "moved");
      if (invalid || !moved.length) throw new Error("Recovery records changed. Check Trash.");
      const waitForIndex = async (paths, present) => {
        const deadline = Date.now() + 2e3;
        while (Date.now() < deadline && paths.some((path7) => !!host.app.vault.getAbstractFileByPath(path7) !== present))
          await new Promise((resolve2) => window.setTimeout(resolve2, 50));
      };
      await waitForIndex(moved.filter((entry) => !entry.notesOnly).map((entry) => entry.path), false);
      const result = await history.undo(moved, () => {
      });
      new import_obsidian4.Notice("Restored " + quantity(result.restored.length, "item") + (result.errors.length ? " \xB7 " + result.errors[0] : ""), 8e3);
      notice.hide();
      if (refreshed) {
        await waitForIndex(result.restored, true);
        refreshed();
      }
    } catch (error) {
      new import_obsidian4.Notice(problem(error));
    } finally {
      notice.hide();
    }
  });
  action(bar, "View trash", () => {
    notice.hide();
    host.openTrash();
  });
  const notice = new import_obsidian4.Notice(fragment, 1e4);
}

// src/attachments/BrokenLinks.ts
var import_obsidian5 = require("obsidian");
var base = (path7) => path7.split("/").pop().normalize("NFC").toLowerCase();
var BrokenLinks = class {
  constructor(host, history, close, restore) {
    this.host = host;
    this.history = history;
    this.close = close;
    this.restore = restore;
    this.state = { page: 0, query: "" };
    this.expanded = /* @__PURE__ */ new Map();
  }
  render(root, links) {
    const groups = /* @__PURE__ */ new Map();
    for (const link of links) {
      const group = groups.get(link.source) || [];
      group.push(link);
      groups.set(link.source, group);
    }
    let inventory;
    pagedList(root, [...groups.values()].sort((a, b) => b.length - a.length), {
      state: this.state,
      empty: "No broken local attachment links in the Obsidian index.",
      placeholder: "Filter by note or missing attachment",
      matches: (group, q) => group.some((link) => link.source.toLowerCase().includes(q) || link.target.toLowerCase().includes(q)),
      render: (list, group) => {
        const source2 = group[0].source;
        const query = this.state.query.trim().toLowerCase();
        const matches = source2.toLowerCase().includes(query) ? group : group.filter((link) => link.target.toLowerCase().includes(query));
        const line = el(list, "div", "vvc-attachment-bar");
        const toggle = action(line, quantity(matches.length, "missing link"), () => {
          if (this.expanded.has(source2)) this.expanded.delete(source2);
          else this.expanded.set(source2, { page: 0, query: "" });
          expand();
        });
        el(line, "strong", "vvc-attachment-path", source2);
        action(line, "Open note", () => openNote(this.host.app, source2, this.close));
        const body = el(list, "div", "vvc-link-details");
        const expand = () => {
          body.replaceChildren();
          const state = this.expanded.get(source2);
          toggle.setAttribute("aria-expanded", String(!!state));
          if (!state) {
            el(body, "small", "vvc-file-name", matches[0].target);
            return;
          }
          pagedList(body, matches, {
            state,
            empty: "No links.",
            render: (parent, link) => {
              const line2 = el(parent, "div", "vvc-attachment-row");
              el(line2, "div", "vvc-attachment-path", link.target);
              action(line2, "Locate", () => void this.locate(link));
              const results = el(parent, "div", "vvc-link-matches");
              action(line2, "Find copies", () => {
                results.replaceChildren();
                for (const file of this.host.app.vault.getFiles()) {
                  if (visiblePath(this.host, file.path) && base(file.path) === base(link.target))
                    action(results, "Open \xB7 " + file.path, () => openNote(this.host.app, file.path, this.close));
                }
                const status = el(results, "small", "", "Checking Trash\u2026");
                inventory ?? (inventory = this.history.inventory(() => !root.isConnected || !list.isConnected));
                void inventory.then((data) => {
                  if (!data || !results.isConnected) return;
                  const records = data.owned.map((item) => item.record);
                  for (const entry of records.filter((entry2) => base(entry2.path) === base(link.target))) {
                    const batch = entry.noteBatch ? records.filter((r) => r.batch === entry.batch) : [entry];
                    if (entry.noteBatch && batch.length !== entry.noteBatch) continue;
                    const label = entry.noteBatch ? "Review whole batch" : "Review restore";
                    action(results, label + " \xB7 " + entry.path + " \xB7 " + new Date(entry.time).toLocaleString(), () => this.restore(batch));
                  }
                  status.textContent = results.children.length === 1 ? "No same-name vault file or verified plugin copy." : "Same-name candidates \xB7 Check paths before restoring.";
                }).catch(() => {
                  status.textContent = "Unable to check Trash.";
                  inventory = void 0;
                });
              });
            }
          });
        };
        expand();
      }
    });
  }
  async locate(link) {
    const { vault, workspace, metadataCache } = this.host.app;
    const file = vault.getAbstractFileByPath(link.source);
    if (!(file instanceof import_obsidian5.TFile)) {
      new import_obsidian5.Notice("Note unavailable. Rescan.");
      return;
    }
    const meta2 = metadataCache.getFileCache(file);
    const target = [...meta2?.embeds || [], ...meta2?.links || []].find((ref) => {
      let path7 = ref.link.split(/[|#?]/)[0];
      try {
        path7 = decodeURIComponent(path7);
      } catch {
        return false;
      }
      return path7 === link.target;
    });
    this.close();
    try {
      await workspace.getLeaf("tab").openFile(file, { eState: { line: target?.position.start.line } });
      if (!target) new import_obsidian5.Notice("Opened note. Exact link position unavailable.");
    } catch {
      new import_obsidian5.Notice("Could not open note.");
    }
  }
};

// src/attachments/TrashPanel.ts
var import_obsidian6 = require("obsidian");
var kinds = ["Note deletion", "Image cleanup", "Attachment cleanup"];
var times = ["Last 24 hours", "Last 7 days", "Last 30 days"];
function displayDate(time) {
  const date = new Date(time);
  const today = /* @__PURE__ */ new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const day2 = date.toDateString() === today.toDateString() ? "Today" : date.toDateString() === yesterday.toDateString() ? "Yesterday" : date.toLocaleDateString();
  return day2 + " " + date.toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit" });
}
var TrashPanel = class {
  constructor(history, restore, purge) {
    this.history = history;
    this.restore = restore;
    this.purge = purge;
    this.order = "";
    this.status = "";
    this.kind = "";
    this.period = "";
    this.state = { page: 0, query: "" };
    this.expanded = /* @__PURE__ */ new Map();
    this.selected = /* @__PURE__ */ new Map();
  }
  render(root) {
    const { keys, invalid } = this.history.index();
    if (invalid) el(root, "p", "vvc-attachment-warning", quantity(invalid, "invalid record") + " skipped.");
    const batches = /* @__PURE__ */ new Map();
    for (const key2 of keys) {
      const group = batches.get(key2.batch) || [];
      group.push(key2);
      batches.set(key2.batch, group);
    }
    const controls = el(root, "div", "vvc-attachment-bar vvc-bulk-filters");
    const container = el(root, "div", "vvc-batches");
    const cache = /* @__PURE__ */ new Map();
    const record = (key2) => {
      if (!cache.has(key2.id)) {
        const entry = this.history.load([key2]).records[0];
        if (entry) cache.set(key2.id, entry);
      }
      return cache.get(key2.id);
    };
    const type = (group) => group[0].noteBatch ? kinds[0] : group.length === 1 && record(group[0])?.patches ? kinds[1] : kinds[2];
    const draw = () => {
      container.replaceChildren();
      const days = [1, 7, 30][times.indexOf(this.period)];
      const restored = (group) => group.every((key2) => record(key2)?.state === "restored");
      const groups = [...batches.values()].filter((group) => (!this.status || restored(group) === (this.status === "Restored")) && (!days || group[0].time >= Date.now() - days * 864e5) && (!this.kind || type(group) === this.kind));
      if (this.order === "Oldest first") groups.reverse();
      if (this.order === "Largest first") {
        const bytes = new Map(groups.map((group) => [group, group.reduce((sum, key2) => {
          const r = record(key2);
          return sum + (r?.state === "moved" ? r.size : 0);
        }, 0)]));
        groups.sort((a, b) => bytes.get(b) - bytes.get(a));
      }
      pagedList(container, groups, {
        state: this.state,
        placeholder: "Search batches by note or attachment",
        matches: (group, q) => group.some((key2) => record(key2)?.path.toLowerCase().includes(q)),
        empty: keys.length ? "No matching batches." : "No cleanup records yet.",
        render: (list, group) => {
          const first = group[0];
          const hit = this.state.query.trim().toLowerCase();
          const example = hit ? group.find((key2) => record(key2)?.path.toLowerCase().includes(hit)) : first;
          const sample = record(example || first);
          const line = el(list, "div", "vvc-batch");
          const bar = el(line, "div", "vvc-attachment-bar");
          const info = el(bar, "div", "vvc-attachment-path");
          el(info, "strong", "", type(group) + " \xB7 " + displayDate(first.time)).title = new Date(first.time).toLocaleString();
          const notes = first.noteBatch ? group.map(record).filter((r) => !!r) : [];
          const names = notes.filter((r) => /\.(md|markdown)$/i.test(r.path));
          const label = first.noteBatch ? quantity(names.length, "note") + " \xB7 " + quantity(group.length - names.length, "attachment") : quantity(group.length, "record");
          const description = el(info, "small", "vvc-batch-description", label);
          const path7 = hit ? sample?.path : names[0]?.path || sample?.path;
          if (path7) el(info, "div", "vvc-file-name", path7);
          else el(info, "div", "vvc-attachment-warning", "Invalid or changed record");
          const details = el(line, "div", "vvc-batch-details");
          const load = () => {
            const result = this.history.load(group);
            if (result.invalid || first.noteBatch && result.records.some((r) => r.noteBatch !== group.length)) {
              new import_obsidian6.Notice("Batch incomplete or changed. Check Trash.");
              return;
            }
            return result.records;
          };
          const toggle = action(bar, "Details", () => {
            if (this.expanded.has(first.batch)) this.expanded.delete(first.batch);
            else this.expanded.set(first.batch, { page: 0, query: hit });
            expand();
          });
          const expand = () => {
            details.replaceChildren();
            const state = this.expanded.get(first.batch);
            toggle.setAttribute("aria-expanded", String(!!state));
            toggle.textContent = state ? "Collapse" : "Details";
            if (!state) return;
            const { records, invalid: invalid2 } = this.history.load(group);
            if (invalid2) el(details, "p", "vvc-attachment-warning", "Invalid or changed record skipped.");
            this.members(details, records, state, first.batch, !!first.noteBatch);
          };
          expand();
          const whole = first.noteBatch || group.length === 1;
          const status = group.map((key2) => cache.get(key2.id)).filter((r) => !!r);
          const allRestored = status.length === group.length && status.every((r) => r.state === "restored");
          if (allRestored) el(bar, "span", "", "Restored");
          else if (whole && (status.length !== group.length || status.some((r) => r.state !== "moved")))
            el(bar, "span", "vvc-attachment-warning", "Incomplete \xB7 check trash");
          else action(bar, whole ? "Restore" : "Restore batch\u2026", () => {
            const records = load();
            if (!records) return;
            const moved = records.filter((r) => r.state === "moved");
            if (!moved.length || first.noteBatch && moved.length !== group.length) {
              new import_obsidian6.Notice("No complete selection to restore.");
              return;
            }
            this.restore(moved);
          });
          action(bar, allRestored ? "Clear record\u2026" : "Permanently delete batch\u2026", () => {
            const records = load();
            if (!records) return;
            const items = records.filter((r) => r.state === "moved" && !r.notesOnly).map((record2) => ({
              path: record2.trash,
              size: record2.size,
              stamp: record2.stamp,
              record: record2
            }));
            const restored2 = records.filter((r) => r.state === "restored" || r.notesOnly && r.state === "moved");
            if (!items.length && !restored2.length) {
              new import_obsidian6.Notice("No verified records.");
              return;
            }
            this.purge(items, restored2, "Selected batch");
          }, "vvc-danger-link");
          if (status.length === group.length) {
            const bytes = status.reduce((sum, entry) => sum + (entry.state === "moved" ? entry.size : 0), 0);
            description.textContent = label + " \xB7 " + size(bytes) + " in trash";
          }
        }
      });
    };
    const reset = () => {
      this.state.page = this.state.scroll = 0;
      draw();
    };
    dropdown(controls, "All actions", kinds, this.kind, (v) => {
      this.kind = v;
      reset();
    });
    dropdown(controls, "All states", ["Active", "Restored"], this.status, (v) => {
      this.status = v;
      reset();
    });
    dropdown(controls, "Newest first", ["Oldest first", "Largest first"], this.order, (v) => {
      this.order = v;
      reset();
    });
    dropdown(controls, "All dates", times, this.period, (v) => {
      this.period = v;
      reset();
    });
    draw();
    return (records) => {
      for (const entry of records) cache.set(entry.id, entry);
      if (!this.expanded.size && !this.state.query && !container.contains?.(document.activeElement)) draw();
    };
  }
  members(root, records, state, batch, grouped) {
    const selected = this.selected.get(batch) || /* @__PURE__ */ new Set();
    this.selected.set(batch, selected);
    const moved = records.filter((r) => r.state === "moved");
    const selectable = !grouped && moved.length > 1;
    const update = () => {
      const count = moved.filter((r) => selected.has(r.id)).length;
      restore.disabled = !count;
      restore.textContent = "Restore selected (" + count + ")";
    };
    const restore = action(root, "Restore selected", () => {
      if (selectable) this.restore(moved.filter((r) => selected.has(r.id)));
    });
    restore.hidden = !selectable;
    const select = (items) => {
      for (const entry of items) if (entry.state === "moved") selected.add(entry.id);
      update();
    };
    pagedList(root, records, {
      state,
      placeholder: "Filter within batch",
      matches: (entry, q) => entry.path.toLowerCase().includes(q),
      empty: "No readable records.",
      select: selectable ? select : void 0,
      selectAll: selectable ? select : void 0,
      render: (list, entry) => {
        const line = el(list, "div", "vvc-attachment-row");
        if (selectable && entry.state === "moved") {
          const box = el(line, "input");
          box.type = "checkbox";
          box.setAttribute("aria-label", entry.path);
          box.checked = selected.has(entry.id);
          box.addEventListener("change", () => {
            if (box.checked) selected.add(entry.id);
            else selected.delete(entry.id);
            update();
          });
        }
        el(line, "div", "vvc-attachment-path", entry.path).title = entry.trash;
        el(line, "small", "", entry.notesOnly ? "Reference edit" : size(entry.size));
        if (!grouped && entry.state === "moved") action(line, "Restore", () => this.restore([entry]));
        else el(line, "small", "", entry.state);
      }
    });
    if (selectable) action(root, "Clear selection", () => {
      selected.clear();
      root.replaceChildren();
      this.members(root, records, state, batch, grouped);
    });
    update();
  }
};

// src/attachments/FolderView.ts
var directoryOf = (row) => row.path.slice(0, row.path.lastIndexOf("/") + 1) || "/";
var matchAttachment = (row, q) => row.path.toLowerCase().includes(q) || !!row.sources?.some((name2) => name2.toLowerCase().includes(q));
function folderView(root, controls, rows, options) {
  const { state, expanded, selected } = options;
  const search = el(controls, "input", "vvc-attachment-search");
  search.type = "search";
  search.placeholder = "Filter by path";
  search.setAttribute("aria-label", search.placeholder);
  search.value = state.query;
  const tools = el(root, "div", "vvc-attachment-bar");
  const body = el(root, "div", "vvc-batches");
  const draw = () => {
    const query = search.value.trim().toLowerCase();
    const folders = /* @__PURE__ */ new Map();
    for (const row of rows) {
      if (query && !matchAttachment(row, query)) continue;
      const name2 = directoryOf(row);
      const group = folders.get(name2) || [];
      group.push(row);
      folders.set(name2, group);
    }
    const groups = Array.from(folders, ([name2, items]) => ({ name: name2, items, bytes: items.reduce((sum, r) => sum + r.size, 0) }));
    if (options.order === "Path A\u2013Z") groups.sort((a, b) => a.name.localeCompare(b.name));
    else groups.sort((a, b) => options.order === "Smallest first" ? a.bytes - b.bytes : b.bytes - a.bytes);
    const matches = groups.flatMap((g) => g.items);
    tools.replaceChildren();
    body.replaceChildren();
    const expand = (name2) => expanded.set(name2, { page: 0, query: "" });
    action(tools, "Expand all", () => {
      for (const group of groups) expand(group.name);
      draw();
    });
    action(tools, "Collapse all", () => {
      expanded.clear();
      draw();
    });
    if (selected && matches.length) action(tools, "Select all " + quantity(matches.length, "attachment"), () => {
      for (const row of matches) selected.add(row);
      draw();
    });
    pagedList(body, groups, {
      state,
      empty: "No matching folders.",
      visible: (page) => options.visible(page.flatMap((g) => g.items), matches),
      render: (list, { name: name2, items, bytes }) => {
        const header = el(list, "div", "vvc-attachment-bar");
        if (selected) {
          const box = el(header, "input");
          box.type = "checkbox";
          box.setAttribute("aria-label", "Select folder " + name2);
          const count = items.filter((r) => selected.has(r)).length;
          box.checked = count === items.length;
          box.indeterminate = count > 0 && !box.checked;
          box.addEventListener("change", () => {
            for (const item of items) {
              if (box.checked) selected.add(item);
              else selected.delete(item);
            }
            draw();
          });
        }
        const toggle = action(header, (expanded.has(name2) ? "\u25BE " : "\u25B8 ") + name2, () => {
          if (expanded.has(name2)) expanded.delete(name2);
          else expand(name2);
          draw();
        }, "vvc-folder-name");
        toggle.setAttribute("aria-expanded", String(expanded.has(name2)));
        el(header, "small", "", quantity(items.length, "attachment") + " \xB7 " + size(bytes));
        const nested = expanded.get(name2);
        if (nested) pagedList(list, items, { state: nested, empty: "", render: options.render });
      }
    });
  };
  search.addEventListener("input", () => {
    state.query = search.value;
    state.page = state.scroll = 0;
    draw();
  });
  draw();
  return draw;
}

// src/attachments/AttachmentPreview.ts
var import_obsidian7 = require("obsidian");
var imagePattern2 = /\.(png|jpe?g|gif|webp|bmp|avif|heic|svg)$/i;
var ImagePreview = class extends import_obsidian7.Modal {
  constructor(app, row, context) {
    super(app);
    this.context = context;
    this.changed = false;
    this.images = (context?.rows() || [row]).filter((item) => imagePattern2.test(item.path));
    this.index = this.images.indexOf(row);
    if (this.index < 0) {
      this.images = [row];
      this.index = 0;
    }
  }
  onOpen() {
    this.modalEl.classList.add("vvc-image-inspector");
    this.scope.register([], " ", () => {
      this.close();
      return false;
    });
    for (const key2 of ["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"]) {
      this.scope.register([], key2, () => {
        this.step(key2 === "ArrowLeft" || key2 === "ArrowUp" ? -1 : 1);
        return false;
      });
    }
    this.draw();
    window.requestAnimationFrame(() => this.contentEl.querySelector(".mod-cta")?.focus());
  }
  onClose() {
    if (this.changed) this.context?.refresh();
  }
  step(delta) {
    const next = this.index + delta;
    if (next < 0 || next >= this.images.length) return;
    this.index = next;
    this.draw();
  }
  draw() {
    const row = this.images[this.index];
    this.contentEl.replaceChildren();
    this.titleEl.textContent = row.path;
    const image = el(this.contentEl, "img");
    const caption = el(this.contentEl, "div", "vvc-preview-caption", size(row.size));
    image.alt = row.path;
    image.onload = () => {
      caption.textContent = image.naturalWidth + " \xD7 " + image.naturalHeight + " \xB7 " + size(row.size);
    };
    image.onerror = () => {
      image.replaceWith("Preview unavailable. Open the attachment to inspect it.");
    };
    image.src = this.app.vault.getResourcePath(row.file);
    const footer = el(this.contentEl, "div", "vvc-attachment-bar");
    action(footer, "Previous", () => this.step(-1)).disabled = this.index === 0;
    el(footer, "strong", "", this.index + 1 + " / " + this.images.length);
    action(footer, "Next", () => this.step(1)).disabled = this.index === this.images.length - 1;
    const selected = this.context?.selected;
    el(this.contentEl, "small", "vvc-preview-caption", "\u2190 \u2192 Browse \xB7 " + (selected ? "Enter Select \xB7 " : "") + "Space / Esc Close");
    if (selected && row.category === "Orphaned") {
      const toggle = action(footer, "", () => {
        if (selected.has(row)) selected.delete(row);
        else selected.add(row);
        this.changed = true;
        sync();
      }, "mod-cta");
      const sync = () => {
        toggle.textContent = (selected.has(row) ? "Deselect" : "Select") + " \xB7 " + selected.size + " selected";
        toggle.setAttribute("aria-pressed", String(selected.has(row)));
      };
      sync();
      toggle.focus();
    }
    action(footer, "Close", () => this.close());
  }
};
function renderAttachment(line, row, host, close, context) {
  const { app } = host;
  const name2 = row.path.split("/").pop();
  const folder = row.path.slice(0, -name2.length);
  const open = () => openNote(app, row.path, close);
  const preview = () => {
    if (app.vault.getAbstractFileByPath(row.path) !== row.file) {
      new import_obsidian7.Notice("Attachment changed. Rescan.");
      return;
    }
    if (imagePattern2.test(name2)) new ImagePreview(app, row, context).open();
    else open();
  };
  const thumbnail = action(line, "", preview, "vvc-thumb");
  thumbnail.title = (imagePattern2.test(name2) ? "Preview" : "Open") + " " + name2;
  thumbnail.setAttribute("aria-label", thumbnail.title);
  if (context?.thumbnails !== false && imagePattern2.test(name2) && app.vault.getResourcePath) {
    const image = el(thumbnail, "img");
    image.loading = "lazy";
    image.decoding = "async";
    image.alt = "";
    image.onerror = () => {
      image.remove();
      (0, import_obsidian7.setIcon)(thumbnail, "image-off");
    };
    image.src = app.vault.getResourcePath(row.file);
  } else {
    const icon = /\.pdf$/i.test(name2) ? "file-text" : /\.(mp3|wav|flac|m4a|ogg)$/i.test(name2) ? "music" : /\.(webm|mp4|mov|mkv|ogv|3gp)$/i.test(name2) ? "video" : "image";
    (0, import_obsidian7.setIcon)(thumbnail, icon);
  }
  const info = el(line, "div", "vvc-attachment-path");
  info.title = row.path;
  el(info, "div", "vvc-file-name", name2);
  el(info, "small", "vvc-file-folder", folder || "/");
  if (row.sources?.length) {
    const refs = el(info, "details");
    el(refs, "summary", "", quantity(row.sources.length, "referring note"));
    for (const source2 of row.sources) action(refs, source2, () => openNote(app, source2, close), "vvc-source");
  } else if (row.category !== "Orphaned") {
    const badge = el(info, "small", "vvc-protection", row.reason);
    badge.title = row.category + " \xB7 " + row.reason;
    if (row.reason === "Modified in the last 24 hours" && row.file.stat) {
      const minutes = Math.ceil((row.file.stat.mtime + 864e5 - Date.now()) / 6e4);
      badge.textContent = minutes > 0 ? "Recent edit \xB7 " + Math.floor(minutes / 60) + "h " + minutes % 60 + "m left" : "Protection elapsed \xB7 Rescan";
    }
  }
  el(line, "span", "vvc-attachment-size", size(row.size));
  if (row.git === "Modified" || row.git === "Staged") {
    const git = el(line, "span", "vvc-git-state", row.git);
    git.title = "Git " + row.git.toLowerCase();
    git.setAttribute("aria-label", git.title);
  }
  const menu = action(line, "", () => {
    const actions = new import_obsidian7.Menu();
    actions.addItem((item) => item.setTitle("Open attachment").onClick(open));
    actions.addItem((item) => item.setTitle("Show in system explorer").onClick(() => {
      try {
        if (standaloneStamp(host, row.path) !== row.stamp) throw new Error();
        void revealFile(host.checkedPath(row.path)).catch(() => {
          new import_obsidian7.Notice("Cannot locate this attachment. Rescan.");
        });
      } catch {
        new import_obsidian7.Notice("Cannot locate this attachment. Rescan.");
      }
    }));
    actions.addItem((item) => item.setTitle("Copy vault path").onClick(() => {
      void navigator.clipboard.writeText(row.path).catch(() => new import_obsidian7.Notice("Cannot copy path."));
    }));
    const rect = menu.getBoundingClientRect();
    actions.showAtPosition({ x: rect.left, y: rect.bottom });
  }, "vvc-more");
  menu.setAttribute("aria-label", "Actions for " + name2);
  (0, import_obsidian7.setIcon)(menu, "more-horizontal");
}

// src/attachments/RemoteAttachmentPanel.ts
var import_obsidian8 = require("obsidian");

// src/attachments/RemoteAttachments.ts
var fs6 = __toESM(require("fs"));
var crypto = __toESM(require("crypto"));
var path4 = __toESM(require("path"));
var hash = (data) => crypto.createHash("sha256").update(data).digest("hex");
var RemoteAttachments = class {
  constructor(host, fetch = downloadMedia) {
    this.host = host;
    this.fetch = fetch;
  }
  async scan(files, progress) {
    const items = /* @__PURE__ */ new Map();
    const failures = [];
    let scanned = 0, skipped = 0;
    const host = this.host;
    host.checkReady();
    const result = await host.batch.run(files, async (file, signal) => {
      const name2 = file.path;
      if (!/\.(md|markdown)$/i.test(name2) || !editablePath(host, name2) || isDrawing(name2, "")) return;
      let text, before, found;
      try {
        before = standaloneStamp(host, name2);
        text = await host.app.vault.read(file);
        if (signal.aborted) return;
        if (before !== standaloneStamp(host, name2) || file.path !== name2 || text.includes("\0") || !Buffer.from(text).equals(await fs6.promises.readFile(host.checkedPath(name2)))) {
          failures.push({ name: name2, reason: "Changed or unsupported note" });
          return;
        }
        if (isDrawing(name2, text)) return;
        found = remoteLinks(text);
      } catch (error) {
        const reason = errorCode(error) === "ENOENT" ? "File no longer exists" : failureMessage(error) === "Not a standalone file." ? "Protected file \xB7 multiple hard links or non-regular file" : "Cannot safely read this note";
        failures.push({ name: name2, reason });
        return;
      }
      const note = { file, name: name2, digest: hash(text), stamp: before };
      scanned++;
      skipped += found.skipped;
      let line = 1, lineStart = 0, newline = text.indexOf("\n");
      for (const link of found.links.sort((a, b) => a.from - b.from)) {
        while (newline >= 0 && newline < link.from) {
          line++;
          lineStart = newline + 1;
          newline = text.indexOf("\n", lineStart);
        }
        let item = items.get(link.href);
        if (!item) {
          item = { href: link.href, kind: link.kind, occurrences: [] };
          items.set(link.href, item);
        }
        item.occurrences.push({ note, link, line, column: link.from - lineStart + 1 });
      }
    }, (done, total2) => {
      if (done % 20 === 0 || done === total2) progress(`Scanning notes \xB7 ${done} / ${total2}`);
    });
    if (result.cancelled) throw new Error("Scan cancelled.");
    return { items: [...items.values()], scanned, skipped, failures };
  }
  checkNote(note) {
    if (note.file.path !== note.name || this.host.app.vault.getAbstractFileByPath(note.name) !== note.file || standaloneStamp(this.host, note.name) !== note.stamp) throw new Error("Note changed. Rescan.");
  }
  async store(item, data, known, bySize, signal, report) {
    const { bytes, ext } = data;
    const digest2 = hash(bytes);
    const host = this.host;
    const first = item.occurrences[0].note;
    const targets = (name3) => item.occurrences.map(({ note, link }) => {
      this.checkNote(note);
      return localTarget(note.name, name3, link);
    });
    const candidates2 = bySize.get(bytes.length) || [];
    for (const candidate of candidates2) {
      if (signal.aborted || known.has(digest2)) break;
      if (candidate.extension.toLowerCase().replace(/^jpeg$/, "jpg") !== ext) continue;
      try {
        const name3 = candidate.path;
        const before = standaloneStamp(host, name3);
        const snapshot = await restoreSnapshot(host.checkedPath(name3));
        if (before === standaloneStamp(host, name3) && snapshot.sha256) known.set(snapshot.sha256, { name: name3, stamp: before });
      } catch {
      }
    }
    const existing = known.get(digest2);
    if (existing && standaloneStamp(host, existing.name) === existing.stamp) {
      const links2 = targets(existing.name);
      report.reused++;
      return { stored: existing, links: links2 };
    }
    if (signal.aborted) throw new Error("Cancelled.");
    this.checkNote(first);
    const filename = attachmentName(item.href, ext, digest2);
    const name2 = await host.app.fileManager.getAvailablePathForAttachment(filename, first.name);
    if (!editablePath(host, name2) || !name2.endsWith("." + ext) || host.app.vault.getAbstractFileByPath(name2)) {
      throw new Error("Unavailable attachment path.");
    }
    const links = targets(name2);
    const absolute = host.checkedPath(name2);
    const temp = path4.join(path4.dirname(absolute), ".vvc-download-" + crypto.randomBytes(16).toString("hex"));
    const handle = await fs6.promises.open(temp, "wx", 384);
    try {
      try {
        await handle.writeFile(bytes);
        await handle.sync();
      } finally {
        await handle.close();
      }
      if (signal.aborted) throw new Error("Cancelled.");
      host.checkReady();
      this.checkNote(first);
      host.checkedPath(name2);
      fs6.linkSync(temp, absolute);
      report.created.push(name2);
    } finally {
      await fs6.promises.unlink(temp);
    }
    const stored = { name: name2, stamp: standaloneStamp(host, name2) };
    if ((await restoreSnapshot(absolute)).sha256 !== digest2 || standaloneStamp(host, name2) !== stored.stamp) {
      throw new Error("Saved attachment changed.");
    }
    known.set(digest2, stored);
    return { stored, links };
  }
  async run(items, progress, local) {
    const report = { created: [], reused: 0, updated: [], replacements: 0, files: [], issues: [], cancelled: false };
    if (local && items.length !== 1) throw new Error("Select one URL for a local copy.");
    if (!items.length) throw new Error("Select at least one resource.");
    const host = this.host;
    const budget = { remaining: taskLimit };
    const bySize = /* @__PURE__ */ new Map();
    const known = /* @__PURE__ */ new Map();
    const edits = /* @__PURE__ */ new Map();
    const used = /* @__PURE__ */ new Set();
    const result = await host.batch.run([0], async (_, signal) => {
      host.checkReady();
      for (const file of host.app.vault.getFiles()) {
        if (!file.stat || !remoteType(file.path) || !editablePath(host, file.path)) continue;
        const group = bySize.get(file.stat.size) || [];
        group.push(file);
        bySize.set(file.stat.size, group);
      }
      for (const item of items) for (const { note } of item.occurrences) this.checkNote(note);
      for (let i = 0; i < items.length && !signal.aborted; i += 3) {
        const group = items.slice(i, i + 3);
        progress(local ? "Checking local copy" : `Downloading \xB7 ${i + 1}\u2013${i + group.length} of ${items.length}`);
        const results = await Promise.allSettled(group.map((item) => local ? readLocalCopy(local, item.kind) : this.fetch(item.href, item.kind, signal, budget)));
        for (const [j, item] of group.entries()) {
          if (signal.aborted) return;
          const index = i + j;
          const label = `#${index + 1} \xB7 ${item.kind.toUpperCase()} \xB7 ${new URL(item.href).hostname}`;
          const issue = (reason) => report.issues.push({
            message: label + " \xB7 " + reason,
            indices: [index],
            notes: [...new Set(item.occurrences.map((o) => o.note.name))]
          });
          const download = results[j];
          if (download.status !== "fulfilled") {
            issue(download.reason instanceof DownloadProblem ? download.reason.message : local ? "Could not read the local copy." : "Download interrupted or unavailable.");
            continue;
          }
          try {
            const { stored, links } = await this.store(item, download.value, known, bySize, signal, report);
            used.add(stored.name);
            for (const [k, { note, link }] of item.occurrences.entries()) {
              const list = edits.get(note) || [];
              list.push({ index, link, stored, target: links[k] });
              edits.set(note, list);
            }
          } catch {
            issue("Could not safely save or link this resource. Check the note and attachment folder.");
          }
        }
      }
      for (const [note, changes] of edits) {
        if (signal.aborted) return;
        progress("Updating " + note.name);
        try {
          this.checkNote(note);
          await host.app.vault.process(note.file, (text) => {
            host.checkReady();
            this.checkNote(note);
            if (signal.aborted || hash(text) !== note.digest) throw new Error("Note changed.");
            let boundary = text.length;
            for (const { link, stored, target } of changes.sort((a, b) => b.link.from - a.link.from)) {
              if (standaloneStamp(host, stored.name) !== stored.stamp || link.to > boundary) throw new Error("Resource changed.");
              text = text.slice(0, link.from) + target + text.slice(link.to);
              boundary = link.from;
            }
            return text;
          });
          report.updated.push(note.name);
          report.replacements += changes.length;
        } catch {
          report.issues.push({
            message: "Could not verify or update the note. Review before retrying.",
            notes: [note.name],
            indices: [...new Set(changes.map((c) => c.index))]
          });
        }
      }
    });
    report.cancelled = result.cancelled;
    for (const name2 of report.updated) report.files.push({ path: name2, action: "Updated", git: "Unknown" });
    for (const name2 of report.created) {
      report.files.push({ path: name2, action: "Saved", git: "Unknown" });
      used.delete(name2);
    }
    for (const name2 of used) report.files.push({ path: name2, action: "Reused", git: "Unknown" });
    if (report.files.length) {
      try {
        const states = await host.gitStates();
        const verified = report.files.map((file) => ({ ...file, git: states(file.path) }));
        report.files = verified;
      } catch {
      }
    }
    return report;
  }
};

// src/attachments/RemoteAttachmentPanel.ts
var RemoteAttachmentPanel = class {
  constructor(host, source2, close, contentEl, section) {
    this.host = host;
    this.source = source2;
    this.close = close;
    this.contentEl = contentEl;
    this.section = section;
    this.closed = false;
    this.running = false;
    this.selected = /* @__PURE__ */ new Set();
    this.states = { image: { page: 0, query: "" }, pdf: { page: 0, query: "" } };
    this.kind = "image";
    this.service = new RemoteAttachments(host);
    this.scopeName = source2?.path || "Entire vault";
  }
  dispose() {
    this.closed = true;
    if (this.running) this.host.batch.cancel();
  }
  page(title2, navigation = false) {
    const root = navigation && this.section ? this.section(title2) : this.contentEl;
    if (!navigation || !this.section) {
      root.replaceChildren();
      el(root, "h2", "vvc-modal-title", title2);
    }
    el(root, "p", "vvc-modal-copy", "Scope \xB7 " + this.scopeName);
    return root;
  }
  async task(title2, run) {
    if (this.closed || this.running) return;
    if (this.host.batch.active) {
      new import_obsidian8.Notice("An attachment task is already running.");
      return;
    }
    this.running = true;
    const root = this.page(title2);
    try {
      await run(taskProgress(root, this.host.batch));
    } catch (e) {
      if (this.closed) return;
      const error = this.page("Task stopped", true);
      el(error, "p", "vvc-modal-copy", problem(e));
      action(error, "Rescan", () => void this.scan());
    } finally {
      this.running = false;
    }
  }
  async scan(retry) {
    if (this.running || this.closed) return;
    const previous = new Map([...this.selected].map((item) => [item.href, item]));
    this.selected.clear();
    await this.task("Scanning remote attachments", async (progress) => {
      const { vault } = this.host.app;
      if (this.source && this.source.path !== this.scopeName) throw new Error("Scope changed. Reopen the command.");
      const files = this.source instanceof import_obsidian8.TFile ? [this.source] : vault.getFiles().filter((f) => !this.source || this.source.path === "/" || f.path.startsWith(this.source.path + "/"));
      const firstScan = !this.plan;
      this.plan = await this.service.scan(files, progress);
      if (this.closed) return;
      if (retry) {
        const wanted = new Map(retry.map((item) => [item.href, new Set(item.occurrences.map((o) => o.note.name))]));
        for (const item of this.plan.items) {
          const notes = wanted.get(item.href);
          if (!notes) continue;
          const occurrences = item.occurrences.filter((o) => notes.has(o.note.name));
          if (occurrences.length) this.selected.add({ ...item, occurrences });
        }
        if (this.selected.size) {
          this.review([...this.selected], true);
          return;
        }
        new import_obsidian8.Notice("No failed links remain in the original notes.");
      }
      if (!retry) for (const item of this.plan.items) {
        const old = previous.get(item.href);
        if (old && old.occurrences.length === item.occurrences.length && old.occurrences.every((o, i) => o.note.file === item.occurrences[i].note.file && o.note.stamp === item.occurrences[i].note.stamp)) this.selected.add(item);
      }
      if (firstScan || !this.plan.items.some((item) => item.kind === this.kind))
        this.kind = this.plan.items.some((i) => i.kind === "image") ? "image" : "pdf";
      if (!this.closed) this.preview();
    });
  }
  async retrySkipped() {
    await this.task("Retrying skipped notes", async (progress) => {
      const { vault } = this.host.app;
      if (this.source && this.source.path !== this.scopeName) throw new Error("Scope changed. Reopen the command.");
      const files = [];
      const missing = this.plan.failures.filter((issue) => {
        const file = vault.getAbstractFileByPath(issue.name);
        if (!(file instanceof import_obsidian8.TFile)) return true;
        files.push(file);
        return false;
      });
      const result = await this.service.scan(files, progress);
      if (this.closed) return;
      const existing = new Map(this.plan.items.map((item) => [item.href, item]));
      for (const item of result.items) {
        const match = existing.get(item.href);
        if (match) {
          this.selected.delete(match);
          match.occurrences.push(...item.occurrences);
        } else this.plan.items.push(item);
      }
      this.plan.scanned += result.scanned;
      this.plan.skipped += result.skipped;
      this.plan.failures = [...missing, ...result.failures];
      if (!this.plan.items.some((item) => item.kind === this.kind) && result.items.length) this.kind = result.items[0].kind;
      this.preview();
    });
  }
  preview() {
    const root = this.page("Remote attachments", true);
    const plan = this.plan;
    const items = plan.items.filter((item) => item.kind === this.kind);
    const summary = el(root, "div", "vvc-attachment-bar");
    el(summary, "span", "", `${quantity(plan.scanned, "note")} \xB7 ${quantity(plan.items.length, "URL")} \xB7 ${plan.skipped} links skipped`);
    action(summary, "Rescan", () => void this.scan());
    if (plan.failures.length) {
      const details = el(root, "details", "vvc-scan-issues");
      el(details, "summary", "vvc-attachment-warning", quantity(plan.failures.length, "note") + " skipped \xB7 View details");
      action(details, "Retry skipped notes", () => void this.retrySkipped());
      pagedList(details, plan.failures, { empty: "", render: (list, issue) => {
        el(list, "div", "vvc-attachment-row", issue.name + " \xB7 " + issue.reason);
      } });
    }
    el(root, "p", "vvc-modal-copy", "Images include static SVG. Scanning is local. Downloading contacts selected hosts and redirect destinations. Identical content can reuse a vault file. New files follow the first linked note\u2019s attachment settings.");
    const tabs = el(root, "div", "vvc-attachment-tabs");
    for (const kind of ["image", "pdf"]) {
      const label = kind === "pdf" ? "PDF" : "Images";
      const count2 = plan.items.filter((item) => item.kind === kind).length;
      const button = action(tabs, label + " \xB7 " + count2, () => {
        this.kind = kind;
        this.preview();
      });
      button.setAttribute("aria-pressed", String(this.kind === kind));
    }
    let visible = /* @__PURE__ */ new Set();
    const update = () => {
      next.disabled = !this.selected.size;
      const outside = [...this.selected].filter((item) => !visible.has(item)).length;
      count.textContent = this.selected.size + " selected" + (outside ? " \xB7 " + outside + " outside current tab or filter" : "");
    };
    let ready = false;
    const draw = pagedList(root, items, {
      visible: (_, matches) => {
        visible = new Set(matches);
        if (ready) update();
      },
      state: this.states[this.kind],
      placeholder: "Filter by host or note",
      matches: (item, q) => new URL(item.href).host.includes(q) || item.occurrences.some((o) => o.note.name.toLowerCase().includes(q)),
      render: (list, item) => this.row(list, item, update),
      select: (page) => {
        page.forEach((i) => this.selected.add(i));
        update();
      },
      selectAll: (items2) => {
        items2.forEach((i) => this.selected.add(i));
        update();
      },
      empty: "No remote attachments of this type."
    });
    const footer = el(root, "div", "vvc-attachment-bar");
    const count = el(footer, "span");
    count.setAttribute("role", "status");
    action(footer, "Clear selection", () => {
      this.selected.clear();
      draw();
    });
    const next = action(footer, "Review selection", () => this.review([...this.selected]), "mod-cta");
    ready = true;
    update();
  }
  row(list, item, update, number2) {
    const row = el(list, update ? "label" : "div", "vvc-attachment-row");
    if (update) {
      const box = el(row, "input");
      box.type = "checkbox";
      box.checked = this.selected.has(item);
      box.addEventListener("change", () => {
        if (box.checked) this.selected.add(item);
        else this.selected.delete(item);
        update();
      });
    }
    const details = el(row, "div", "vvc-attachment-path");
    const url = new URL(item.href);
    const file = url.pathname.split("/").pop() || "resource";
    el(details, "div", "", (number2 ? "#" + number2 + " \xB7 " : "") + url.host + " / " + file);
    const sources = /* @__PURE__ */ new Map();
    for (const { note, line, column } of item.occurrences) {
      if (!sources.has(note.name)) sources.set(note.name, `${note.name} \xB7 L${line}:${column}`);
    }
    el(details, "small", "", [...sources.values()].join(" \xB7 "));
    el(row, "span", "vvc-attachment-size", item.kind.toUpperCase() + " \xD7 " + item.occurrences.length);
  }
  review(items, retry = false) {
    if (!items.length) return;
    const root = this.page("Download and update notes?");
    const notes = new Set(items.flatMap((i) => i.occurrences.map((o) => o.note.name)));
    el(root, "p", "vvc-modal-copy", `${quantity(items.length, "URL")} across ${quantity(notes.size, "note")}. Static SVG up to 2 MiB, other files up to 20 MiB, 200 MiB per batch. Only successful downloads replace links. Cancellation keeps completed changes. Check Git status before committing.`);
    const list = el(root, "div", "vvc-attachment-list");
    items.forEach((item, i) => this.row(list, item, void 0, i + 1));
    const footer = el(root, "div", "vvc-modal-actions");
    action(footer, "Back", () => {
      if (retry) this.selected.clear();
      this.preview();
    });
    if (items.length === 1) {
      const picker = el(root, "input");
      picker.type = "file";
      picker.hidden = true;
      picker.accept = items[0].kind === "pdf" ? ".pdf" : imageExtensions.map((ext) => "." + ext).join(",");
      action(footer, "Choose local copy", () => picker.click());
      picker.addEventListener("change", () => {
        const copy = picker.files?.[0];
        if (!copy || this.closed || this.running || !root.contains(picker)) return;
        const confirm = this.page("Use this local copy?");
        this.row(confirm, items[0]);
        el(confirm, "p", "vvc-modal-copy", copy.name + " \xB7 Verify this file matches the selected URL. All listed links will use it. No network request will be made.");
        const actions = el(confirm, "div", "vvc-modal-actions");
        action(actions, "Back", () => this.review(items, retry));
        action(actions, "Use local copy", () => void this.task("Checking local copy", async (progress) => {
          this.report(await this.service.run(items, progress, copy), items);
        }), "mod-cta");
      });
    }
    action(footer, "Download & update", () => void this.task("Localizing attachments", async (progress) => {
      this.report(await this.service.run(items, progress), items);
    }), "mod-cta");
  }
  report(result, items) {
    const summary = `${quantity(result.replacements, "link")} updated in ${quantity(result.updated.length, "note")} \xB7 ${result.created.length} saved \xB7 ${result.reused} reused \xB7 ${quantity(result.issues.length, "issue")}`;
    if (this.closed) {
      new import_obsidian8.Notice(summary, 1e4);
      return;
    }
    const root = this.page(result.cancelled ? "Download cancelled" : "Download results", true);
    el(root, "p", "vvc-modal-copy", summary);
    if (result.cancelled || result.issues.length) el(
      root,
      "p",
      "vvc-attachment-warning",
      "Review the files below. Some saved files may still be unlinked."
    );
    const list = el(root, "div", "vvc-attachment-list");
    const failed = /* @__PURE__ */ new Map();
    const reviewFailed = (indices) => void this.scan(indices.map((index) => {
      const item = items[index];
      const notes = failed.get(index);
      return { ...item, occurrences: item.occurrences.filter((o) => notes.has(o.note.name)) };
    }));
    for (const issue of result.issues) {
      const row = el(list, "div", "vvc-attachment-row");
      const details = el(row, "div", "vvc-attachment-path");
      el(details, "div", "", issue.message);
      for (const index of issue.indices) {
        const notes = failed.get(index) || /* @__PURE__ */ new Set();
        issue.notes.forEach((n) => notes.add(n));
        failed.set(index, notes);
      }
      const single = issue.indices.length === 1 ? items[issue.indices[0]] : null;
      if (single) action(details, "Review this resource", () => reviewFailed(issue.indices));
      for (const note of issue.notes) {
        const source2 = el(details, "div", "vvc-attachment-bar");
        const location = single?.occurrences.find((o) => o.note.name === note);
        el(source2, "small", "", location ? `${note} \xB7 L${location.line}:${location.column}` : note);
        action(source2, "Open note", () => openNote(this.host.app, note, this.close));
      }
    }
    if (result.files.some((f) => f.git === "Ignored" || f.git === "Untracked")) {
      el(root, "p", "vvc-attachment-warning", "Ignored or untracked files may be missing from Git history. Check both attachments and notes before committing.");
    }
    if (result.files.some((f) => f.git === "Unknown")) el(root, "p", "vvc-attachment-warning", "Git status unavailable. Refresh Version Control.");
    for (const file of result.files) {
      const line = el(list, "div", "vvc-attachment-row");
      el(line, "div", "vvc-attachment-path", file.action + " \xB7 " + file.path);
      el(line, "span", file.git === "Ignored" ? "vvc-attachment-warning" : "vvc-attachment-state", file.git);
    }
    const footer = el(root, "div", "vvc-modal-actions");
    if (failed.size) action(footer, "Retry failed", () => reviewFailed([...failed.keys()]));
    action(footer, "Rescan", () => void this.scan());
    action(footer, "Done", () => this.close(), "mod-cta");
  }
};

// src/attachments/AttachmentManagerModal.ts
var import_obsidian9 = require("obsidian");

// src/attachments/AttachmentScanner.ts
var bufferApi2 = __toESM(require("buffer"));

// src/attachments/NoteDeletion.ts
var fs7 = __toESM(require("fs"));
function deletableNote(host, name2) {
  return /\.(md|markdown)$/i.test(name2) && editablePath(host, name2) && !isDrawing(name2, "");
}
async function saveSelectedNotes(host, files, signal, progress) {
  const { workspace, vault, metadataCache } = host.app;
  host.checkReady(/* @__PURE__ */ new Set());
  const selected = new Set(files);
  const views = /* @__PURE__ */ new Map();
  for (const leaf of workspace.getLeavesOfType("markdown")) {
    const view = leaf.view;
    const file = view.file;
    if (!file || !selected.has(file)) continue;
    const previous = views.get(file);
    if (previous && previous.getViewData() !== view.getViewData())
      throw new Error("Open editors disagree. Resolve the edits before deleting " + file.path);
    views.set(file, view);
  }
  const pending = /* @__PURE__ */ new Map();
  for (const [file, view] of views) {
    const name2 = file.path;
    const stamp = safeNote(host, name2);
    const text = view.getViewData();
    if (typeof text !== "string" || isDrawing(name2, text))
      throw new Error("Cannot verify the selected note: " + name2);
    if (fs7.readFileSync(host.checkedPath(name2), "utf8") !== text)
      pending.set(file, { view, name: name2, text, stamp });
  }
  if (!pending.size) return;
  const indexed = /* @__PURE__ */ new Set();
  const resolved = /* @__PURE__ */ new Set();
  const changedRef = metadataCache.on("changed", (file, data) => {
    const entry = pending.get(file);
    if (!entry) return;
    resolved.delete(file);
    if (entry.text === data) indexed.add(file);
    else indexed.delete(file);
  });
  const resolveRef = metadataCache.on("resolve", (file) => {
    if (indexed.has(file)) resolved.add(file);
  });
  try {
    for (const [file, { view, name: name2, text, stamp }] of pending) {
      if (signal.aborted) throw new Error("Cancelled.");
      host.checkReady(/* @__PURE__ */ new Set());
      progress("Saving " + name2);
      if (file.path !== name2 || vault.getAbstractFileByPath(name2) !== file || view.file !== file || view.getViewData() !== text)
        throw new Error("Note changed. Review again: " + name2);
      const path7 = host.checkedPath(name2);
      const current = safeNote(host, name2);
      if (fs7.readFileSync(path7, "utf8") !== text) {
        if (current !== stamp) throw new Error("File changed on disk. Review again: " + name2);
        try {
          await view.save();
        } catch (error) {
          throw new Error("Could not save " + name2 + ". " + failureMessage(error));
        }
      }
      if (fs7.readFileSync(path7, "utf8") !== text)
        throw new Error("Could not verify the saved note. Save and retry: " + name2);
    }
    progress("Waiting for attachment references\u2026");
    const deadline = Date.now() + 1e4;
    while (resolved.size !== pending.size) {
      if (signal.aborted) throw new Error("Cancelled.");
      if (Date.now() >= deadline) throw new Error("Notes saved. Wait for indexing and retry deletion.");
      await new Promise((resolve2) => window.setTimeout(resolve2, 50));
    }
    for (const [file, { name: name2, text }] of pending) {
      if (file.path !== name2 || vault.getAbstractFileByPath(name2) !== file || fs7.readFileSync(host.checkedPath(name2), "utf8") !== text)
        throw new Error("Note changed after saving. Review again: " + name2);
    }
  } finally {
    metadataCache.offref(changedRef);
    metadataCache.offref(resolveRef);
  }
}
var NoteSelection = class {
  constructor(host, files, rows) {
    this.host = host;
    this.selected = /* @__PURE__ */ new Set();
    this.candidates = /* @__PURE__ */ new Set();
    this.uncertain = /* @__PURE__ */ new Set();
    this.sources = /* @__PURE__ */ new Map();
    this.notes = [];
    this.names = /* @__PURE__ */ new Map();
    this.selected = new Set(files);
    if (!files.length || files.length !== this.selected.size) throw new Error("Select distinct Markdown notes.");
    for (const row of rows) {
      const base2 = row.path.split("/").pop().normalize("NFC").toLowerCase();
      const paths = this.names.get(base2) || [];
      paths.push(row.path);
      this.names.set(base2, paths);
    }
  }
  take(file, text, size2, stamp, gitState) {
    if (!this.selected.has(file)) return false;
    const name2 = file.path;
    const git = gitState(name2);
    const cache = this.host.app.metadataCache;
    const meta2 = cache.getFileCache(file);
    if (!meta2 || !cache.resolvedLinks[name2]) throw new Error("Waiting for the Markdown index: " + name2);
    if (isDrawing(name2, text) || safeNote(this.host, name2) !== stamp || git === "Staged")
      throw new Error("Changed, staged or protected note: " + name2);
    this.notes.push({ file, path: name2, stamp, git, size: size2, category: "Referenced", reason: "Selected note" });
    for (const ref of [...meta2.links || [], ...meta2.embeds || []]) {
      const raw = ref.link.split(/[?#]/)[0];
      if (!raw || /^(?:[a-z][\w+.-]*:|\/\/)/i.test(raw)) continue;
      const dest = cache.getFirstLinkpathDest(raw, name2);
      const matches = this.names.get(raw.split("/").pop().normalize("NFC").toLowerCase());
      if (!matches) continue;
      if (!dest || !matches.includes(dest.path) || !cache.resolvedLinks[name2][dest.path] || !ref.original || text.slice(ref.position.start.offset, ref.position.end.offset) !== ref.original || matches.length > 1 && raw.replace(/^\//, "") !== dest.path) {
        for (const path7 of matches) this.uncertain.add(path7);
        continue;
      }
      this.candidates.add(dest.path);
    }
    return true;
  }
  protect(target, source2) {
    const paths = this.sources.get(target) || /* @__PURE__ */ new Set();
    paths.add(source2);
    this.sources.set(target, paths);
  }
  plan(rows) {
    if (this.notes.length !== this.selected.size) throw new Error("Selected notes changed. Review again.");
    const plan = { notes: this.notes, exclusive: [], kept: [] };
    for (const row of rows) {
      const sources = Array.from(this.sources.get(row.path) || []);
      if (!this.candidates.has(row.path)) {
        if (this.uncertain.has(row.path)) plan.kept.push({ ...row, sources, reason: "Unverified link" });
        continue;
      }
      if (sources.length || row.category !== "Orphaned" || !editablePath(this.host, row.path))
        plan.kept.push({ ...row, sources });
      else plan.exclusive.push(row);
    }
    return plan;
  }
};

// src/attachments/AttachmentScanner.ts
var fs8 = __toESM(require("fs"));
var path5 = __toESM(require("path"));
var source = /\.(md|markdown|canvas|excalidraw)$/i;
var day = 864e5;
function checkCancelled(signal) {
  if (signal.aborted) throw new Error("Cancelled.");
}
var AttachmentScanner = class {
  constructor(host) {
    this.host = host;
    this.folders = [];
    // Only the manager's display scans may reuse text. Always resolve references
    // again, since a new file can change the destination of an unchanged link.
    this.displaySources = /* @__PURE__ */ new Map();
    this.history = new CleanupHistory(host);
  }
  emptyFolders() {
    return folderPlan(this.folders);
  }
  async cleanFolders(selection, progress) {
    const known = new Set(this.emptyFolders());
    if (!selection.length || selection.some((folder) => !known.has(folder))) throw new Error("Rescan empty folders.");
    let result = { removed: [], skipped: [] };
    await this.host.batch.run([0], async (_, signal) => {
      result = await removeFolders(this.host, selection, signal, progress);
    });
    return result;
  }
  brokenLinks() {
    const { metadataCache, vault } = this.host.app;
    const result = [];
    for (const [name2, targets] of Object.entries(metadataCache.unresolvedLinks)) {
      if (!/\.(md|markdown)$/i.test(name2) || !visiblePath(this.host, name2) || !vault.getAbstractFileByPath(name2)) continue;
      for (const raw of Object.keys(targets)) {
        let target = raw.split(/[|#?]/, 1)[0];
        try {
          target = decodeURIComponent(target);
        } catch {
          continue;
        }
        if (!attachmentPattern.test(target) || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(target)) continue;
        if (!metadataCache.getFirstLinkpathDest(target, name2) && !vault.getAbstractFileByPath(target)) {
          result.push({ source: name2, target });
        }
      }
    }
    return result;
  }
  checkRevision(revision) {
    if (this.host.revision() !== revision) throw new Error("Vault changed. Save your work and rescan.");
  }
  async inspect(signal, progress, project, selected, display = false) {
    const { app, root } = this.host;
    const { vault, metadataCache } = app;
    const notePaths = selected && new Set(selected.map((file) => file.path));
    this.host.checkReady(notePaths);
    const revision = this.host.revision();
    const indexed = vault.getFiles();
    const files = new Map(indexed.map((f) => [f.path.normalize("NFC"), f]));
    if (indexed.length !== files.size) throw new Error("Ambiguous Unicode paths in the Vault.");
    const contents = /* @__PURE__ */ new Map();
    const sources = /* @__PURE__ */ new Map();
    const directories = /* @__PURE__ */ new Map();
    const rows = [];
    const folders = [];
    const scope = attachmentRoot(this.host);
    progress("Checking files and Git status\u2026");
    const git = await this.host.gitStates();
    const open = /* @__PURE__ */ new Set();
    app.workspace.iterateAllLeaves((leaf) => {
      const file = leaf.view?.file;
      if (file?.path) open.add(file.path);
    });
    const pending = [{ folder: "", nested: false }];
    while (pending.length) {
      checkCancelled(signal);
      const { folder, nested } = pending.pop();
      const absolute = folder ? this.host.checkedPath(folder) : root;
      const info = await fs8.promises.lstat(absolute);
      if (!info.isDirectory() || info.isSymbolicLink()) throw new Error("Unsafe directory: " + folder);
      directories.set(absolute, fingerprint(info));
      const entries = await fs8.promises.readdir(absolute, { withFileTypes: true });
      contents.set(absolute.normalize("NFC"), new Set(entries.map((e) => e.name.normalize("NFC")).filter((n) => n !== ".trash")));
      const inRepo = nested || !!folder && entries.some((e) => e.name === ".git");
      if (!inRepo && folder.startsWith(scope + "/") && visiblePath(this.host, folder)) {
        folders.push({ path: folder, identity: folderIdentity(info), children: entries.map((entry) => entry.name) });
      }
      for (const entry of entries) {
        checkCancelled(signal);
        const name2 = entry.name;
        const relative3 = folder ? folder + "/" + name2 : name2;
        if (name2.startsWith(".") || relative3 === vault.configDir) continue;
        if (entry.isSymbolicLink()) throw new Error("Cannot check linked file or directory: " + relative3);
        if (entry.isFile() && !visiblePath(this.host, relative3)) continue;
        if (entry.isDirectory()) {
          pending.push({ folder: relative3, nested: inRepo });
          continue;
        }
        if (!source.test(name2) && !attachmentPattern.test(name2)) continue;
        const file = files.get(relative3.normalize("NFC"));
        if (!file || !entry.isFile()) throw new Error("Waiting for Vault indexing: " + relative3);
        const stat2 = await fs8.promises.lstat(this.host.checkedPath(file.path));
        if (!stat2.isFile()) throw new Error("Unsafe file: " + relative3);
        if (source.test(name2)) {
          sources.set(file.path, fingerprint(stat2));
          continue;
        }
        const state = git(file.path);
        const reason = inRepo ? "Nested Git repository" : stat2.nlink !== 1 ? "Multiple hard links" : /\.excalidraw\./i.test(name2) ? "Excalidraw resource" : open.has(file.path) ? "Open in Obsidian" : state === "Staged" || state === "Modified" ? "Pending Git changes" : !selected && Date.now() - stat2.mtimeMs < day ? "Modified in the last 24 hours" : "";
        rows.push({
          path: file.path,
          file,
          stamp: fingerprint(stat2),
          size: stat2.size,
          git: state,
          category: reason ? "Protected" : "Orphaned",
          reason: reason || "No reference found"
        });
      }
    }
    const selection = selected && new NoteSelection(this.host, selected, rows);
    const sourcesByPath = /* @__PURE__ */ new Map();
    const refs = new AttachmentReferences(rows.map((r) => r.path), metadataCache, (target, source2, category) => {
      if (selection) return selection.protect(target, source2);
      if (category !== "Referenced") return;
      const names = sourcesByPath.get(target) || /* @__PURE__ */ new Set();
      names.add(source2);
      sourcesByPath.set(target, names);
    });
    const next = /* @__PURE__ */ new Map();
    let remaining = 16 * 1024 * 1024;
    let index = 0;
    for (const [name2, stamp] of sources) {
      checkCancelled(signal);
      if (index++ % 20 === 0) progress(`Checking references \xB7 ${index} / ${sources.size}`);
      const file = files.get(name2.normalize("NFC"));
      const cached = display && this.displaySources.get(name2);
      if (cached && cached.stamp === stamp) {
        refs.add(file, cached.text);
        if ((remaining -= cached.text.length * 2) >= 0) next.set(name2, cached);
        continue;
      }
      const absolute = this.host.checkedPath(name2);
      const handle = await fs8.promises.open(absolute, fs8.constants.O_RDONLY | (fs8.constants.O_NOFOLLOW || 0));
      try {
        if (fingerprint(await handle.stat()) !== stamp) throw new Error("Source changed: " + name2);
        const bytes = await handle.readFile();
        const text = bytes.toString("utf8");
        if (text.includes("\0") || text.includes("\uFFFD") && !bytes.equals(bufferApi2.Buffer.from(text))) throw new Error("Cannot verify source encoding: " + name2);
        if (display && (remaining -= text.length * 2) >= 0) next.set(name2, { stamp, text });
        if (selection?.take(file, text, bytes.length, stamp, git)) continue;
        const proposed = project ? project(file, text) : text;
        refs.add(file, proposed, proposed !== text);
      } finally {
        await handle.close();
      }
    }
    for (const row of rows) {
      const finding = refs.get(row.path);
      if (sourcesByPath.has(row.path)) row.sources = Array.from(sourcesByPath.get(row.path));
      if (finding && (row.category === "Orphaned" || finding.category === "Referenced")) Object.assign(row, finding);
    }
    rows.sort((a, b) => b.size - a.size || a.path.localeCompare(b.path));
    const sourceFiles = /* @__PURE__ */ new Map();
    for (const [name2, stamp] of sources) sourceFiles.set(path5.join(root, name2), stamp);
    const inventory = { folders, rows, sourceFiles, directories, contents, revision, git };
    if (display) progress("Verifying files and folders\u2026");
    await this.verify(inventory, signal, notePaths);
    if (display) this.displaySources = next;
    if (selection && notePaths) {
      for (const leaf of app.workspace.getLeavesOfType("markdown")) {
        const view = leaf.view;
        if (!view.file || notePaths.has(view.file.path)) continue;
        const draft = view.getViewData?.();
        if (typeof draft !== "string") throw new Error("Cannot verify editor references: " + view.file.path);
        refs.add(view.file, draft, true);
      }
      inventory.plan = selection.plan(rows);
    }
    return inventory;
  }
  // Recheck on-disk sources too: external changes can precede Obsidian's events.
  async verify(inventory, signal, notePaths) {
    this.checkRevision(inventory.revision);
    checkCancelled(signal);
    let start = Date.now(), count = 0;
    for (const group of [inventory.directories, inventory.sourceFiles]) {
      for (const [absolute, stamp] of group) {
        if (fingerprint(fs8.lstatSync(absolute)) !== stamp) {
          throw new Error("Files changed during the check. Rescan before continuing.");
        }
        if (++count % 64 === 0 && Date.now() - start >= 6) {
          await new Promise((resolve2) => window.setTimeout(resolve2, 0));
          checkCancelled(signal);
          this.checkRevision(inventory.revision);
          start = Date.now();
        }
      }
    }
    this.checkRevision(inventory.revision);
    this.host.checkReady(notePaths);
    checkCancelled(signal);
  }
  async scan(progress, project, display = false) {
    let rows = [];
    const result = await this.host.batch.run([0], async (_, signal) => {
      const inventory = await this.inspect(signal, progress, project, void 0, display && !project);
      rows = inventory.rows;
      this.folders = inventory.folders;
    });
    if (result.cancelled) throw new Error("Scan cancelled.");
    return rows;
  }
  async reviewNotes(files, progress) {
    let plan;
    const result = await this.host.batch.run([0], async (_, signal) => {
      await saveSelectedNotes(this.host, files, signal, progress);
      checkCancelled(signal);
      plan = (await this.inspect(signal, progress, void 0, files)).plan;
    });
    if (result.cancelled) throw new Error("Scan cancelled.");
    return plan;
  }
  async deleteNotes(plan, progress) {
    const rows = [...plan.notes, ...plan.exclusive];
    const records = [];
    let moved = 0;
    let folders = { removed: [], skipped: [] };
    await this.host.batch.run([0], async (_, signal) => {
      this.host.checkReady(new Set(plan.notes.map((row) => row.path)));
      const batch = this.history.start();
      let inventory;
      try {
        for (const row of rows) {
          checkCancelled(signal);
          progress("Preparing recovery \xB7 " + row.path);
          const record = await this.history.prepare(batch, row);
          record.noteBatch = rows.length;
          record.id += "-notes";
          await this.history.begin(record);
          records.push(record);
        }
        inventory = await this.inspect(signal, progress, void 0, plan.notes.map((r) => r.file));
        const fresh = new Map([...inventory.plan.notes, ...inventory.plan.exclusive].map((r) => [r.path, r]));
        if (fresh.size !== rows.length) throw new Error("Reference changes detected. Review again.");
        for (const row of rows) {
          const next = fresh.get(row.path);
          if (!next || next.file !== row.file || next.stamp !== row.stamp || next.git !== row.git || inventory.git(row.path) !== row.git || this.host.app.vault.getAbstractFileByPath(row.path) !== row.file || fingerprint(fs8.lstatSync(this.host.checkedPath(row.path))) !== row.stamp)
            throw new Error("File or references changed. Review again: " + row.path);
        }
        checkCancelled(signal);
        for (const record of records) {
          this.history.transfer(record);
          moved++;
        }
        for (const record of records) await this.history.finish(record);
      } catch (error) {
        await this.history.rollbackNotes(records, moved);
        throw error;
      }
      folders = await removeFolders(this.host, folderPlan(inventory.folders, rows.map((r) => r.path)), signal, progress, /* @__PURE__ */ new Set());
    });
    return { ...folders, batch: records[0].batch };
  }
  // Projection is only used to populate the dialog. Rebuild from real files
  // and the live metadata index after saving edits, before any image moves.
  async moveImage(row, record, signal) {
    for (let attempt = 0; ; attempt++) {
      const inventory = await this.inspect(signal, () => {
      });
      const current = inventory.rows.find((r) => r.path === row.path);
      if (!current || current.stamp !== row.stamp || current.file !== row.file || inventory.git(row.path) !== row.git)
        throw new Error("Image changed. Review again.");
      if (current.category !== "Orphaned") {
        if (attempt >= 2) throw new Error("Image is still referenced or protected. Try removing only the reference.");
        await new Promise((resolve2) => window.setTimeout(resolve2, 150));
        continue;
      }
      const stat2 = fs8.lstatSync(this.host.checkedPath(row.path));
      if (signal.aborted || !stat2.isFile() || fingerprint(stat2) !== row.stamp || this.host.app.vault.getAbstractFileByPath(row.path) !== row.file) throw new Error("Image changed.");
      this.history.transfer(record);
      this.folders = inventory.folders;
      return;
    }
  }
  async pruneImageFolders(name2, signal) {
    return removeFolders(this.host, folderPlan(this.folders, [name2]), signal, () => {
    });
  }
  async review(selection, progress) {
    const rows = await this.scan(progress);
    const fresh = new Map(rows.map((row) => [row.path, row]));
    const ready = [], skipped = [];
    const duplicates = /* @__PURE__ */ new Set();
    const flat = /* @__PURE__ */ new Set();
    this.host.checkedPath(".trash/vault-version-control/check");
    for (const row of selection) {
      const next = fresh.get(row.path);
      if (!next || next.category !== "Orphaned" || next.file !== row.file || next.stamp !== row.stamp || next.git !== row.git) {
        skipped.push(row.path + " \xB7 Changed or no longer orphaned");
        continue;
      }
      if (/[\\:\0]/.test(row.path)) {
        skipped.push(row.path + " \xB7 Unsupported path");
        continue;
      }
      const base2 = path5.basename(row.path);
      if (flat.has(base2) || fs8.existsSync(this.host.checkedPath(".trash/" + base2))) duplicates.add(row.path);
      flat.add(base2);
      ready.push(next);
    }
    return { ready, skipped, duplicates, folders: folderPlan(this.folders, ready.map((row) => row.path)) };
  }
  async clean(selection, progress) {
    let batchId = "";
    const moved = [], issues = [];
    let cleanup = { removed: [], skipped: [] };
    if (!selection.length || selection.some((row) => row.category !== "Orphaned") || new Set(selection.map((row) => row.path)).size !== selection.length) throw new Error("Select orphaned attachments first.");
    const { app } = this.host;
    try {
      const batch = await this.host.batch.run([0], async (_, signal) => {
        this.host.checkReady();
        batchId = this.history.start();
        const inventory = await this.inspect(signal, progress);
        const fresh = new Map(inventory.rows.map((row) => [row.path, row]));
        for (const row of selection) {
          const next = fresh.get(row.path);
          if (next?.category !== "Orphaned" || next.stamp !== row.stamp || next.file !== row.file || next.git !== row.git) {
            throw new Error("Selection changed. Rescan before moving " + row.path);
          }
        }
        for (const [i, row] of selection.entries()) {
          progress(`${i + 1} / ${selection.length} \xB7 ${moved.length} moved \xB7 ${issues.length} skipped \xB7 ${row.path}`);
          checkCancelled(signal);
          let record;
          try {
            record = await this.history.prepare(batchId, row);
            checkCancelled(signal);
            await this.history.begin(record);
          } catch (e) {
            if (!isRecord(e) || !["EACCES", "EPERM", "ENAMETOOLONG", "ENOENT"].includes(errorCode(e)) || typeof e.path === "string" && e.path.includes("cleanup-history")) throw e;
            issues.push(row.path + " \xB7 " + failureMessage(e));
            continue;
          }
          await this.verify(inventory, signal);
          if (inventory.git(row.path) !== row.git) throw new Error("Git status changed. Rescan.");
          const absolute = this.host.checkedPath(row.path);
          app.workspace.iterateAllLeaves((leaf) => {
            if (leaf.view?.file?.path === row.path) throw new Error("Attachment is open: " + row.path);
          });
          const stat2 = fs8.lstatSync(absolute);
          if (!stat2.isFile() || fingerprint(stat2) !== row.stamp || row.file.path !== row.path || app.vault.getAbstractFileByPath(row.path) !== row.file) throw new Error("Attachment changed: " + row.path);
          try {
            this.history.transfer(record);
          } catch (e) {
            if (!isRecord(e) || e.syscall !== "link" || !["EEXIST", "EACCES", "EPERM", "EXDEV", "EMLINK"].includes(errorCode(e))) throw e;
            await this.history.discardPending(record);
            issues.push(row.path + " \xB7 " + failureMessage(e));
            continue;
          }
          moved.push(row.path);
          await this.history.finish(record);
          const parent = path5.dirname(absolute);
          const original = inventory.contents.get(parent.normalize("NFC"));
          if (!original) throw new Error("Attachment directory changed. Rescan.");
          original.delete(path5.basename(absolute).normalize("NFC"));
          const parentStat = fs8.lstatSync(parent);
          if (!parentStat.isDirectory() || parentStat.isSymbolicLink()) throw new Error("Unsafe directory after move.");
          const names = fs8.readdirSync(parent).filter((n) => n !== ".trash");
          if (names.length !== original.size || names.some((n) => !original.has(n.normalize("NFC")))) {
            throw new Error("Directory changed during cleanup. Rescan.");
          }
          const originalPath = inventory.directories.has(parent) ? parent : [...inventory.directories.keys()].find((p) => p.normalize("NFC") === parent.normalize("NFC"));
          if (!originalPath) throw new Error("Directory changed. Rescan.");
          inventory.directories.set(originalPath, fingerprint(parentStat));
        }
        cleanup = await removeFolders(this.host, folderPlan(inventory.folders, moved), signal, progress);
      });
      return { batchId, moved, issues, folders: cleanup.removed, folderIssues: cleanup.skipped, error: batch.cancelled ? "Cancelled." : "" };
    } catch (e) {
      return { batchId, moved, issues, folders: cleanup.removed, folderIssues: cleanup.skipped, error: failureMessage(e) };
    }
  }
};

// src/attachments/AttachmentManagerModal.ts
function total(rows) {
  return size(rows.reduce((sum, r) => sum + r.size, 0));
}
var categories = ["All files", "Orphaned", "Referenced", "Protected", "Uncertain", "Empty folders"];
function mediaType(row) {
  if (/\.pdf$/i.test(row.path)) return "PDF";
  if (/\.(mp3|m4a|ogg|wav|flac)$/i.test(row.path)) return "Audio";
  if (/\.(webm|mp4|mov|mkv|ogv|3gp)$/i.test(row.path)) return "Video";
  return "Images";
}
var AttachmentManagerModal = class extends import_obsidian9.Modal {
  constructor(host, dismissed, remoteSource, start) {
    super(host.app);
    this.host = host;
    this.dismissed = dismissed;
    this.remoteSource = remoteSource;
    this.start = start;
    this.selected = /* @__PURE__ */ new Set();
    this.rows = [];
    this.closed = false;
    this.running = false;
    this.states = /* @__PURE__ */ new Map();
    this.filters = /* @__PURE__ */ new Map();
    this.expanded = /* @__PURE__ */ new Map();
    this.type = "";
    this.scanRevision = -1;
    this.selectedOnly = false;
    this.trashView = 0;
    this.folderSelection = /* @__PURE__ */ new Set();
    this.category = "Orphaned";
    const saved = this.loadPreferences();
    this.preferences = {
      compact: saved?.compact === true,
      grouped: saved?.grouped === true,
      thumbnails: saved?.thumbnails !== false,
      section: saved?.section || "Local files",
      category: saved.category && categories.includes(saved.category) ? saved.category : "Orphaned",
      orders: { ...saved?.orders },
      pages: { ...saved?.pages }
    };
    this.scanner = new AttachmentScanner(host);
    this.brokenPanel = new BrokenLinks(host, this.scanner.history, () => this.close(), (entries) => this.confirmUndo(entries, () => this.broken()));
    this.trashPanel = new TrashPanel(
      this.scanner.history,
      (entries) => this.confirmUndo(entries),
      (items, records, label) => this.reviewPurge(items, records, label)
    );
  }
  state(name2) {
    if (!this.states.has(name2)) this.states.set(name2, { page: 0, query: "" });
    return this.states.get(name2);
  }
  get localState() {
    return this.state(this.category);
  }
  remember() {
    const { orders, pages, ...view } = this.preferences;
    void this.host.saveView({ ...view, orders: { ...orders }, pages: { ...pages } }).catch(() => new import_obsidian9.Notice("Cannot save attachment view preferences."));
  }
  loadPreferences() {
    const saved = this.host.readView?.();
    if (!isRecord(saved)) return {};
    const orders = {};
    const pages = {};
    for (const category of categories) {
      const order = isRecord(saved.orders) && saved.orders[category];
      const page = isRecord(saved.pages) && saved.pages[category];
      if (typeof order === "string") orders[category] = order;
      if (typeof page === "number" && Number.isSafeInteger(page) && page > 0) pages[category] = page;
    }
    const section = saved.section;
    return {
      compact: saved.compact === true,
      grouped: saved.grouped === true,
      thumbnails: saved.thumbnails !== false,
      section: section === "Remote attachments" || section === "Broken links" || section === "Trash" ? section : "Local files",
      category: categories.find((c) => c === saved.category),
      orders,
      pages
    };
  }
  invalidate() {
    this.scanRevision = -1;
    this.trashBytes = void 0;
    if (this.staleLabel) this.staleLabel.textContent = "Vault changed \xB7 Rescan for current results";
  }
  onOpen() {
    this.modalEl.classList.add("vvc-attachments", "vvc-attachment-manager");
    this.category = this.start === "Orphaned" ? "Orphaned" : this.preferences.category;
    const page = this.preferences.pages[this.category];
    if (!this.start && Number.isSafeInteger(page) && page > 0) this.localState.page = page;
    if (this.remoteSource !== void 0) return this.showRemote();
    switch (this.start || this.preferences.section) {
      case "Remote attachments":
        return this.showRemote();
      case "Trash":
        return this.history();
      case "Broken links":
        return this.broken();
      default:
        void this.scan();
    }
  }
  onClose() {
    this.closed = true;
    this.trashView++;
    this.remote?.dispose();
    if (this.running) this.host.batch.cancel();
    this.dismissed?.();
  }
  header(label, progress = false) {
    this.modalEl.classList.toggle("vvc-attachment-progress", progress);
    const root = this.contentEl;
    root.replaceChildren();
    el(root, "h2", "vvc-modal-title", label);
    return root;
  }
  section(current) {
    if (this.preferences.section !== current || this.preferences.category !== this.category) {
      this.preferences.section = current;
      this.preferences.category = this.category;
      this.remember();
    }
    this.trashView++;
    const root = this.header("Attachment Management");
    const nav = el(root, "nav", "vvc-attachment-nav");
    nav.setAttribute("aria-label", "Attachment sections");
    const sections = {
      "Local files": () => this.scanRevision === this.host.revision() ? this.preview() : void this.scan(),
      "Remote attachments": () => this.showRemote(),
      "Broken links": () => this.broken(),
      "Trash": () => this.history()
    };
    for (const [name2, go] of Object.entries(sections)) {
      const button = action(nav, name2, () => {
        if (this.closed || this.running || this.host.batch.active || current === name2) return;
        go();
      });
      if (name2 === current) button.setAttribute("aria-current", "page");
    }
    return root;
  }
  showRemote() {
    this.remote ?? (this.remote = new RemoteAttachmentPanel(this.host, this.remoteSource ?? null, () => this.close(), this.contentEl, (title2) => {
      const root = this.section("Remote attachments");
      if (title2 !== "Remote attachments") el(root, "h3", "", title2);
      return root;
    }));
    void this.remote.scan();
  }
  broken() {
    const root = this.section("Broken links");
    try {
      const links = this.scanner.brokenLinks();
      const bar = el(root, "div", "vvc-attachment-bar");
      el(bar, "span", "", quantity(links.length, "unresolved local link") + " \xB7 Entire vault");
      action(bar, "Rescan", () => this.broken());
      this.brokenPanel.render(root, links);
    } catch (e) {
      el(root, "p", "vvc-attachment-warning", problem(e));
    }
  }
  busy(title2) {
    this.running = true;
    const root = this.header(title2, true);
    const meter = el(root, "progress", "vvc-bulk-progress");
    meter.setAttribute("aria-label", title2);
    const update = taskProgress(root, this.host.batch);
    return (message) => {
      const counts = /(\d+) \/ (\d+)/.exec(message);
      if (counts) {
        meter.max = Number(counts[2]);
        meter.value = Number(counts[1]);
      }
      update(message);
    };
  }
  async scan(retry) {
    if (this.running || this.closed) return;
    const previous = new Map([...this.selected].map((row) => [row.path, row]));
    const oldFolders = new Map([...this.folderSelection].map((folder) => [folder.path, folder.identity]));
    try {
      this.scanRevision = -1;
      this.rows = await this.scanner.scan(this.busy("Scanning attachments"), void 0, true);
      this.scanRevision = this.host.revision();
      this.selected.clear();
      this.folderSelection.clear();
      if (!retry) {
        for (const row of this.rows) {
          const old = previous.get(row.path);
          if (old && row.category === "Orphaned" && old.file === row.file && old.stamp === row.stamp && old.git === row.git)
            this.selected.add(row);
        }
        for (const folder of this.scanner.emptyFolders())
          if (oldFolders.get(folder.path) === folder.identity) this.folderSelection.add(folder);
        if (previous.size > this.selected.size) new import_obsidian9.Notice("Changed or protected files were removed from the selection.");
      }
      if (!this.selected.size) this.selectedOnly = false;
      if (retry) {
        this.category = "Orphaned";
        this.filters.delete(this.category);
        this.states.delete(this.category);
        this.selectedOnly = false;
        for (const row of this.rows) if (retry.has(row.path) && row.category === "Orphaned") this.selected.add(row);
        new import_obsidian9.Notice(`${this.selected.size} of ${retry.size} remaining files still eligible. Review before moving.`);
      }
      if (!this.closed) this.preview();
    } catch (e) {
      if (this.closed) return;
      const root = this.section("Local files");
      el(root, "h3", "", "Scan incomplete");
      const message = problem(e);
      const hint = /ENOENT|index/i.test(message) ? "Wait for the vault index, then rescan." : /EACCES|EPERM/i.test(message) ? "Check file permissions, then rescan." : /changed/i.test(message) ? "Files changed during scanning. Retry when edits finish." : message;
      el(root, "p", "vvc-modal-copy", hint);
      if (hint !== message) {
        const details = el(root, "details");
        el(details, "summary", "", "Details");
        el(details, "small", "", message);
      }
      action(root, "Rescan", () => void this.scan());
    } finally {
      this.running = false;
    }
  }
  resetFilters() {
    this.filters.delete(this.category);
    this.states.delete(this.category);
    this.states.delete("selected");
    this.preview();
  }
  preview() {
    const root = this.section("Local files");
    const summary = el(root, "div", "vvc-attachment-bar");
    const orphans = this.rows.filter((r) => r.category === "Orphaned");
    const prefs = this.preferences;
    const stats = el(summary, "details", "vvc-stats");
    el(stats, "summary", "", quantity(this.rows.length, "attachment") + " \xB7 " + total(this.rows) + " \xB7 " + total(orphans) + " orphaned");
    const breakdown = el(stats, "div", "vvc-attachment-bar");
    for (const type of ["Images", "PDF", "Audio", "Video"]) {
      const items = this.rows.filter((row) => mediaType(row) === type);
      if (!items.length) continue;
      action(breakdown, type + " \xB7 " + items.length + " \xB7 " + total(items), () => {
        this.type = type;
        this.category = "All files";
        this.resetFilters();
      });
    }
    const trash = action(breakdown, "Trash \xB7 View", () => this.history());
    onAsync(stats, "toggle", async () => {
      if (!stats.open) return;
      if (this.trashBytes === void 0) {
        trash.textContent = "Trash \xB7 Checking\u2026";
        const view = this.trashView;
        try {
          const result = await this.scanner.history.inventory(() => view !== this.trashView || !stats.open);
          if (!result || view !== this.trashView) return;
          this.trashBytes = [...result.owned, ...result.other].reduce((sum, item) => sum + item.size, 0);
        } catch {
          trash.textContent = "Trash \xB7 View";
          return;
        }
      }
      trash.textContent = "Trash \xB7 " + size(this.trashBytes);
    });
    this.staleLabel = el(summary, "small", "vvc-scan-warning");
    if (this.scanRevision !== this.host.revision()) this.invalidate();
    const toggle = (key2, label) => {
      action(summary, label, () => {
        prefs[key2] = !prefs[key2];
        this.remember();
        this.preview();
      });
    };
    if (this.category !== "Empty folders") {
      toggle("grouped", prefs.grouped ? "List view" : "Group by folder");
      toggle("thumbnails", prefs.thumbnails ? "Hide thumbnails" : "Show thumbnails");
      toggle("compact", prefs.compact ? "Comfortable" : "Compact");
    }
    action(summary, "Rescan", () => void this.scan());
    const tabs = el(root, "div", "vvc-attachment-tabs");
    const folders = this.scanner.emptyFolders();
    for (const category of categories) {
      const count2 = category === "All files" ? this.rows.length : category === "Empty folders" ? folders.length : this.rows.filter((r) => r.category === category).length;
      const button = action(tabs, category + " \xB7 " + count2, () => {
        if (this.category === category) return;
        this.type = "";
        this.category = category;
        this.preview();
      });
      button.setAttribute("aria-pressed", String(category === this.category));
    }
    if (this.category === "Empty folders") {
      this.folderList(root, folders);
      return;
    }
    const selectable = this.category === "Orphaned";
    const only = selectable && this.selectedOnly;
    let rows = this.rows.filter((row) => this.category === "All files" || row.category === this.category);
    const controls = el(root, "div", "vvc-attachment-bar vvc-bulk-filters");
    if (this.type) {
      rows = rows.filter((row) => mediaType(row) === this.type);
      action(controls, this.type + " \xD7", () => {
        this.type = "";
        this.preview();
      });
    }
    const filters = this.filters.get(this.category) || { directory: "", extension: "", order: prefs.orders[this.category] || "", usage: "" };
    this.filters.set(this.category, filters);
    const state = only ? this.state("selected") : this.localState;
    const count = (row) => row.sources?.length || 0;
    if (only) {
      rows = [...this.selected];
      el(controls, "strong", "", "Selected attachments");
    } else {
      const filter = (label, key2, values) => {
        if (!values.includes(filters[key2])) filters[key2] = "";
        dropdown(controls, label, values, filters[key2], (value) => {
          filters[key2] = value;
          if (key2 === "order") {
            prefs.orders[this.category] = value;
            this.remember();
          }
          state.page = state.scroll = 0;
          this.preview();
        });
      };
      const directory = directoryOf;
      const extension = (row) => row.path.split(".").pop().toLowerCase();
      filter("All folders", "directory", [...new Set(rows.map(directory))].sort());
      filter("All types", "extension", [...new Set(rows.map(extension))].sort());
      const order = ["Smallest first", "Path A\u2013Z"];
      if (this.category === "Referenced") {
        order.push("Most references", "Fewest references");
        filter("All references", "usage", ["One note", "Shared"]);
        if (filters.usage) rows = rows.filter((row) => filters.usage === "Shared" ? count(row) > 1 : count(row) === 1);
      }
      filter("Largest first", "order", order);
      rows = rows.filter((row) => (!filters.directory || directory(row) === filters.directory) && (!filters.extension || extension(row) === filters.extension));
      if (filters.order === "Smallest first") rows.reverse();
      if (filters.order === "Path A\u2013Z") rows.sort((a, b) => a.path.localeCompare(b.path));
      if (filters.order === "Most references") rows.sort((a, b) => count(b) - count(a));
      if (filters.order === "Fewest references") rows.sort((a, b) => count(a) - count(b));
    }
    let page = [];
    let matches = /* @__PURE__ */ new Set();
    let status, warning, review, show;
    let hidden = [];
    const update = () => {
      if (!status) return;
      hidden = [...this.selected].filter((row) => !matches.has(row));
      const other = this.selected.size - hidden.length - page.filter((row) => this.selected.has(row)).length;
      status.textContent = this.selected.size + " selected \xB7 " + total([...this.selected]) + (other ? " \xB7 " + other + " on other pages" : "");
      warning.hidden = !hidden.length;
      warningText.textContent = hidden.length + " selected outside current filters";
      show.disabled = !only && !this.selected.size;
      review.disabled = !this.selected.size;
      review.textContent = this.selected.size ? "Review selection (" + this.selected.size + ")" : "Review selection";
    };
    const select = (items) => items.forEach((row) => this.selected.add(row));
    let anchor;
    const gallery = {
      rows: () => [...matches],
      selected: selectable ? this.selected : void 0,
      refresh: () => this.preview(),
      thumbnails: prefs.thumbnails
    };
    const render = (list, row) => {
      if (prefs.compact) list.classList.add("vvc-compact");
      this.row(list, row, selectable ? (shift) => {
        if (shift && anchor && matches.has(anchor)) {
          const ordered = [...matches];
          const i = ordered.indexOf(anchor), j = ordered.indexOf(row);
          const checked = this.selected.has(row);
          for (const item of ordered.slice(Math.min(i, j), Math.max(i, j) + 1)) {
            if (checked) this.selected.add(item);
            else this.selected.delete(item);
          }
        }
        anchor = row;
        if (only) this.preview();
        else if (shift || prefs.grouped) draw();
        else update();
      } : void 0, gallery);
    };
    const visible = (items, filtered) => {
      page = items;
      if (!only && !state.query && !filters.directory && !filters.extension && !filters.usage && !this.type && (prefs.pages[this.category] || 0) !== state.page) {
        prefs.pages[this.category] = state.page;
        this.remember();
      }
      matches = new Set(filtered);
      reset.hidden = !!matches.size || !state.query && !filters.directory && !filters.extension && !filters.usage;
      update();
    };
    const reset = action(controls, "Clear filters", () => {
      this.type = "";
      this.resetFilters();
    });
    const draw = prefs.grouped ? folderView(root, controls, rows, {
      state,
      render,
      visible,
      expanded: this.expanded,
      selected: gallery.selected,
      order: filters.order
    }) : pagedList(root, rows, {
      placeholder: "Filter by path",
      state,
      searchParent: controls,
      matches: matchAttachment,
      render,
      visible,
      select: selectable ? select : void 0,
      selectAll: selectable ? select : void 0,
      empty: !only && selectable && !orphans.length ? "No orphaned attachments found. All scanned files are referenced or protected." : "No matching attachments."
    });
    if (!selectable) return;
    warning = el(root, "div", "vvc-attachment-bar vvc-attachment-warning");
    const warningText = el(warning, "strong");
    action(warning, "Deselect hidden", () => {
      for (const row of hidden) this.selected.delete(row);
      this.preview();
    });
    const footer = el(root, "div", "vvc-attachment-bar");
    status = el(footer, "span");
    status.setAttribute("role", "status");
    if (!only) action(footer, "Invert matches", () => {
      for (const item of matches) {
        if (this.selected.has(item)) this.selected.delete(item);
        else this.selected.add(item);
      }
      draw();
    });
    show = action(footer, only ? "Back to results" : "View selected", () => {
      this.selectedOnly = !only;
      this.states.delete("selected");
      this.preview();
    });
    action(footer, "Clear selection", () => {
      this.selected.clear();
      this.selectedOnly = false;
      if (only) this.preview();
      else draw();
    });
    review = action(footer, "Review selection", () => void this.confirmSelection(hidden.length), "mod-cta");
    update();
  }
  folderList(root, folders) {
    const selected = this.folderSelection;
    const select = (items) => items.forEach((item) => selected.add(item));
    el(root, "p", "vvc-modal-copy", `Only empty folders under ${attachmentRoot(this.host)}/. Parents are removed only if all their contents are removed first.`);
    let status, review;
    let visible = [];
    let matches = /* @__PURE__ */ new Set();
    let outside = [];
    let clearHidden;
    const update = () => {
      if (!status) return;
      outside = [...selected].filter((item) => !matches.has(item));
      const other = selected.size - outside.length - visible.filter((item) => selected.has(item)).length;
      status.textContent = selected.size + " selected" + (other ? " \xB7 " + other + " on other pages" : "") + (outside.length ? " \xB7 " + outside.length + " outside current filters" : "");
      clearHidden.hidden = !outside.length;
      review.disabled = !selected.size;
    };
    const draw = pagedList(root, folders, {
      state: this.localState,
      placeholder: "Filter by folder path",
      matches: (item, q) => item.path.toLowerCase().includes(q),
      empty: "No empty attachment folders.",
      visible: (page, filtered) => {
        visible = page;
        matches = new Set(filtered);
        update();
      },
      select,
      selectAll: select,
      render: (list, item) => {
        const row = el(list, "label", "vvc-attachment-row");
        const box = el(row, "input");
        box.type = "checkbox";
        box.checked = selected.has(item);
        box.addEventListener("change", () => {
          if (box.checked) selected.add(item);
          else selected.delete(item);
          update();
        });
        el(row, "span", "vvc-attachment-path", item.path + "/");
        if (item.children.length) el(row, "small", "vvc-attachment-state", "Empty subfolders");
      }
    });
    const footer = el(root, "div", "vvc-attachment-bar");
    status = el(footer, "span");
    status.setAttribute("role", "status");
    clearHidden = action(footer, "Deselect hidden", () => {
      for (const item of outside) selected.delete(item);
      draw();
    });
    action(footer, "Clear selection", () => {
      selected.clear();
      draw();
    });
    review = action(footer, "Review folders", () => this.reviewFolders([...selected]), "mod-cta");
    update();
  }
  reviewFolders(items) {
    if (!items.length) return;
    const root = this.header("Remove " + quantity(items.length, "empty folder") + "?");
    el(root, "p", "vvc-modal-copy", "Only selected folders that are still empty will be removed. No files will be deleted. Empty folders are not saved in Trash.");
    pagedList(root, items, { empty: "", render: (list, item) => {
      el(list, "div", "vvc-attachment-row", item.path + "/");
    } });
    const footer = el(root, "div", "vvc-modal-actions");
    action(footer, "Back", () => this.preview());
    action(footer, "Remove empty folders", () => void this.removeEmpty(items), "mod-warning");
  }
  async removeEmpty(items) {
    if (this.closed || this.running) return;
    try {
      const { removed, skipped } = await this.scanner.cleanFolders(items, this.busy("Checking empty folders"));
      const title2 = `Removed ${removed.length} of ${quantity(items.length, "empty folder")}`;
      if (this.closed) {
        new import_obsidian9.Notice(title2);
        return;
      }
      const root = this.header(title2);
      pagedList(root, [...skipped, ...removed], { empty: "No folders removed.", render: (list, item, i) => {
        el(list, "div", i < skipped.length ? "vvc-attachment-warning" : "vvc-attachment-row", item);
      } });
      const footer = el(root, "div", "vvc-modal-actions");
      action(footer, "Rescan", () => void this.scan());
      action(footer, "Done", () => this.close(), "mod-cta");
    } catch (e) {
      if (!this.closed) {
        new import_obsidian9.Notice(problem(e));
        this.preview();
      }
    } finally {
      this.running = false;
    }
  }
  row(list, row, update, gallery) {
    const selectable = update && row.category === "Orphaned";
    const line = el(list, "div", "vvc-attachment-row vvc-media-row");
    if (selectable) {
      line.classList.add("vvc-selectable");
      const box = el(line, "input");
      box.type = "checkbox";
      box.setAttribute("aria-label", row.path);
      box.checked = this.selected.has(row);
      let shift = false;
      box.addEventListener("click", (event) => {
        shift = shift || event.shiftKey;
      });
      box.addEventListener("change", () => {
        if (box.checked) this.selected.add(row);
        else this.selected.delete(row);
        update(shift);
        shift = false;
      });
      line.addEventListener("click", (event) => {
        if (!event.target.closest("button,input,details")) {
          shift = event.shiftKey;
          box.click();
        }
      });
    }
    renderAttachment(line, row, this.host, () => this.close(), gallery);
  }
  async confirmSelection(hidden = 0) {
    const selection = [...this.selected];
    if (!selection.length || this.running || this.closed) return;
    try {
      const { ready, skipped, duplicates, folders } = await this.scanner.review(selection, this.busy("Checking selection"));
      if (this.closed) return;
      const root = this.header("Move selected attachments to trash?");
      el(root, "p", "vvc-modal-copy", `${quantity(selection.length, "file")} \xB7 ${ready.length} ready (${total(ready)}) \xB7 ${skipped.length} skipped`);
      if (hidden) el(root, "p", "vvc-attachment-warning", hidden + " selected outside the filters are included in this review.");
      el(root, "p", "vvc-modal-copy", "References will be checked again. Paths are preserved in a separate batch in .trash. Restore from Trash. Moving files does not free disk space.");
      el(root, "p", "vvc-modal-copy", `Newly empty attachment folders are removed automatically (estimated: ${folders.length}). Restoring files recreates missing subfolders.`);
      if (duplicates.size) el(root, "p", "vvc-modal-copy", `${duplicates.size} name collisions \xB7 Existing trash copies will be kept.`);
      const untracked = ready.filter((r) => r.git !== "Tracked").length;
      if (untracked) el(root, "p", "vvc-attachment-warning", `Git may have no copy of ${quantity(untracked, "file")}. Check dynamic references and keep a backup.`);
      pagedList(root, [...skipped, ...ready], {
        empty: "No eligible attachments.",
        render: (list, item) => {
          if (typeof item === "string") el(list, "div", "vvc-attachment-warning", item);
          else this.row(list, item);
        }
      });
      const footer = el(root, "div", "vvc-modal-actions");
      action(footer, "Back", () => this.preview());
      action(footer, "Move to trash (" + ready.length + ")", () => void this.move(ready), "mod-warning").disabled = !ready.length;
    } catch (e) {
      if (!this.closed) {
        new import_obsidian9.Notice(problem(e));
        this.preview();
      }
    } finally {
      this.running = false;
    }
  }
  async storage(bar, view, loaded) {
    try {
      await new Promise((resolve2) => window.setTimeout(resolve2, 0));
      if (this.trashView !== view) return;
      const data = await this.scanner.history.inventory(() => this.trashView !== view);
      if (!data || this.trashView !== view) return;
      const { owned, other, restored, skipped, unreadable } = data;
      bar.replaceChildren();
      this.trashBytes = [...owned, ...other].reduce((sum, item) => sum + item.size, 0);
      loaded([...owned.map((item) => item.record), ...restored]);
      el(bar, "strong", "", "Verified trash files \xB7 " + total([...owned, ...other]));
      const group = (label, items, records, button) => {
        const line = el(bar, "div", "vvc-attachment-bar");
        el(line, "span", "", `${label} \xB7 ${quantity(items.length, "file")} \xB7 ${total(items)}`);
        action(line, button, () => this.reviewPurge(items, records, label)).disabled = !items.length && !records.length;
      };
      group("Plugin trash" + (restored.some((r) => r.notesOnly && r.state === "moved") ? " \xB7 " + quantity(restored.filter((r) => r.notesOnly && r.state === "moved").length, "reference edit") : ""), owned, restored, "Empty plugin trash\u2026");
      const cleared = restored.filter((record) => record.state === "restored");
      if (cleared.length) action(bar, "Clear restored records\u2026", () => this.reviewPurge([], cleared, "Restored records"));
      if (!unreadable) group("Other trash attachments", other, [], "Review other files\u2026");
      else el(bar, "p", "vvc-attachment-warning", "Other trash unavailable while cleanup records are unreadable.");
      if (skipped) el(bar, "p", "vvc-attachment-warning", skipped + " unverified or missing copies excluded.");
    } catch (e) {
      if (view === this.trashView) bar.textContent = problem(e);
    }
  }
  reviewPurge(items, restored, scope) {
    this.trashView++;
    const root = this.header(scope);
    el(root, "p", "vvc-attachment-warning", items.length ? `Permanently delete ${quantity(items.length, "file")} (${total(items)})? This cannot be undone.` : "Permanently clear recovery records? This cannot be undone.");
    const notes = items.filter((item) => item.record?.noteBatch && /\.(md|markdown)$/i.test(item.record.path));
    if (items.length) el(
      root,
      "p",
      "vvc-attachment-warning",
      quantity(notes.length, "Markdown note") + " \xB7 " + quantity(items.length - notes.length, "attachment") + " \xB7 Estimated space freed: " + total(items)
    );
    if (restored.length) {
      const undoable = restored.filter((r) => r.notesOnly && r.state === "moved").length;
      el(root, "p", "vvc-modal-copy", `Clear ${quantity(restored.length, "record")} without files. Restored files will be kept.`);
      if (undoable) el(root, "p", "vvc-attachment-warning", `${undoable} image reference edits will no longer be restorable.`);
    }
    if (items.some((item) => !item.record)) el(root, "p", "vvc-modal-copy", "These files have no plugin recovery record. Other plugin batches and notes are excluded.");
    else if (items.length) el(root, "p", "vvc-modal-copy", "Only verified copies and their recovery records will be removed.");
    if (!items.length) pagedList(root, restored, {
      empty: "No records.",
      render: (list, record) => {
        el(list, "div", "vvc-attachment-row", record.path);
      }
    });
    else pagedList(root, items, {
      empty: "No remaining attachments.",
      render: (list, item) => {
        const row = el(list, "div", "vvc-attachment-row");
        el(row, "div", "vvc-attachment-path", item.record?.path || item.path);
        el(row, "span", "vvc-attachment-size", size(item.size));
      }
    });
    const footer = el(root, "div", "vvc-modal-actions");
    action(footer, "Cancel", () => this.history());
    action(footer, items.length ? "Permanently delete" : "Clear records", () => void this.purge(items, restored), "mod-warning");
  }
  async purge(items, restored) {
    if (this.running || this.closed) return;
    try {
      const result = await this.scanner.history.purge(items, restored, this.busy("Verifying trash"));
      const message = !items.length ? quantity(result.cleared, "record") + " cleared" : `Deleted ${result.removed} of ${items.length} files \xB7 ${size(result.bytes)} \xB7 ${result.cleared} records cleared`;
      if (this.closed) {
        new import_obsidian9.Notice(message);
        return;
      }
      const root = this.header(message);
      if (result.errors.length) pagedList(root, result.errors, {
        empty: "",
        render: (list, error) => {
          el(list, "div", "vvc-attachment-warning", error);
        }
      });
      action(root, "Back to Trash", () => this.history());
    } catch (e) {
      if (!this.closed) {
        new import_obsidian9.Notice(problem(e));
        this.history();
      }
    } finally {
      this.running = false;
    }
  }
  history() {
    const root = this.section("Trash");
    try {
      const storage = el(root, "div", "vvc-trash-storage", "Checking trash usage\u2026");
      const loaded = this.trashPanel.render(root);
      void this.storage(storage, this.trashView, loaded);
    } catch (e) {
      el(root, "p", "vvc-attachment-warning", problem(e));
    }
  }
  confirmUndo(entries, back = () => this.history()) {
    this.trashView++;
    const root = this.header("Restore " + quantity(entries.length, "item") + " from vault trash?");
    el(root, "p", "vvc-modal-copy", entries[0]?.noteBatch ? "Restore notes and attachments together. An occupied path blocks the entire batch." : "Restore to the original paths. Conflicts and changed trash copies will be skipped. The Git index is left unchanged.");
    if (entries.some((e) => e.patches)) el(root, "p", "vvc-modal-copy", "Original image references will be restored together. Later note edits block restoration.");
    pagedList(root, entries, {
      empty: "No files to restore.",
      render: (list, entry) => {
        el(list, "div", "vvc-attachment-row", entry.notesOnly ? "Image reference \xB7 " + entry.path : entry.path);
      }
    });
    const footer = el(root, "div", "vvc-modal-actions");
    action(footer, "Back", back);
    action(footer, "Restore to original paths", () => void this.undo(entries), "mod-cta");
  }
  async undo(entries) {
    if (this.running || this.closed) return;
    try {
      const { restored, errors } = await this.scanner.history.undo(entries, this.busy("Checking trash copies"));
      const message = `Restored ${restored.length} of ${entries.length}`;
      if (this.closed) {
        new import_obsidian9.Notice(message, 1e4);
        return;
      }
      const root = this.header(message);
      pagedList(root, [...errors, ...restored], { empty: "No files restored.", render: (list, name2, i) => {
        el(list, "div", i < errors.length ? "vvc-attachment-warning" : "vvc-attachment-row", name2);
      } });
      const footer = el(root, "div", "vvc-modal-actions");
      action(footer, "Trash", () => this.history());
      action(footer, "Rescan", () => void this.scan());
    } catch (e) {
      new import_obsidian9.Notice(problem(e));
      if (!this.closed) this.history();
    } finally {
      this.running = false;
    }
  }
  async move(selection) {
    if (this.running || this.closed) return;
    const progress = this.busy("Rechecking attachments");
    try {
      const result = await this.scanner.clean(selection, progress);
      const summary = `Moved ${result.moved.length} of ${selection.length} to .trash \xB7 ${result.issues.length} skipped \xB7 ${result.folders.length} empty folders removed \xB7 ${result.folderIssues.length} folders skipped. ${result.error}`;
      const moved = new Set(result.moved);
      if (moved.size) {
        for (const row of this.selected) if (moved.has(row.path)) this.selected.delete(row);
        this.invalidate();
        const view = this.trashView;
        cleanupNotice(this.host, result.batchId, "Moved " + quantity(result.moved.length, "attachment") + " to trash.", () => {
          if (!this.closed && view === this.trashView) void this.scan();
        });
      }
      if (this.closed) {
        if (!result.moved.length || result.error) new import_obsidian9.Notice(summary, 1e4);
        return;
      }
      const root = this.header(result.error ? "Cleanup stopped" : "Cleanup complete");
      el(root, "p", "vvc-modal-copy", summary);
      const remaining = new Set(selection.filter((r) => !moved.has(r.path)).map((r) => r.path));
      const warnings = [...result.issues, ...result.folderIssues];
      pagedList(root, [...warnings, ...result.moved, ...result.folders.map((dir) => dir + "/")], {
        empty: "No attachments moved.",
        render: (list, name2, i) => {
          el(list, "div", i < warnings.length ? "vvc-attachment-warning" : "vvc-attachment-row", name2);
        }
      });
      const footer = el(root, "div", "vvc-modal-actions");
      if (remaining.size) action(footer, "Retry remaining (" + remaining.size + ")", () => void this.scan(remaining));
      action(footer, "Trash", () => this.history());
      action(footer, "Rescan", () => void this.scan());
      action(footer, "Done", () => this.close(), "mod-cta");
    } catch (e) {
      new import_obsidian9.Notice(problem(e));
      if (!this.closed) this.preview();
    } finally {
      this.running = false;
    }
  }
};

// src/attachments/AttachmentBatch.ts
var AttachmentBatch = class {
  constructor(refresh) {
    this.refresh = refresh;
    this.controller = null;
  }
  get active() {
    return this.controller !== null;
  }
  cancel() {
    this.controller?.abort();
  }
  async run(items, processItem, progress = () => {
  }, concurrency = 1) {
    if (this.active) throw new Error("An attachment task is already running.");
    if (!Number.isInteger(concurrency) || concurrency < 1 || concurrency > 3) {
      throw new Error("Choose between one and three workers.");
    }
    const controller = this.controller = new AbortController();
    let next = 0, completed = 0;
    let failure;
    const worker = async () => {
      try {
        while (!controller.signal.aborted && next < items.length) {
          await processItem(items[next++], controller.signal);
          progress(++completed, items.length);
        }
      } catch (reason) {
        if (!controller.signal.aborted) {
          failure = { reason };
          controller.abort();
        } else if (reason?.name !== "AbortError") {
          failure ?? (failure = { reason });
        }
      }
    };
    try {
      await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, worker));
      if (failure) throw failure.reason;
      return { completed, cancelled: controller.signal.aborted };
    } finally {
      this.controller = null;
      this.refresh();
    }
  }
};

// main.ts
var import_obsidian13 = require("obsidian");

// src/attachments/ImageMenu.ts
var import_obsidian11 = require("obsidian");

// src/attachments/ImageCleanup.ts
var import_obsidian10 = require("obsidian");
function localImage(host, file, target) {
  if (/^https?:\/\//i.test(target)) return null;
  let name2 = target.split(/[?#]/)[0];
  try {
    name2 = decodeURIComponent(name2);
  } catch {
    return null;
  }
  const dest = host.app.metadataCache.getFirstLinkpathDest(name2, file.path);
  return dest && imagePattern.test(dest.path) ? dest : null;
}
var ImageCleanup = class {
  constructor(host) {
    this.host = host;
    this.scanner = new AttachmentScanner(host);
  }
  async review(hit, progress) {
    const { file, text, span } = hit;
    this.host.checkReady();
    safeNote(this.host, file.path);
    if (isDrawing(file.path, text) || text !== await this.host.app.vault.read(file) || !imageSpans(text).some((s) => s.from === span.from && s.to === span.to && s.target === span.target))
      throw new Error("The note changed. Right-click the image again.");
    const remote = /^https?:\/\//i.test(span.target);
    const target = localImage(this.host, file, span.target);
    const only = { name: file.path, text, spans: [span] };
    const fallback = (reason2) => ({ hit, remote, sources: [only], reason: reason2, count: 1, path: target?.path });
    if (!target) return fallback(remote ? "Remote image. The server file will not be changed." : "Unresolved image. Only the reference can be removed.");
    const sources = [];
    let row;
    let blocked = false;
    try {
      const rows = await this.scanner.scan(progress, (note, content2) => {
        if (!/\.(md|markdown)$/i.test(note.path) || isDrawing(note.path, content2) || !editablePath(this.host, note.path) || !content2.includes("![") && !/<img\b/i.test(content2)) return content2;
        const spans = imageSpans(content2).filter((s) => localImage(this.host, note, s.target)?.path === target.path);
        if (!spans.length) return content2;
        try {
          safeNote(this.host, note.path);
        } catch {
          blocked = true;
          return content2;
        }
        sources.push({ name: note.path, text: content2, spans });
        return patchFor(note.path, content2, spans).after;
      });
      row = rows.find((r) => r.path === target.path);
    } catch (e) {
      if (/cancelled/i.test(failureMessage(e))) throw e;
      return fallback("Full reference check unavailable. " + failureMessage(e));
    }
    const current = sources.find((s) => s.name === file.path);
    if (!current || current.text !== text || !current.spans.some((s) => s.from === span.from && s.to === span.to))
      throw new Error("Cannot verify this reference. Reopen the note.");
    const reason = blocked || !row ? "Some references cannot be safely changed." : row.category === "Orphaned" ? "" : row.category === "Protected" ? row.reason : "Additional references may remain. Only the clicked reference can be removed.";
    return { hit, sources, remote, path: target.path, reason, row, count: sources.reduce((n, s) => n + s.spans.length, 0) };
  }
  async run(plan, action2) {
    const { hit, sources, reason, row } = plan;
    if (action2 !== "one" && reason) throw new Error("Only the clicked reference may be removed.");
    const move = action2 === "all";
    if (move && row?.category !== "Orphaned") throw new Error("Image is protected.");
    const source2 = sources.find((s) => s.name === hit.file.path);
    if (!source2 || this.host.app.vault.getAbstractFileByPath(source2.name) !== hit.file)
      throw new Error("The note moved. Review again.");
    const changes = move ? sources : [source2];
    const patches = changes.map((s) => patchFor(s.name, s.text, action2 === "one" ? [hit.span] : s.spans).patch);
    const history = this.scanner.history;
    let batch = "";
    await this.host.batch.run([0], async (_, signal) => {
      this.host.checkReady();
      if (move && changes.some((s) => {
        const note = this.host.app.vault.getAbstractFileByPath(s.name);
        return !(note instanceof import_obsidian10.TFile) || s.spans.some((span) => localImage(this.host, note, span.target) !== row.file);
      })) throw new Error("Image target changed. Review again.");
      const record = move ? await history.prepare(history.start(), row) : await history.beginNotes(patches);
      batch = record.batch;
      if (move) {
        record.patches = patches;
        await history.begin(record);
      }
      try {
        await editNotes(this.host, patches, false, signal, async () => {
          if (!move) return history.finishNotes(record);
          await this.scanner.moveImage(row, record, signal);
          try {
            await history.finish(record);
          } catch (error) {
            await history.reverseTransfer(record);
            throw error;
          }
        });
      } catch (e) {
        if (!/Rollback incomplete/.test(failureMessage(e)) && (!move || this.host.app.vault.getAbstractFileByPath(record.path) === row?.file))
          await history.discardPending(record);
        throw e;
      }
      if (move) {
        await this.scanner.pruneImageFolders(record.path, signal);
      }
    });
    return batch;
  }
};

// src/attachments/ImageMenu.ts
function sourceLine(hit) {
  return "Line " + hit.text.slice(0, hit.span.from).split("\n").length;
}
function imageContext(host, event) {
  const target = event.target;
  if (!target?.closest || target.closest(".markdown-embed,.metadata-container,.popover,.modal")) return [];
  const rendered = target.closest("img,.image-embed,.internal-embed.is-unresolved");
  const editor = target.closest(".cm-content");
  if (!rendered && !editor) return [];
  const view = host.app.workspace.getLeavesOfType("markdown").find((l) => l.view.containerEl.contains(target))?.view;
  const file = view?.file;
  if (!(file instanceof import_obsidian11.TFile) || !editablePath(host, file.path)) return [];
  const text = view.getViewData();
  if (typeof text !== "string") return [];
  const cm = view.editor?.cm;
  const image = rendered?.closest("img") ?? rendered?.querySelector("img");
  const src = rendered?.closest(".internal-embed")?.getAttribute("src") || image?.getAttribute("src") || (rendered?.matches(".is-unresolved") ? rendered.textContent?.trim() : null);
  const preview = image?.getAttribute("src") || void 0;
  const spans = imageSpans(text);
  let offset = null;
  if (cm?.dom?.contains(target)) {
    try {
      offset = rendered ? cm.posAtDOM(rendered) : cm.posAtCoords({ x: event.clientX, y: event.clientY });
    } catch {
    }
  }
  const hits = spans.map((span) => ({ file, text, span, image }));
  const exact = hits.filter((h) => offset != null && h.span.from <= offset && offset < h.span.to);
  if (!rendered) return exact;
  const matches = hits.filter(({ span }) => {
    if (!src) return false;
    if (span.target === src) return true;
    const dest = localImage(host, file, span.target);
    if (!dest) return false;
    return dest.path === src || dest.path === localImage(host, file, src)?.path || host.app.vault.getResourcePath(dest).split("?")[0] === src.split("?")[0];
  });
  if (exact.length === 1 && matches.includes(exact[0])) return exact;
  if (matches.length > 1 && view.getMode() === "preview") {
    const visible = Array.from(view.containerEl.querySelectorAll(".markdown-preview-view img")).filter((img) => !img.closest(".markdown-embed") && img.getAttribute("src") === preview);
    const index = visible.indexOf(image);
    if (index >= 0 && visible.length === matches.length) return [matches[index]];
  }
  return matches;
}
var ImageCleanupModal = class extends import_obsidian11.Modal {
  constructor(host, hits) {
    super(host.app);
    this.host = host;
    this.hits = hits;
    this.closed = false;
    this.working = false;
    this.service = new ImageCleanup(host);
  }
  onOpen() {
    this.modalEl.classList.add("vvc-image-cleanup");
    if (this.hits.length === 1) void this.review(this.hits[0]);
    else {
      this.setTitle("Choose the image occurrence");
      el(this.contentEl, "p", "vvc-modal-copy", "This image appears more than once. Verify the position before cleaning up.");
      const list = el(this.contentEl, "div", "vvc-attachment-list");
      for (const hit of this.hits) {
        const column = hit.span.from - hit.text.lastIndexOf("\n", hit.span.from - 1);
        action(list, sourceLine(hit) + " \xB7 Column " + column, () => void this.review(hit));
      }
    }
  }
  onClose() {
    this.closed = true;
    if (this.working) this.host.batch.cancel();
  }
  async review(hit) {
    if (this.working || this.closed || this.host.batch.active) return;
    this.working = true;
    this.setTitle("Checking image references");
    this.contentEl.replaceChildren();
    try {
      const plan = await this.service.review(hit, taskProgress(this.contentEl, this.host.batch));
      if (!this.closed) this.showPlan(plan);
    } catch (e) {
      new import_obsidian11.Notice(problem(e), 9e3);
      this.close();
    } finally {
      this.working = false;
    }
  }
  showPlan(plan) {
    const { hit, reason, remote, path: path7, row, sources, count } = plan;
    const root = this.contentEl;
    root.replaceChildren();
    this.setTitle("Clean up image");
    const dest = localImage(this.host, hit.file, hit.span.target);
    if (dest) {
      const img = el(root, "img", "vvc-clean-image-preview");
      img.alt = "Image preview";
      img.referrerPolicy = "no-referrer";
      img.src = this.host.app.vault.getResourcePath(dest);
    } else if (remote && hit.image?.naturalWidth) {
      const canvas = el(root, "canvas", "vvc-clean-image-preview");
      const ratio = Math.min(1, 800 / hit.image.naturalWidth, 500 / hit.image.naturalHeight);
      canvas.width = Math.max(1, Math.round(hit.image.naturalWidth * ratio));
      canvas.height = Math.max(1, Math.round(hit.image.naturalHeight * ratio));
      canvas.getContext("2d")?.drawImage(hit.image, 0, 0, canvas.width, canvas.height);
    }
    const name2 = remote ? hit.span.target.split(/[?#]/)[0].replace(/\/\/[^/]*@/, "//") : path7 || hit.span.target;
    el(root, "div", "vvc-attachment-path", name2);
    el(root, "p", "vvc-modal-copy", (row ? size(row.size) + " \xB7 " : "") + sourceLine(hit) + " \xB7 " + quantity(count, "image reference") + " in " + quantity(sources.length, "note"));
    if (sources.length > 1) {
      const list = el(root, "div", "vvc-attachment-list");
      for (const source2 of sources) el(list, "div", "vvc-attachment-row", source2.name + " \xB7 " + source2.spans.length);
    }
    if (reason) el(root, "p", "vvc-attachment-warning", reason);
    if (row && !reason && (row.git === "Ignored" || row.git === "Untracked"))
      el(root, "p", "vvc-attachment-warning", "Git may have no copy of this image.");
    const here = sources.find((s) => s.name === hit.file.path);
    let selected = !reason && count === 1 ? "all" : "one";
    const buttonText = () => selected === "all" ? count > 1 ? "Review all\u2026" : "Move to trash" : selected === "note" ? "Remove references" : "Remove reference";
    const choice = (value, label) => {
      const line = el(root, "label", "vvc-attachment-row");
      const input = el(line, "input");
      input.type = "radio";
      input.name = "vvc-image-action";
      input.checked = selected === value;
      input.addEventListener("change", () => {
        if (input.checked) {
          selected = value;
          submit.textContent = buttonText();
        }
      });
      el(line, "span", "", label);
    };
    choice("one", "Remove only this reference");
    if (!reason && here.spans.length > 1) choice("note", "Remove all references in this note and keep the image");
    if (!reason) choice("all", count === 1 ? "Remove reference and move image to trash" : "Remove all image references and move image to trash");
    el(root, "p", "vvc-modal-copy", "Restore from Attachment Management \u2192 Trash before making further edits to the affected notes.");
    const bar = el(root, "div", "vvc-modal-actions");
    action(bar, "Cancel", () => this.close());
    const submit = action(bar, buttonText(), () => {
      if (selected === "all" && count > 1) {
        root.replaceChildren();
        this.setTitle("Remove all image references?");
        el(root, "p", "vvc-attachment-warning", `Remove ${count} references across ${quantity(sources.length, "note")} and move ${name2} to trash?`);
        const list = el(root, "div", "vvc-attachment-list");
        for (const source2 of sources) el(list, "div", "vvc-attachment-row", source2.name + " \xB7 " + source2.spans.length);
        const footer = el(root, "div", "vvc-modal-actions");
        action(footer, "Back", () => this.showPlan(plan));
        action(footer, "Remove all and move to trash", () => void this.run(plan, "all"), "mod-warning");
      } else void this.run(plan, selected);
    }, "mod-cta");
  }
  async run(plan, choice) {
    if (this.closed || this.working || this.host.batch.active) return;
    this.working = true;
    this.setTitle("Updating image references");
    this.contentEl.replaceChildren();
    try {
      const batch = await this.service.run(plan, choice);
      cleanupNotice(this.host, batch, choice === "all" ? "Image moved to trash." : "Image reference removed.");
    } catch (e) {
      new import_obsidian11.Notice(problem(e), 1e4);
    } finally {
      this.working = false;
      this.close();
    }
  }
};
function registerImageMenu(plugin, getHost) {
  let pending = [];
  const add = (menu) => {
    if (!pending.length) return;
    const hits = pending;
    pending = [];
    menu.addItem((item) => item.setTitle("Clean up image\u2026").setIcon("image-minus").onClick(() => {
      const host = getHost();
      if (host.batch.active) {
        new import_obsidian11.Notice("An attachment task is already running.");
        return;
      }
      new ImageCleanupModal(host, hits).open();
    }));
  };
  const workspace = plugin.app.workspace;
  plugin.registerEvent(workspace.on("editor-menu", add));
  plugin.registerEvent(workspace.on("file-menu", add));
  plugin.registerEvent(workspace.on("url-menu", add));
  plugin.registerDomEvent(window, "contextmenu", (event) => {
    pending = [];
    if (event.shiftKey) return;
    const host = getHost();
    let hits;
    try {
      hits = imageContext(host, event);
    } catch {
      return;
    }
    if (!hits.length) return;
    pending = hits;
    if (event.target.closest("img,.image-embed,.internal-embed.is-unresolved")) {
      event.preventDefault();
      event.stopPropagation();
      const menu = new import_obsidian11.Menu();
      add(menu);
      const { file, span } = hits[0];
      const dest = localImage(host, file, span.target);
      if (dest) {
        menu.addSeparator();
        workspace.handleLinkContextMenu(menu, dest.path, file.path);
      } else if (/^https?:\/\//i.test(span.target)) {
        menu.addSeparator();
        workspace.trigger("url-menu", menu, span.target);
      }
      menu.showAtMouseEvent(event);
      return;
    }
    window.setTimeout(() => {
      if (pending !== hits) return;
      const menu = new import_obsidian11.Menu();
      add(menu);
      menu.showAtMouseEvent(event);
    }, 0);
  }, true);
}

// src/attachments/NoteMenu.ts
var import_obsidian12 = require("obsidian");
var title = "Delete notes and exclusive attachments";
var DeleteNotesModal = class extends import_obsidian12.Modal {
  constructor(host, files) {
    super(host.app);
    this.host = host;
    this.files = files;
    this.closed = false;
    this.running = false;
    this.scanner = new AttachmentScanner(host);
  }
  onOpen() {
    this.modalEl.classList.add("vvc-attachments", "vvc-note-delete");
    this.titleEl.textContent = title;
    void this.run();
  }
  onClose() {
    this.closed = true;
    if (this.running) this.host.batch.cancel();
  }
  async run(plan) {
    if (this.closed || this.running) return;
    if (this.host.batch.active) {
      new import_obsidian12.Notice("An attachment task is already running.");
      this.close();
      return;
    }
    this.running = true;
    this.contentEl.replaceChildren();
    const progress = taskProgress(this.contentEl, this.host.batch);
    try {
      if (plan) {
        const folders = await this.scanner.deleteNotes(plan, progress);
        cleanupNotice(this.host, folders.batch, `Moved ${quantity(plan.notes.length, "note")} and ${quantity(plan.exclusive.length, "attachment")} to Trash. ${folders.removed.length} empty folders removed, ${folders.skipped.length} skipped.`);
        this.close();
      } else {
        const review = await this.scanner.reviewNotes(this.files, progress);
        if (!this.closed) this.confirm(review);
      }
    } catch (error) {
      if (!this.closed || !/cancelled/i.test(problem(error))) new import_obsidian12.Notice(problem(error), 1e4);
      this.close();
    } finally {
      this.running = false;
    }
  }
  confirm(plan) {
    const root = this.contentEl;
    root.replaceChildren();
    const group = (label, rows) => {
      if (!rows.length) return;
      const details = el(root, "details");
      el(details, "summary", "", label + " \xB7 " + size(rows.reduce((sum, r) => sum + r.size, 0)));
      pagedList(details, rows, { empty: "", render: (list, row) => {
        const line = el(list, "div", "vvc-attachment-row");
        const name2 = el(line, "div", "vvc-attachment-path", row.path);
        if (row.sources) el(name2, "div", "vvc-modal-copy", row.sources.length ? "Referenced or mentioned in " + row.sources.join(", ") : row.reason);
        el(line, "span", "vvc-attachment-size", size(row.size));
      } });
    };
    el(root, "h3", "", "Move to vault trash");
    if (plan.notes.length === 1) el(root, "p", "", plan.notes[0].path + " \xB7 " + size(plan.notes[0].size));
    else group(quantity(plan.notes.length, "note"), plan.notes);
    group(quantity(plan.exclusive.length, "exclusive attachment"), plan.exclusive);
    if (plan.kept.length) {
      el(root, "h3", "", "Keep in vault");
      group(quantity(plan.kept.length, "shared or protected attachment"), plan.kept);
    }
    if (plan.exclusive.length) el(root, "p", "vvc-modal-copy", "Newly empty attachment folders are removed automatically. Check for dynamic links before deleting.");
    el(root, "p", "vvc-modal-copy", "Restore together from Attachment Management \u2192 Trash. Links in other notes will stay unchanged.");
    const footer = el(root, "div", "vvc-modal-actions");
    action(footer, "Cancel", () => this.close()).focus();
    action(footer, plan.exclusive.length ? "Delete notes and attachments" : plan.notes.length === 1 ? "Delete note" : "Delete notes", () => void this.run(plan), "mod-warning");
  }
};
function registerNoteMenu(plugin, getHost) {
  const eligible = (file) => file instanceof import_obsidian12.TFile && deletableNote(getHost(), file.path);
  const open = (files) => new DeleteNotesModal(getHost(), files).open();
  const add = (menu, files) => {
    if (files.length && files.every(eligible)) menu.addItem((item) => item.setTitle(title + "\u2026").setIcon("trash-2").onClick(() => open(files)));
  };
  plugin.registerEvent(plugin.app.workspace.on("file-menu", (menu, file) => add(menu, [file])));
  plugin.registerEvent(plugin.app.workspace.on("files-menu", add));
  plugin.addCommand({ id: "delete-notes-and-attachments", name: title, checkCallback: (checking) => {
    const file = plugin.app.workspace.getActiveFile();
    if (!file || !eligible(file)) return false;
    if (!checking) open([file]);
    return true;
  } });
}

// main.ts
var import_state = require("@codemirror/state");
var import_view = require("@codemirror/view");
var fs9 = __toESM(require("fs"));
var path6 = __toESM(require("path"));
function refreshLeafHeader(leaf) {
  const header = leaf;
  if (typeof header.updateHeader === "function") header.updateHeader();
}
var VIEW_TYPE = "vault-version-control-view";
var DIFF_VIEW_TYPE = "vault-version-control-diff-view";
var DIFF_PAGE_ROWS = 3e3;
var DIFF_RENDER_BATCH_ROWS = 150;
var DIFF_JUMP_ROWS = 360;
var DIFF_FRAME_BUDGET_MS = 7;
var DIFF_AUTO_RESTORE_MAX_BYTES = 1024 * 1024;
var DIFF_AUTO_RESTORE_MAX_LINE_BYTES = 16 * 1024;
var HISTORY_LIMIT = 60;
var STATUS_DEBOUNCE_MS = 350;
var EDITOR_STATUS_DEBOUNCE_MS = 700;
var HOVER_OPEN_MS = 220;
var HOVER_CLOSE_MS = 240;
var historyPreviewReadOnlyCompartment = new import_state.Compartment();
var HistoryPreviewReadOnlyController = class {
  constructor(view) {
    this.view = view;
    this.readOnly = null;
    this.observer = null;
    this.timers = [];
    const root = this.view.dom.closest(".workspace-leaf-content") || this.view.dom.parentElement;
    if (root) {
      this.observer = new MutationObserver(() => this.scheduleSync(0));
      this.observer.observe(root, {
        attributes: true,
        attributeFilter: ["class", "data-vvc-history-preview-path"]
      });
    }
    this.scheduleSync(0);
    this.scheduleSync(80);
    this.scheduleSync(300);
  }
  update() {
    this.scheduleSync(0);
  }
  destroy() {
    this.observer?.disconnect();
    for (const timer of this.timers) window.clearTimeout(timer);
    this.timers = [];
  }
  scheduleSync(delay) {
    const timer = window.setTimeout(() => {
      this.timers = this.timers.filter((value) => value !== timer);
      this.sync();
    }, delay);
    this.timers.push(timer);
  }
  sync() {
    const shouldBeReadOnly = Boolean(this.view.dom.closest(".vvc-history-preview-view"));
    if (this.readOnly === shouldBeReadOnly) return;
    this.readOnly = shouldBeReadOnly;
    const readOnlyExtensions = shouldBeReadOnly ? import_state.Prec.highest([
      import_state.EditorState.readOnly.of(true),
      import_view.EditorView.editable.of(false),
      // Extra guard: suppress document changes even if an editing command
      // manages to construct a transaction. Selection-only transactions
      // remain available, which keeps keyboard navigation/search usable.
      import_state.EditorState.changeFilter.of((transaction) => !transaction.docChanged),
      import_view.EditorView.contentAttributes.of({
        tabindex: "0",
        "aria-readonly": "true",
        "data-vvc-history-readonly": "true"
      })
    ]) : [];
    this.view.dispatch({
      effects: historyPreviewReadOnlyCompartment.reconfigure(readOnlyExtensions)
    });
  }
};
var historyPreviewReadOnlyExtension = [
  historyPreviewReadOnlyCompartment.of([]),
  import_view.ViewPlugin.fromClass(HistoryPreviewReadOnlyController)
];
function isHistoryPreviewHeaderTitleTarget(target) {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest(".vvc-history-preview-view .view-header-title"));
}
function configFolders(root, active, remote) {
  const folders = /* @__PURE__ */ new Set();
  if (active) folders.add(active);
  for (const name2 of fs9.readdirSync(root)) {
    if (/^\.obsidian$/i.test(name2)) folders.add(name2);
  }
  if (remote) for (const name2 of remote) {
    if (/^\.obsidian(?:\/|$)/i.test(name2)) folders.add(name2.split("/")[0]);
  }
  return [...folders].sort();
}
function inConfig(name2, folder) {
  const key2 = name2.normalize("NFD").toLowerCase();
  const root = folder.normalize("NFD").toLowerCase();
  return key2 === root || key2.startsWith(root + "/");
}
function defaultIgnoresFor(folders, tracked = []) {
  const rules = folders.filter((folder) => !tracked.includes(folder)).map((folder) => exactGitIgnoreRule(folder, true).slice(1));
  return (rules.length ? "# Obsidian application state and plugins\n" + rules.join("\n") + "\n\n" : "") + DEFAULT_GITIGNORE;
}
function hasControl(value) {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code < 32 || code === 127) return true;
  }
  return false;
}
var DEFAULT_GITIGNORE = `# Obsidian trash
.trash/

# macOS
.DS_Store

# Windows
Thumbs.db
Desktop.ini

# Node.js dependencies and caches
node_modules/
.npm/
.yarn/
.pnpm-store/

# Python virtual environments and caches
.venv/
venv/
__pycache__/
*.py[cod]
.pytest_cache/
.mypy_cache/
.ruff_cache/

# Common build and tool caches
dist/
build/
.cache/
`;
var DEFAULT_SETTINGS = {
  gitMode: "auto",
  gitExecutable: "",
  authorName: "",
  authorEmail: "",
  identityMode: "git",
  diffGridLines: true,
  lastDetectedGitPath: "",
  vaultHistoryCollapsed: true,
  stagedChangesCollapsed: false,
  changesCollapsed: false
};
function installStagedGitMetadata(vaultRoot, isolatedGit, onFileCopied, journal) {
  const root = fs9.lstatSync(vaultRoot);
  if (!root.isDirectory() || root.isSymbolicLink()) throw new Error("Vault root is not a normal directory.");
  if (fs9.readdirSync(vaultRoot).some((name2) => name2.toLowerCase() === ".git")) {
    throw new Error("Refusing to overwrite existing Vault Git metadata.");
  }
  const staged = fs9.lstatSync(isolatedGit);
  if (!staged.isDirectory() || staged.isSymbolicLink()) throw new Error("Staged Git metadata is not a normal directory.");
  const relative3 = path6.relative(vaultRoot, isolatedGit);
  if (!relative3.startsWith("..") && !path6.isAbsolute(relative3)) {
    throw new Error("Staged Git metadata must be isolated outside the Vault.");
  }
  if (fs9.existsSync(path6.join(isolatedGit, "objects", "info", "alternates"))) {
    throw new Error("Staged Git objects must be self-contained, without external alternates.");
  }
  const inspect = (directory) => {
    for (const item of fs9.readdirSync(directory)) {
      const absolute = path6.join(directory, item);
      const stat2 = fs9.lstatSync(absolute);
      if (stat2.isSymbolicLink() || !(stat2.isFile() || stat2.isDirectory())) {
        throw new Error("Staged Git metadata contains unsupported filesystem entries.");
      }
      if (stat2.isDirectory()) inspect(absolute);
    }
  };
  inspect(isolatedGit);
  const rootMarker = path6.join(vaultRoot, ".vvc-remote-import-pending");
  const serialized = JSON.stringify(journal ?? { version: 1, phase: "claiming-git-directory" }) + "\n";
  if (Buffer.byteLength(serialized, "utf8") > 8 * 1024 * 1024) {
    throw new Error("Remote import journal exceeds the safety limit; no Vault metadata was created.");
  }
  const rootFd = fs9.openSync(rootMarker, "wx", 384);
  try {
    fs9.writeSync(rootFd, serialized);
    fs9.fsyncSync(rootFd);
  } finally {
    fs9.closeSync(rootFd);
  }
  const target = path6.join(vaultRoot, ".git");
  fs9.mkdirSync(target);
  const marker = path6.join(target, "vvc-import-pending");
  const fd = fs9.openSync(marker, "wx", 384);
  try {
    fs9.writeSync(fd, JSON.stringify({ version: 1, phase: "installing-metadata" }) + "\n");
    fs9.fsyncSync(fd);
  } finally {
    fs9.closeSync(fd);
  }
  const copy = (source2, destination2) => {
    for (const name2 of fs9.readdirSync(source2)) {
      if (name2 === "vvc-import-pending") throw new Error("Staged metadata collides with import marker.");
      const from = path6.join(source2, name2);
      const to = path6.join(destination2, name2);
      const stat2 = fs9.lstatSync(from);
      if (stat2.isDirectory() && !stat2.isSymbolicLink()) {
        fs9.mkdirSync(to);
        copy(from, to);
      } else if (stat2.isFile() && !stat2.isSymbolicLink()) {
        fs9.copyFileSync(from, to, fs9.constants.COPYFILE_EXCL);
        onFileCopied?.();
      } else throw new Error("Staged Git metadata changed during installation.");
    }
  };
  copy(isolatedGit, target);
}
function assertNoUnsavedMarkdownViews(app, vaultRoot, filePaths) {
  const workspace = app?.workspace;
  if (!workspace || typeof workspace.getLeavesOfType !== "function") {
    throw new Error("Obsidian workspace is unavailable. Cannot safely check open editors.");
  }
  const leaves = workspace.getLeavesOfType("markdown");
  if (!Array.isArray(leaves)) {
    throw new Error("Unable to enumerate Obsidian Markdown editors.");
  }
  for (const leaf of leaves) {
    const view = leaf?.view;
    if (!view) throw new Error("A Markdown editor is not ready. Retry after it finishes loading.");
    const file = view.file;
    if (filePaths && file && !filePaths.has(file.path)) continue;
    if (!file) {
      if (typeof view.getViewData === "function" && view.getViewData()) {
        throw new Error("An unsaved Markdown editor has no file path. Save it before remote initialization.");
      }
      continue;
    }
    if (typeof file.path !== "string" || typeof view.getViewData !== "function") {
      throw new Error("An open Markdown view cannot be checked. Close it before remote initialization.");
    }
    const relative3 = file.path;
    if (!relative3 || relative3.startsWith("/") || process.platform === "win32" && relative3.includes("\\") || relative3.split("/").some((part) => part === ".." || part === "." || !part)) {
      throw new Error("An open Markdown view has an unsafe file path.");
    }
    const absolute = path6.join(vaultRoot, ...relative3.split("/"));
    let disk;
    try {
      const info = fs9.lstatSync(absolute);
      if (!info.isFile() || info.isSymbolicLink()) throw new Error("not a normal file");
      disk = fs9.readFileSync(absolute, "utf8");
    } catch {
      throw new Error(`An open Markdown file could not be verified on disk: ${relative3}. Save it before continuing.`);
    }
    let current;
    try {
      current = view.getViewData();
    } catch {
      throw new Error(`Cannot read an open Markdown editor: ${relative3}. Save and retry.`);
    }
    if (typeof current !== "string" || current !== disk) {
      throw new Error(`Unsaved editor changes detected: ${relative3}. Save this note before continuing.`);
    }
  }
}
function assertSupportedAttributeFile(name2, bytes) {
  if (bytes.length > 512 * 1024 || bytes.includes(0) || !Buffer.from(bytes.toString("utf8"), "utf8").equals(bytes)) {
    throw new Error(`Unsupported Git attributes file: ${name2}`);
  }
  const declarations = bytes.toString("utf8").split(/\r?\n/).filter((line) => !/^\s*#/.test(line)).join("\n");
  if (/(^|\s)(filter|working-tree-encoding)\s*=\s*\S+/m.test(declarations)) {
    throw new Error("Git LFS and custom clean/smudge filters or working-tree encoding are not supported by raw import/restore.");
  }
}
function commandArguments(args) {
  if (!Array.isArray(args) || !args.length) throw new Error("Missing command arguments.");
  const copy = [];
  for (const arg of args) {
    if (typeof arg !== "string" || arg.includes("\0")) throw new Error("Invalid command argument.");
    copy.push(arg);
  }
  return copy;
}
function checkedVaultFilePath(vaultRoot, filePath) {
  const root = fs9.lstatSync(vaultRoot);
  if (!root.isDirectory() || root.isSymbolicLink()) throw new Error("Vault root is not a normal directory.");
  if (typeof filePath !== "string") throw new Error("Unsafe or protected Vault file path.");
  const parts = filePath.split("/");
  if (!filePath || path6.isAbsolute(filePath) || filePath.includes("\0") || process.platform === "win32" && (filePath.includes("\\") || /^[a-z]:/i.test(filePath)) || parts.some((part) => !part || part === "." || part === ".." || /^\.git$/i.test(part)) || filePath === ".vvc-remote-import-pending") throw new Error("Unsafe or protected Vault file path.");
  let current = vaultRoot;
  for (const part of parts.slice(0, -1)) {
    current = path6.join(current, part);
    try {
      const info = fs9.lstatSync(current);
      if (!info.isDirectory() || info.isSymbolicLink()) throw new Error("Vault path contains an unsafe directory.");
    } catch (error) {
      if (errorCode(error) !== "ENOENT") throw error;
    }
  }
  return path6.join(current, parts[parts.length - 1]);
}
function snapshotRegularFile(absolute) {
  let stat2;
  try {
    stat2 = fs9.lstatSync(absolute);
  } catch (error) {
    if (errorCode(error) !== "ENOENT") throw error;
    return { exists: false, sha256: null, dev: null, ino: null, mode: null };
  }
  if (!stat2.isFile() || stat2.isSymbolicLink()) throw new Error("Target is not a regular file.");
  const fd = fs9.openSync(absolute, fs9.constants.O_RDONLY | (fs9.constants.O_NOFOLLOW || 0));
  try {
    const before = fs9.fstatSync(fd);
    const bytes = fs9.readFileSync(fd);
    const after = fs9.fstatSync(fd);
    const current = fs9.lstatSync(absolute);
    if (!before.isFile() || before.dev !== stat2.dev || before.ino !== stat2.ino || before.size !== after.size || before.mtimeMs !== after.mtimeMs || before.ctimeMs !== after.ctimeMs || current.dev !== before.dev || current.ino !== before.ino) {
      throw new Error("File changed while its contents were being checked.");
    }
    return {
      exists: true,
      sha256: crypto2.createHash("sha256").update(bytes).digest("hex"),
      dev: before.dev,
      ino: before.ino,
      mode: before.mode & 511
    };
  } finally {
    fs9.closeSync(fd);
  }
}
function checkedRemoteSymlinkTarget(name2, blob, plan) {
  const reject2 = (reason) => {
    throw new Error(`Cannot import symbolic link ${JSON.stringify(name2)}: ${reason}.`);
  };
  if (blob.length === 0 || blob.length > 2048 || blob.includes(0)) {
    reject2("the link target is empty, too long, or contains a NUL byte");
  }
  const target = blob.toString("utf8");
  if (!Buffer.from(target, "utf8").equals(blob) || hasControl(target)) {
    reject2("the link target is not a valid UTF-8 path");
  }
  if (path6.posix.isAbsolute(target) || path6.win32.isAbsolute(target)) {
    reject2(`absolute link targets are not allowed (${JSON.stringify(target)})`);
  }
  if (target.includes("\\")) {
    reject2(`backslash paths are not supported (${JSON.stringify(target)})`);
  }
  let enteredTarget = false;
  const segments = target.split("/");
  if (segments.some((part) => {
    if (!part) return true;
    if (part === ".." && enteredTarget) return true;
    if (part !== "." && part !== "..") enteredTarget = true;
    return false;
  }) || segments[segments.length - 1] === ".") {
    reject2(`target ${JSON.stringify(target)} contains an unsupported noncanonical path`);
  }
  const resolved = path6.posix.normalize(path6.posix.join(path6.posix.dirname(name2), target));
  if (resolved === "." || resolved === ".." || resolved.startsWith("../")) {
    reject2(`target ${JSON.stringify(target)} escapes the Vault`);
  }
  const root = resolved.split("/")[0].toLowerCase();
  if (root === ".git" || resolved.toLowerCase() === ".vvc-remote-import-pending") {
    reject2(`target ${JSON.stringify(resolved)} accesses protected Git metadata`);
  }
  if (/^\.obsidian$/i.test(root) || plan.configDirs.some((folder) => inConfig(resolved, folder))) {
    reject2(`target ${JSON.stringify(resolved)} accesses protected Obsidian settings`);
  }
  if (plan.symlinkFiles.includes(resolved)) {
    reject2(`target ${JSON.stringify(resolved)} is another symbolic link (chains and cycles are not supported)`);
  }
  if (![...plan.importFiles, ...plan.existingFiles].includes(resolved)) {
    reject2(`target ${JSON.stringify(resolved)} will not be a source-tracked regular file after import`);
  }
  return { target, resolved };
}
function inspectRemoteImportTree(vaultRoot, treeOutput, configDir) {
  const remoteFiles = /* @__PURE__ */ new Map();
  const remoteKeys = /* @__PURE__ */ new Map();
  const localFiles = /* @__PURE__ */ new Map();
  const localKeys = /* @__PURE__ */ new Map();
  const collisionKey = (value) => value.normalize("NFD").toLowerCase();
  const pathError = (name2) => {
    throw new Error(`Unsupported or unsafe remote import path: ${JSON.stringify(name2)}`);
  };
  const assertPath = (name2) => {
    if (!name2 || name2.length > 2048 || name2.startsWith("/") || name2.includes("\\") || name2 === ".vvc-remote-import-pending" || hasControl(name2) || /[<>:"|?*]/.test(name2)) pathError(name2);
    const segments = name2.split("/");
    if (segments.length > 128 || segments.some((part) => !part || part === "." || part === ".." || part.length > 255 || /[. ]$/.test(part) || /^\.git$/i.test(part) || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(part))) pathError(name2);
  };
  for (const record of treeOutput.split("\0")) {
    if (!record) continue;
    const match = /^(\d{6}) (blob|commit|tree) ([0-9a-f]{40,64}) +([0-9-]+)\t([^\0]+)$/.exec(record);
    if (!match) throw new Error("Malformed Git tree entry; remote initialization was not started.");
    const [, mode, type, , , filename] = match;
    assertPath(filename);
    if (mode === "160000" && type === "commit") {
      throw new Error(`Git submodules are not supported by Initialize from Remote. Submodule: ${JSON.stringify(filename)} (mode 160000). No Vault files were imported.`);
    }
    if (!["100644", "100755", "120000"].includes(mode) || type !== "blob") {
      throw new Error(`Unsupported Git tree entry at ${JSON.stringify(filename)} (mode ${mode}, type ${type}). Only regular files and safe internal symbolic links are supported. No Vault files were imported.`);
    }
    if (remoteFiles.has(filename)) throw new Error(`Duplicate remote tree entry: ${filename}`);
    remoteFiles.set(filename, mode);
    const parts = filename.split("/");
    for (let i = 1; i <= parts.length; i += 1) {
      const name2 = parts.slice(0, i).join("/");
      const kind = i === parts.length ? "file" : "directory";
      const key2 = collisionKey(name2);
      const previous = remoteKeys.get(key2);
      if (previous && (previous.name !== name2 || previous.kind !== kind)) {
        throw new Error(`Remote tree path collision or type conflict: ${previous.name} / ${name2}`);
      }
      remoteKeys.set(key2, { name: name2, kind });
    }
  }
  if (remoteFiles.size > 1e5) throw new Error("Repository exceeds safe remote import file-count limit.");
  const root = fs9.lstatSync(vaultRoot);
  if (!root.isDirectory() || root.isSymbolicLink()) throw new Error("Vault root must be a regular directory.");
  if (fs9.readdirSync(vaultRoot).some((name2) => name2.toLowerCase() === ".git")) {
    throw new Error("A Git metadata path already exists in this Vault. Remote initialization cannot overwrite it.");
  }
  const walk = (folder, prefix = "") => {
    for (const item of fs9.readdirSync(folder, { withFileTypes: true })) {
      const rel = prefix ? `${prefix}/${item.name}` : item.name;
      assertPath(rel);
      const info = fs9.lstatSync(path6.join(folder, item.name));
      if (info.isSymbolicLink() || !(info.isDirectory() || info.isFile())) {
        throw new Error(`Vault contains an unsupported filesystem entry: ${rel}`);
      }
      const kind = info.isDirectory() ? "directory" : "file";
      const key2 = collisionKey(rel);
      const previous = localKeys.get(key2);
      if (previous && (previous.name !== rel || previous.kind !== kind)) {
        throw new Error(`Vault contains colliding paths: ${previous.name} / ${rel}`);
      }
      localKeys.set(key2, { name: rel, kind });
      if (kind === "directory") walk(path6.join(folder, item.name), rel);
      else localFiles.set(rel, kind);
      if (localKeys.size > 15e4) throw new Error("Vault exceeds safe remote import path-count limit.");
    }
  };
  walk(vaultRoot);
  const importFiles = [];
  const existingFiles = [];
  const deferredObsidian = [];
  const configDirs = configFolders(vaultRoot, configDir, remoteFiles.keys());
  const trackedConfigs = configDirs.filter((folder) => [...remoteFiles.keys()].some((name2) => inConfig(name2, folder)));
  const tracksObsidian = trackedConfigs.length > 0;
  for (const filename of remoteFiles.keys()) {
    const ancestors = filename.split("/");
    for (let index = 1; index < ancestors.length; index += 1) {
      const ancestor = ancestors.slice(0, index).join("/");
      const local = localKeys.get(collisionKey(ancestor));
      if (local && (local.name !== ancestor || local.kind !== "directory")) {
        throw new Error(`Remote path conflicts with existing Vault directory structure: ${filename}`);
      }
    }
    const atTarget = localKeys.get(collisionKey(filename));
    if (atTarget && (atTarget.name !== filename || atTarget.kind !== "file")) {
      throw new Error(`Remote path conflicts with an existing Vault entry: ${filename}`);
    }
    if (atTarget) existingFiles.push(filename);
    else if (trackedConfigs.some((folder) => inConfig(filename, folder))) deferredObsidian.push(filename);
    else importFiles.push(filename);
  }
  const localOnlyFiles = [...localFiles.keys()].filter((name2) => !remoteFiles.has(name2));
  const symlinkFiles = [...remoteFiles].filter(([, mode]) => mode === "120000").map(([name2]) => name2);
  return { configDirs, trackedConfigs, trackedFileCount: remoteFiles.size, tracksObsidian, importFiles, existingFiles, deferredObsidian, localOnlyFiles, symlinkFiles };
}
function remoteTrackingStatus(remote) {
  if (!remote.upstream) return "origin connected \xB7 No upstream branch";
  const prefix = `${remote.upstream} \xB7 `;
  const { ahead, behind } = remote;
  if (ahead === null || behind === null) return prefix + "Remote status unavailable";
  if (ahead === 0 && behind === 0) return prefix + "Up to date";
  const local = `${ahead} local ${ahead === 1 ? "commit" : "commits"}`;
  const incoming = `${behind} remote ${behind === 1 ? "commit" : "commits"}`;
  if (behind === 0) return prefix + local + " to push";
  if (ahead === 0) return prefix + `${behind} new remote ${behind === 1 ? "commit" : "commits"}`;
  return prefix + local + " \xB7 " + incoming;
}
function exactGitIgnoreRule(filePath, directory = false) {
  if (!filePath || filePath.startsWith("/") || filePath.includes("\\") || hasControl(filePath) || filePath.split("/").some((segment) => !segment || segment === "." || segment === "..")) {
    throw new Error("This path cannot be safely represented by a Git ignore rule.");
  }
  return "/" + filePath.replace(/([\\*?[\]!# ])/g, "\\$1") + (directory ? "/" : "");
}
function workingTreeDiffSource(filePath, tracked) {
  return { kind: "working-tree", filePath, tracked };
}
function revisionDiffSource(filePath, entry) {
  return {
    kind: "revision",
    filePath,
    pathAtCommit: entry.pathAtCommit,
    hash: entry.hash,
    shortHash: entry.shortHash,
    timestamp: entry.timestamp,
    absentAtCommit: entry.contentAvailable === false
  };
}
function diffSourceLabel(source2) {
  return source2.kind === "working-tree" ? "Current local file" : source2.absentAtCommit ? `${source2.shortHash} (removed)` : source2.shortHash;
}
function diffSourceDetail(source2) {
  if (source2.kind === "working-tree") {
    const status = source2.tracked === false ? " \xB7 Not tracked by Git" : source2.tracked === true ? " \xB7 Tracked by Git" : "";
    return `Current local file \xB7 Saved on disk${status}`;
  }
  return `Historical version \xB7 ${source2.shortHash} \xB7 ${formatDate(source2.timestamp)}${source2.absentAtCommit ? " \xB7 Not in this commit" : ""}`;
}
var MAX_VISIBLE_GRAPH_LANES = 3;
var SOURCE_GRAPH_LANE = 0;
var FOCUS_GRAPH_LANE = 1;
var OTHER_GRAPH_LANE = 2;
function graphParents(entry) {
  if (!entry?.parents.trim()) return [];
  return entry.parents.trim().split(/\s+/).filter(Boolean);
}
function firstParentPathList(entriesByHash, tipHash, stopHash = "") {
  const path7 = [];
  const seen = /* @__PURE__ */ new Set();
  let hash2 = tipHash;
  while (hash2 && hash2 !== stopHash && !seen.has(hash2)) {
    seen.add(hash2);
    path7.push(hash2);
    const parents = graphParents(entriesByHash.get(hash2));
    hash2 = parents[0] || "";
  }
  return path7;
}
function firstParentPath(entriesByHash, tipHash, stopHash = "") {
  return new Set(firstParentPathList(entriesByHash, tipHash, stopHash));
}
function collectAncestors(entriesByHash, roots) {
  const result = /* @__PURE__ */ new Set();
  const pending = roots.filter(Boolean);
  while (pending.length) {
    const hash2 = pending.pop() || "";
    if (!hash2 || result.has(hash2)) continue;
    result.add(hash2);
    for (const parent of graphParents(entriesByHash.get(hash2))) pending.push(parent);
  }
  return result;
}
function resolveFocusOrigin(entriesByHash, branches, focusBranch, originByBranch) {
  if (!focusBranch?.hash) return { hash: "", inferredSourceBranch: "" };
  const explicit = originByBranch.get(focusBranch.name) || "";
  if (explicit) return { hash: explicit, inferredSourceBranch: "" };
  const path7 = firstParentPathList(entriesByHash, focusBranch.hash);
  const indexByHash = new Map(path7.map((hash2, index) => [hash2, index]));
  const candidates2 = branches.filter((branch) => branch.name !== focusBranch.name && Boolean(branch.hash)).map((branch) => ({ branch, index: indexByHash.get(branch.hash) ?? -1 })).filter((item) => item.index > 0).sort((a, b) => a.index - b.index);
  const nearest = candidates2[0];
  return nearest ? { hash: nearest.branch.hash, inferredSourceBranch: nearest.branch.name } : { hash: "", inferredSourceBranch: "" };
}
function computeGraphLaneRows(entries, branches, focusBranchName, origins) {
  const entriesByHash = new Map(entries.map((entry) => [entry.hash, entry]));
  const originByBranch = new Map(origins.map((origin) => [origin.branch, origin.hash]));
  const focusBranch = branches.find((branch) => branch.name === focusBranchName) ?? branches.find((branch) => branch.current) ?? branches[0];
  const focusTipHash = focusBranch?.hash || "";
  const { hash: focusOrigin, inferredSourceBranch } = resolveFocusOrigin(
    entriesByHash,
    branches,
    focusBranch,
    originByBranch
  );
  const fullFocusPath = focusTipHash ? firstParentPathList(entriesByHash, focusTipHash) : [];
  const focusIndexByHash = new Map(fullFocusPath.map((hash2, index) => [hash2, index]));
  const originIndex = focusOrigin ? focusIndexByHash.get(focusOrigin) ?? -1 : -1;
  let focusPath = focusTipHash ? firstParentPath(entriesByHash, focusTipHash, focusOrigin) : /* @__PURE__ */ new Set();
  const sourceContext = /* @__PURE__ */ new Set();
  if (focusOrigin) {
    if (focusTipHash === focusOrigin) {
      focusPath = /* @__PURE__ */ new Set([focusOrigin]);
      for (const hash2 of collectAncestors(entriesByHash, graphParents(entriesByHash.get(focusOrigin)))) {
        sourceContext.add(hash2);
      }
    } else {
      for (const hash2 of collectAncestors(entriesByHash, [focusOrigin])) sourceContext.add(hash2);
    }
    for (const branch of branches) {
      if (!branch.hash || branch.name === focusBranch?.name) continue;
      const branchPath = firstParentPathList(entriesByHash, branch.hash);
      if (!branchPath.includes(focusOrigin)) continue;
      let sourceSide = branch.name === inferredSourceBranch || branch.hash === focusOrigin;
      const otherOrigin = originByBranch.get(branch.name) || "";
      if (otherOrigin) {
        const otherOriginIndex = focusIndexByHash.get(otherOrigin) ?? -1;
        sourceSide = originIndex >= 0 && otherOriginIndex > originIndex;
      } else if (branch.name === "master" || branch.name === "main") {
        sourceSide = true;
      }
      if (!sourceSide) continue;
      for (const hash2 of branchPath) sourceContext.add(hash2);
    }
  }
  const roleForCommit = (hash2) => {
    if (focusPath.has(hash2)) return FOCUS_GRAPH_LANE;
    if (sourceContext.has(hash2)) return SOURCE_GRAPH_LANE;
    return OTHER_GRAPH_LANE;
  };
  let nextLaneId = 1;
  let lanes = [];
  const rawRows = [];
  for (const entry of entries) {
    const incomingTokens = lanes.filter((lane) => lane.hash === entry.hash);
    const startsHere = incomingTokens.length === 0;
    const nodeRole = roleForCommit(entry.hash);
    if (startsHere) {
      const token = { id: nextLaneId++, hash: entry.hash, role: nodeRole };
      lanes.push(token);
      incomingTokens.push(token);
    }
    const before = lanes.slice();
    const incomingIds = new Set(incomingTokens.map((lane) => lane.id));
    const parents = graphParents(entry);
    const after = before.filter((lane) => !incomingIds.has(lane.id));
    const insertionIndex = Math.min(
      Math.max(0, before.findIndex((lane) => incomingIds.has(lane.id))),
      after.length
    );
    const parentTokens = parents.map((hash2, index) => ({
      id: nextLaneId++,
      hash: hash2,
      // Keep the first-parent edge in the same visible role until it reaches
      // the actual fork/base commit. Secondary merge parents use their own role.
      role: index === 0 ? nodeRole : roleForCommit(hash2)
    }));
    after.splice(insertionIndex, 0, ...parentTokens);
    const continuationTokens = before.filter((lane) => !incomingIds.has(lane.id));
    rawRows.push({
      entry,
      before,
      after,
      nodeRole,
      startsHere,
      incomingTokens,
      parentTokens,
      continuationTokens
    });
    lanes = after;
  }
  const uniqueLanes = (values) => Array.from(new Set(values)).sort((a, b) => a - b);
  const countForRole = (tokens, role) => tokens.filter((token) => token.role === role).length;
  return rawRows.map((raw) => {
    const incomingLanes = uniqueLanes(raw.incomingTokens.map((token) => token.role));
    const parentLanes = uniqueLanes(raw.parentTokens.map((token) => token.role));
    const continuations = uniqueLanes(raw.continuationTokens.map((token) => token.role)).map((lane) => ({ fromLane: lane, toLane: lane }));
    const aggregatePathCounts = [
      Math.max(countForRole(raw.before, SOURCE_GRAPH_LANE), countForRole(raw.after, SOURCE_GRAPH_LANE)),
      Math.max(countForRole(raw.before, FOCUS_GRAPH_LANE), countForRole(raw.after, FOCUS_GRAPH_LANE)),
      Math.max(countForRole(raw.before, OTHER_GRAPH_LANE), countForRole(raw.after, OTHER_GRAPH_LANE))
    ];
    return {
      entry: raw.entry,
      // Keep all three role slots physically stable. Lane 2 is therefore always
      // the visual center even when lane 1 or lane 3 has no path on this row.
      beforeCount: MAX_VISIBLE_GRAPH_LANES,
      afterCount: MAX_VISIBLE_GRAPH_LANES,
      nodeLane: raw.nodeRole,
      startsHere: raw.startsHere,
      incomingLanes,
      parentLanes,
      continuations,
      aggregatePathCounts,
      isFocusTip: Boolean(focusTipHash && raw.entry.hash === focusTipHash)
    };
  });
}
function htmlEl(parent, tag, className, text) {
  const element = createEl(tag);
  if (className) element.className = className;
  if (text !== void 0) element.textContent = text;
  parent.appendChild(element);
  return element;
}
function buttonEl(parent, text, className) {
  const button = htmlEl(parent, "button", className, text);
  button.type = "button";
  return button;
}
function fundingLinkFromManifest(value) {
  const entries = typeof value === "string" ? [["Support development", value]] : value && typeof value === "object" && !Array.isArray(value) ? Object.entries(value) : [];
  for (const [label, rawUrl] of entries) {
    if (typeof rawUrl !== "string" || !label.trim()) continue;
    try {
      const url = new URL(rawUrl);
      if (url.protocol !== "https:" || !url.hostname || url.username || url.password) continue;
      return { label, url: url.href };
    } catch {
    }
  }
  return null;
}
function formatDate(timestampSeconds) {
  const date = new Date(timestampSeconds * 1e3);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString([], {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function defaultCommitMessage(date = /* @__PURE__ */ new Date()) {
  const pad = (value) => String(value).padStart(2, "0");
  return `v${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}`;
}
function initialCommitMessage(date = /* @__PURE__ */ new Date()) {
  return `initial commit - ${defaultCommitMessage(date)}`;
}
function splitPorcelainFields(record, fixedFieldCount) {
  const fields = [];
  let start = 0;
  for (let i = 0; i < fixedFieldCount; i++) {
    const space2 = record.indexOf(" ", start);
    if (space2 < 0) return null;
    fields.push(record.slice(start, space2));
    start = space2 + 1;
  }
  return { fields, rest: record.slice(start) };
}
function statusCodeFromPorcelainV2(code) {
  return !code || code === "." ? " " : code;
}
function gitLinkFlags(submoduleField) {
  const isGitLink = Boolean(submoduleField?.startsWith("S"));
  if (!isGitLink) return { isGitLink: false, headChanged: false, dirty: false, untracked: false };
  const headChanged = submoduleField?.[1] === "C";
  const trackedDirty = submoduleField?.[2] === "M";
  const untracked = submoduleField?.[3] === "U";
  return { isGitLink: true, headChanged, dirty: trackedDirty || untracked, untracked };
}
function statusLetter(code) {
  if (code === "?" || code === "A") return "A";
  if (code === "D") return "D";
  if (code === "R") return "R";
  if (code === "C") return "C";
  if (code === "U") return "U";
  return "M";
}
function isTextFile(file) {
  return isTextPath(file.path || "file." + file.extension);
}
function isTextPath(filePath) {
  const ext = path6.extname(filePath).slice(1).toLowerCase();
  return (/* @__PURE__ */ new Set([
    "md",
    "txt",
    "markdown",
    "json",
    "yaml",
    "yml",
    "toml",
    "xml",
    "csv",
    "tsv",
    "css",
    "scss",
    "less",
    "js",
    "mjs",
    "cjs",
    "ts",
    "tsx",
    "jsx",
    "html",
    "htm",
    "py",
    "rb",
    "go",
    "rs",
    "java",
    "c",
    "h",
    "cpp",
    "hpp",
    "cs",
    "sh",
    "zsh",
    "fish",
    "bat",
    "ps1",
    "ini",
    "cfg",
    "conf",
    "sql",
    "tex",
    "log"
  ])).has(ext);
}
function isMarkdownPath(filePath) {
  const match = /\.([^./]+)$/.exec(filePath);
  const ext = (match?.[1] || "").toLowerCase();
  return ext === "md" || ext === "markdown";
}
function describeGitFailure(error, operation) {
  const technical = (error instanceof Error ? error.message : String(error || "Git command failed")).trim();
  const message = technical.toLowerCase();
  let title2 = "";
  let guidance = "";
  let configureGit = false;
  if (operation === "restore" && error instanceof RestoreSafetyError) {
    title2 = "Restore stopped";
    guidance = "Review the current file before retrying." + (error.backupPath ? " Original backup: " + error.backupPath : "");
  } else if (operation === "restore" && /^(staged file changed|branch or head changed|file changed)/.test(message)) {
    title2 = message.startsWith("staged") ? "Staged file changed" : message.startsWith("branch") ? "Branch or HEAD changed" : "Working file changed";
    guidance = "Restore stopped. Review your changes and reopen File History.";
  } else if (/interrupted remote initialization detected/.test(message)) {
    title2 = "Remote initialization is incomplete";
    guidance = "Git operations are paused to protect existing Vault files. Review the interrupted initialization before retrying; never delete .git without checking its contents.";
  } else if (/git executable not found|git is unavailable|unable to find (?:a usable )?git|spawn git enoent/.test(message)) {
    title2 = "Git executable unavailable";
    guidance = "Check the Git executable in Vault Version Control settings, then try again.";
    configureGit = true;
  } else if (/permission denied|operation not permitted|eacces|eperm|unable to create .*\.lock|could not lock (?:config|index|ref)|权限不够|权限被拒绝|拒绝访问|操作不被允许/.test(message)) {
    title2 = "Git cannot access the Vault";
    guidance = "Check the Vault and .git folder permissions. If Git reports a lock, finish other Git operations before retrying; do not delete lock files automatically.";
  } else if (/not a git repository|does not have a commit checked out|must be run in a work tree|不是(?:一个)? ?git 仓库/.test(message)) {
    title2 = "Git repository unavailable";
    guidance = "Check that the Vault still contains a valid Git repository, then refresh Version Control.";
  } else if (/bad object|bad revision|unknown revision|unknown commit|invalid object name|not a valid object name|path .* (?:does not exist in|exists on disk, but not in)|path .* not in |reference is not a tree|ambiguous argument|错误的对象|无效的对象|无效的版本|未知的修订版/.test(message)) {
    title2 = "Historical version unavailable";
    guidance = "Refresh File History and choose an existing revision. The selected commit or file may have been removed or renamed.";
  } else if (/local changes .* would be overwritten|untracked working tree files would be overwritten|commit (?:the |your |current )?changes before|working tree (?:is )?not clean|please commit your changes or stash|本地修改将被|切换分支前提交|贮藏您的修改/.test(message)) {
    title2 = "Uncommitted changes prevent this operation";
    guidance = "Review and commit the Vault's changes before trying again. Your changes have not been discarded.";
  } else {
    const fallback = {
      status: ["Unable to refresh Git status", "Check the Vault's Git repository and try Check again."],
      diff: ["Comparison failed", "Check that both files and any selected revisions are available, then retry the comparison."],
      history: ["Unable to load file history", "Check that the file and its Git history are available, then try again."],
      restore: ["Unable to restore this version", "Check the selected revision and Vault permissions, then retry. Review the file before making further changes."],
      branch: ["Branch operation failed", "Check the branch name and working-tree status, then try again."],
      repository: ["Git operation failed", "Check the Git environment and Vault permissions, then try again."],
      stage: ["Unable to update staged changes", "Check the selected files and Vault permissions, then retry staging."],
      commit: ["Unable to create commit", "Check the staged changes, Git author identity and Vault permissions, then retry."]
    };
    [title2, guidance] = fallback[operation];
  }
  return { title: title2, guidance, technical, configureGit };
}
function gitFailureNotice(error, operation) {
  const failure = describeGitFailure(error, operation);
  return `${failure.title}. ${failure.guidance}`;
}
function showRestoreFailure(error) {
  const message = gitFailureNotice(error, "restore");
  if (!(error instanceof RestoreSafetyError) || !error.backupPath) {
    new import_obsidian13.Notice(message, 7e3);
    return;
  }
  const content2 = createFragment();
  const row = htmlEl(content2, "div", "vvc-restore-recovery", message);
  const reveal = buttonEl(row, "Show backup", "vvc-button");
  reveal.addEventListener("click", (event) => {
    event.stopPropagation();
    void revealFile(error.backupPath).catch(() => {
      new import_obsidian13.Notice("Open the backup path shown in the restore notice.");
    });
  });
  new import_obsidian13.Notice(content2, 0);
}
var RemoteGitAuthenticationError = class extends Error {
  constructor(method) {
    super(method === "ssh" ? "SSH authentication is unavailable. Check your SSH key and agent." : "Git authentication is required. Check your system Git credentials.");
    this.method = method;
    this.name = "RemoteGitAuthenticationError";
  }
};
var GitService = class {
  constructor(plugin) {
    this.detection = null;
    // Network Git operations deliberately use a different execution budget from
    // local status/diff commands. Only explicitly requested operations reach here.
    this.networkAbort = null;
    this.remoteImportInProgress = false;
    this.githubCreationInProgress = false;
    this.ignoreInProgress = false;
    this.ignoreUndoStack = [];
    this.ignoreUndoSerial = 0;
    this.plugin = plugin;
  }
  get vaultPath() {
    const adapter = this.plugin.app.vault.adapter;
    if (!adapter || typeof adapter.getBasePath !== "function") {
      throw new Error("Vault Version Control requires an Obsidian desktop vault with a local filesystem path.");
    }
    return adapter.getBasePath();
  }
  gitDirPath() {
    return path6.join(this.vaultPath, ".git");
  }
  /**
   * A future importer must create this marker before copying any Git objects
   * into a newly and exclusively claimed .git directory, removing it only
   * after verifying refs, index and baseline commit. Never auto-delete a
   * partially installed Git directory: external Git may have modified it.
   */
  /**
   * Read-only diagnosis for interrupted import journals. This is deliberately
   * NOT a rollback: matching a Git blob hash cannot establish ownership of a
   * file, nor can we prove that another Git process did not modify .git.
   */
  inspectInterruptedRemoteImport() {
    const vault = this.vaultPath;
    const rootMarker = path6.join(vault, ".vvc-remote-import-pending");
    const gitDir = this.gitDirPath();
    const report = {
      state: "none",
      metadataPresent: false,
      expectedHead: null,
      matchingFiles: [],
      missingFiles: [],
      changedOrUnsafeFiles: []
    };
    try {
      report.metadataPresent = fs9.lstatSync(gitDir).isDirectory();
    } catch (error) {
      if (errorCode(error) !== "ENOENT") throw error;
    }
    let rootInfo;
    try {
      rootInfo = fs9.lstatSync(rootMarker);
    } catch (error) {
      if (errorCode(error) !== "ENOENT") throw error;
    }
    if (!rootInfo) {
      if (report.metadataPresent && fs9.existsSync(path6.join(gitDir, "vvc-import-pending"))) report.state = "legacy";
      return report;
    }
    report.state = "legacy";
    if (!rootInfo.isFile() || rootInfo.isSymbolicLink() || rootInfo.size > 8 * 1024 * 1024) {
      throw new Error("Interrupted import journal is not a safe regular file.");
    }
    let journal;
    try {
      const fd = fs9.openSync(rootMarker, fs9.constants.O_RDONLY | (fs9.constants.O_NOFOLLOW || 0));
      try {
        const info = fs9.fstatSync(fd);
        if (!info.isFile() || info.ino !== rootInfo.ino || info.size !== rootInfo.size) {
          throw new Error("Interrupted import journal was replaced during inspection.");
        }
        const data = Buffer.alloc(info.size);
        let offset = 0;
        while (offset < data.length) {
          const count = fs9.readSync(fd, data, offset, data.length - offset, null);
          if (!count) throw new Error("Interrupted import journal changed during inspection.");
          offset += count;
        }
        journal = parseRecord(data.toString("utf8"));
      } finally {
        fs9.closeSync(fd);
      }
    } catch {
      throw new Error("Interrupted import journal is invalid or changed; manual review is required.");
    }
    if (journal?.version !== 2) return report;
    if (journal.phase !== "claiming-git-directory" || typeof journal.expectedHead !== "string" || !/^[a-f0-9]{40}$|^[a-f0-9]{64}$/.test(journal.expectedHead) || !Array.isArray(journal.expectedFiles) || journal.expectedFiles.length > 1e5) {
      throw new Error("Interrupted import journal has invalid metadata.");
    }
    report.state = "journaled";
    report.expectedHead = journal.expectedHead;
    const hashAlgorithm = journal.expectedHead.length === 64 ? "sha256" : "sha1";
    const seen = /* @__PURE__ */ new Set();
    for (const entry of journal.expectedFiles) {
      if (!isRecord(entry)) throw new Error("Interrupted import journal contains unsafe file metadata.");
      const filename = entry?.path;
      if (typeof entry?.objectId !== "string" || typeof entry.mode !== "string" || typeof filename !== "string" || filename.length > 2048 || filename.startsWith("/") || filename.includes("\\") || !filename || filename.split("/").some((part) => !part || part === "." || part === ".." || part.toLowerCase() === ".git" || part === ".vvc-remote-import-pending") || hasControl(filename) || seen.has(filename) || !/^[a-f0-9]{40}$|^[a-f0-9]{64}$/.test(entry.objectId) || entry.objectId.length !== journal.expectedHead.length || !["100644", "100755", "120000"].includes(entry.mode)) {
        throw new Error("Interrupted import journal contains unsafe file metadata.");
      }
      seen.add(filename);
      let absolute = vault;
      let missing = false;
      let unsafe = false;
      const segments = filename.split("/");
      for (let i = 0; i < segments.length; i += 1) {
        const part = segments[i];
        absolute = path6.join(absolute, part);
        try {
          const info = fs9.lstatSync(absolute);
          if (info.isSymbolicLink() && !(i === segments.length - 1 && entry.mode === "120000")) unsafe = true;
        } catch (error) {
          if (errorCode(error) === "ENOENT") missing = true;
          else unsafe = true;
        }
        if (missing || unsafe) break;
      }
      if (missing) {
        report.missingFiles.push(filename);
        continue;
      }
      if (unsafe) {
        report.changedOrUnsafeFiles.push(filename);
        continue;
      }
      try {
        const stat2 = fs9.lstatSync(absolute);
        const actualMode = stat2.isSymbolicLink() ? "120000" : stat2.mode & 73 ? "100755" : "100644";
        if (!(stat2.isFile() || stat2.isSymbolicLink()) || actualMode !== entry.mode) {
          report.changedOrUnsafeFiles.push(filename);
          continue;
        }
        if (entry.mode === "120000") {
          const data = fs9.readlinkSync(absolute, { encoding: "buffer" });
          const digest3 = crypto2.createHash(hashAlgorithm).update(`blob ${data.length}\0`).update(data).digest("hex");
          if (digest3 === entry.objectId) report.matchingFiles.push(filename);
          else report.changedOrUnsafeFiles.push(filename);
          continue;
        }
        const fd = fs9.openSync(absolute, fs9.constants.O_RDONLY | (fs9.constants.O_NOFOLLOW || 0));
        let digest2;
        try {
          const info = fs9.fstatSync(fd);
          if (!info.isFile() || info.size !== stat2.size || info.ino !== stat2.ino) throw new Error("File replaced during inspection.");
          const h = crypto2.createHash(hashAlgorithm);
          h.update(`blob ${info.size}\0`);
          const buffer = Buffer.allocUnsafe(64 * 1024);
          while (true) {
            const count = fs9.readSync(fd, buffer, 0, buffer.length, null);
            if (!count) break;
            h.update(buffer.subarray(0, count));
          }
          digest2 = h.digest("hex");
        } finally {
          fs9.closeSync(fd);
        }
        if (digest2 === entry.objectId) report.matchingFiles.push(filename);
        else report.changedOrUnsafeFiles.push(filename);
      } catch {
        report.changedOrUnsafeFiles.push(filename);
      }
    }
    return report;
  }
  /**
   * Recover only the narrow case where installation had ALREADY completed its
   * files and Git metadata, but the process exited before clearing markers.
   * Never download, add, overwrite, delete, or infer file ownership here.
   */
  async finalizeVerifiedInterruptedImport() {
    const report = this.inspectInterruptedRemoteImport();
    if (report.state !== "journaled" || !report.metadataPresent || !report.expectedHead) {
      throw new Error("This interrupted import cannot be automatically finalized. Manual review is required.");
    }
    if (report.missingFiles.length || report.changedOrUnsafeFiles.length) {
      throw new Error("The interrupted import has missing or modified files. No automatic recovery was attempted.");
    }
    const vault = this.vaultPath;
    assertNoUnsavedMarkdownViews(this.plugin.app, vault);
    const executable = await this.effectiveExecutable();
    const algorithm = report.expectedHead.length === 64 ? "sha256" : "sha1";
    const readGit = (args) => new Promise((resolve2, reject2) => {
      (0, import_child_process2.execFile)(executable, [
        "-c",
        "core.fsmonitor=false",
        "-c",
        "core.hooksPath=/dev/null",
        "--no-optional-locks",
        ...args
      ], {
        cwd: vault,
        windowsHide: true,
        encoding: "utf8",
        maxBuffer: 32 * 1024 * 1024,
        timeout: 18e4,
        env: { ...process.env, GIT_TERMINAL_PROMPT: "0", GIT_OPTIONAL_LOCKS: "0" }
      }, (error, stdout) => {
        if (error) reject2(new Error("Interrupted Git metadata did not pass read-only verification."));
        else resolve2(stdout || "");
      });
    });
    const [head, index, tree, remotes] = await Promise.all([
      readGit(["rev-parse", "--verify", "HEAD^{commit}"]),
      readGit(["ls-files", "--stage", "-z"]),
      readGit(["ls-tree", "--full-tree", "-r", "-z", "HEAD"]),
      readGit(["remote"])
    ]);
    if (remotes.trim()) {
      throw new Error("Interrupted repository still has a configured remote. Recovery cannot finish safely.");
    }
    if (head.trim() !== report.expectedHead) {
      throw new Error("Interrupted repository HEAD differs from the recorded baseline.");
    }
    const indexed = /* @__PURE__ */ new Map();
    for (const record of index.split("\0").filter(Boolean)) {
      const match = /^(100644|100755|120000) ([0-9a-f]{40,64}) 0\t([^\0]+)$/.exec(record);
      if (!match || indexed.has(match[3])) throw new Error("Interrupted Git index is invalid.");
      indexed.set(match[3], { mode: match[1], oid: match[2] });
    }
    const committed = /* @__PURE__ */ new Map();
    for (const record of tree.split("\0").filter(Boolean)) {
      const match = /^(100644|100755|120000) blob ([0-9a-f]{40,64})\t([^\0]+)$/.exec(record);
      if (!match || committed.has(match[3])) throw new Error("Interrupted commit tree contains unsupported paths.");
      committed.set(match[3], { mode: match[1], oid: match[2] });
    }
    if (indexed.size !== committed.size) throw new Error("Interrupted Git index does not match HEAD tree.");
    const readBlob = (filename) => {
      const segments = filename.split("/");
      if (!segments.length || segments.some((part) => !part || part === "." || part === ".." || /^\.git$/i.test(part))) {
        throw new Error("Interrupted Git contains an unsafe file path.");
      }
      let location = vault;
      for (const segment of segments.slice(0, -1)) {
        location = path6.join(location, segment);
        const parent = fs9.lstatSync(location);
        if (!parent.isDirectory() || parent.isSymbolicLink()) throw new Error("Vault directory changed during verification.");
      }
      const absolute = path6.join(location, segments[segments.length - 1]);
      const stat2 = fs9.lstatSync(absolute);
      if (stat2.isSymbolicLink()) {
        const data = fs9.readlinkSync(absolute, { encoding: "buffer" });
        const h = crypto2.createHash(algorithm).update(`blob ${data.length}\0`).update(data).digest("hex");
        return { mode: "120000", oid: h };
      }
      if (!stat2.isFile() || stat2.isSymbolicLink()) throw new Error("Vault file is missing or changed.");
      const fd = fs9.openSync(absolute, fs9.constants.O_RDONLY | (fs9.constants.O_NOFOLLOW || 0));
      try {
        const current = fs9.fstatSync(fd);
        if (!current.isFile() || current.ino !== stat2.ino || current.size !== stat2.size) {
          throw new Error("Vault file changed during verification.");
        }
        const h = crypto2.createHash(algorithm);
        h.update(`blob ${current.size}\0`);
        const buffer = Buffer.allocUnsafe(128 * 1024);
        for (; ; ) {
          const count = fs9.readSync(fd, buffer, 0, buffer.length, null);
          if (!count) break;
          h.update(buffer.subarray(0, count));
        }
        const later = fs9.fstatSync(fd);
        if (later.size !== current.size || later.mtimeMs !== current.mtimeMs) {
          throw new Error("Vault file changed during verification.");
        }
        return { mode: current.mode & 73 ? "100755" : "100644", oid: h.digest("hex") };
      } finally {
        fs9.closeSync(fd);
      }
    };
    for (const [filename, entry] of committed) {
      const staged = indexed.get(filename);
      if (!staged || staged.mode !== entry.mode || staged.oid !== entry.oid) {
        throw new Error("Interrupted Git index content differs from HEAD tree.");
      }
      const disk = readBlob(filename);
      if (disk.mode !== entry.mode || disk.oid !== entry.oid) {
        throw new Error(`Vault content changed since baseline preparation: ${filename}`);
      }
    }
    await readGit(["fsck", "--connectivity-only", "--no-reflogs", "--no-progress"]);
    if ((await readGit(["remote"])).trim()) {
      throw new Error("Interrupted repository has a configured remote. Refusing to clear import guards.");
    }
    assertNoUnsavedMarkdownViews(this.plugin.app, vault);
    if (this.inspectInterruptedRemoteImport().state !== "journaled") {
      throw new Error("Import journal changed during recovery verification.");
    }
    const inner = path6.join(vault, ".git", "vvc-import-pending");
    try {
      const marker = fs9.lstatSync(inner);
      if (marker.isFile() && !marker.isSymbolicLink()) fs9.unlinkSync(inner);
    } catch (error) {
      if (errorCode(error) !== "ENOENT") throw error;
    }
    fs9.unlinkSync(path6.join(vault, ".vvc-remote-import-pending"));
  }
  assertImportComplete() {
    if (fs9.readdirSync(this.vaultPath).includes(".vvc-remote-import-pending")) {
      throw new Error("Interrupted remote initialization detected. Git operations are paused to protect this Vault. Inspect the pending import and recover it before continuing; do not delete .git automatically.");
    }
    const gitDir = this.gitDirPath();
    try {
      const info = fs9.lstatSync(gitDir);
      if (!info.isDirectory() || info.isSymbolicLink()) return;
      if (fs9.existsSync(path6.join(gitDir, "vvc-import-pending"))) {
        throw new Error("Interrupted remote initialization detected. Git operations are paused to protect this Vault. Inspect the pending import and recover it before continuing; do not delete .git automatically.");
      }
    } catch (error) {
      if (errorCode(error) === "ENOENT") return;
      throw error;
    }
  }
  hasLocalRepository() {
    try {
      return fs9.existsSync(this.gitDirPath()) || fs9.readdirSync(this.vaultPath).includes(".vvc-remote-import-pending");
    } catch {
      return false;
    }
  }
  invalidateDetection() {
    this.detection = null;
  }
  classifyGitFailure(message, errorCode2) {
    const text = String(message || "");
    if (errorCode2 === "ENOENT" || /not found|cannot find|no such file or directory/i.test(text)) return "not_found";
    if (/xcode license|license agreements|xcodebuild\s+-license|agree to the xcode/i.test(text)) return "xcode_license";
    if (/invalid active developer path|command line developer tools|xcode-select\s+--install|requires.*developer tools|xcrun:\s*error/i.test(text)) return "command_line_tools";
    if (errorCode2 === "EACCES" || /permission denied|operation not permitted/i.test(text)) return "permission";
    return "other";
  }
  githubDesktopGitCandidates(localAppData) {
    if (!localAppData) return [];
    const desktopRoot = path6.join(localAppData, "GitHubDesktop");
    try {
      if (!fs9.existsSync(desktopRoot)) return [];
      return fs9.readdirSync(desktopRoot, { withFileTypes: true }).filter((entry) => entry.isDirectory() && entry.name.startsWith("app-")).map((entry) => entry.name).sort((a, b) => b.localeCompare(a, void 0, { numeric: true, sensitivity: "base" })).map((name2) => path6.join(desktopRoot, name2, "resources", "app", "git", "cmd", "git.exe")).filter((candidate) => fs9.existsSync(candidate));
    } catch {
      return [];
    }
  }
  autoCandidates() {
    const candidates2 = [];
    const remembered = (this.plugin.settings.lastDetectedGitPath || "").trim();
    if (remembered) candidates2.push(remembered);
    if (process.platform === "darwin") {
      candidates2.push(
        "/opt/homebrew/bin/git",
        "/usr/local/bin/git",
        "/opt/local/bin/git",
        "git",
        "/usr/bin/git"
      );
    } else if (process.platform === "win32") {
      candidates2.push("git");
      const programFiles = process.env?.ProgramFiles || "C:\\Program Files";
      const programFilesX86 = process.env?.["ProgramFiles(x86)"] || "";
      const localAppData = process.env?.LOCALAPPDATA || "";
      candidates2.push(
        path6.join(programFiles, "Git", "cmd", "git.exe"),
        path6.join(programFiles, "Git", "bin", "git.exe")
      );
      if (programFilesX86) {
        candidates2.push(
          path6.join(programFilesX86, "Git", "cmd", "git.exe"),
          path6.join(programFilesX86, "Git", "bin", "git.exe")
        );
      }
      if (localAppData) {
        candidates2.push(
          path6.join(localAppData, "Programs", "Git", "cmd", "git.exe"),
          path6.join(localAppData, "Programs", "Git", "bin", "git.exe")
        );
        candidates2.push(...this.githubDesktopGitCandidates(localAppData));
      }
    } else {
      candidates2.push("git", "/usr/local/bin/git", "/usr/bin/git");
    }
    const seen = /* @__PURE__ */ new Set();
    return candidates2.filter((candidate) => {
      const key2 = process.platform === "win32" ? candidate.toLowerCase() : candidate;
      if (seen.has(key2)) return false;
      seen.add(key2);
      return true;
    });
  }
  async resolveExecutablePath(executable) {
    if (path6.isAbsolute(executable)) return executable;
    const locator = process.platform === "win32" ? "where.exe" : "/usr/bin/which";
    return await new Promise((resolve2) => {
      (0, import_child_process2.execFile)(locator, [executable], { encoding: "utf8", windowsHide: true }, (error, stdout) => {
        if (error || !stdout) {
          resolve2(executable);
          return;
        }
        const first = stdout.split(/\r?\n/).map((line) => line.trim()).find(Boolean);
        resolve2(first || executable);
      });
    });
  }
  async testExecutable(executable) {
    const attempt = await new Promise((resolve2) => {
      (0, import_child_process2.execFile)(
        executable,
        ["--version"],
        {
          cwd: this.vaultPath,
          windowsHide: true,
          encoding: "utf8",
          maxBuffer: 1024 * 1024
        },
        (error, stdout, stderr) => {
          if (!error) {
            resolve2({
              executable,
              resolvedPath: executable,
              version: (stdout || "").trim(),
              ok: true,
              kind: "none",
              message: ""
            });
            return;
          }
          const message = (stderr || stdout || error.message || `Unable to run ${executable}`).trim();
          resolve2({
            executable,
            resolvedPath: executable,
            version: "",
            ok: false,
            kind: this.classifyGitFailure(message, error.code),
            message
          });
        }
      );
    });
    if (attempt.ok) attempt.resolvedPath = await this.resolveExecutablePath(executable);
    return attempt;
  }
  async detectGit(force = false) {
    if (!force && this.detection) return this.detection;
    const mode = this.plugin.settings.gitMode || "auto";
    const custom = this.plugin.settings.gitExecutable.trim();
    const candidates2 = mode === "custom" ? custom ? [custom] : [] : this.autoCandidates();
    const attempts = [];
    if (!candidates2.length) {
      this.detection = {
        available: false,
        mode,
        executable: "",
        resolvedPath: "",
        version: "",
        kind: "not_found",
        message: mode === "custom" ? "No custom Git executable has been configured." : "No Git executable candidates are available.",
        attempts
      };
      return this.detection;
    }
    for (const executable of candidates2) {
      const attempt = await this.testExecutable(executable);
      attempts.push(attempt);
      if (attempt.ok) {
        this.detection = {
          available: true,
          mode,
          executable: attempt.executable,
          resolvedPath: attempt.resolvedPath,
          version: attempt.version,
          kind: "none",
          message: "",
          attempts
        };
        if (mode === "auto" && attempt.resolvedPath) {
          void this.plugin.rememberDetectedGitPath(attempt.resolvedPath);
        }
        return this.detection;
      }
    }
    const preferredFailure = attempts.find((attempt) => attempt.kind === "xcode_license") || attempts.find((attempt) => attempt.kind === "command_line_tools") || attempts.find((attempt) => attempt.kind === "permission") || attempts.find((attempt) => attempt.kind !== "not_found") || attempts[0];
    this.detection = {
      available: false,
      mode,
      executable: preferredFailure?.executable || "",
      resolvedPath: preferredFailure?.resolvedPath || "",
      version: "",
      kind: preferredFailure?.kind || "not_found",
      message: preferredFailure?.message || "No usable Git installation was found.",
      attempts
    };
    return this.detection;
  }
  async effectiveExecutable() {
    const environment = await this.detectGit();
    if (!environment.available || !environment.executable) {
      throw new Error(environment.message || "Git is unavailable.");
    }
    return environment.executable;
  }
  async run(args, allowedExitCodes = [0], cwd, alternateIndex) {
    const argv = commandArguments(args);
    this.assertImportComplete();
    const executable = await this.effectiveExecutable();
    return await new Promise((resolve2, reject2) => {
      (0, import_child_process2.execFile)(
        executable,
        argv,
        {
          cwd: cwd || this.vaultPath,
          ...alternateIndex ? { env: { ...process.env, GIT_INDEX_FILE: alternateIndex } } : {},
          windowsHide: true,
          encoding: "utf8",
          maxBuffer: 20 * 1024 * 1024
        },
        (error, stdout, stderr) => {
          const code = typeof error?.code === "number" ? error.code : error ? -1 : 0;
          if (error && !allowedExitCodes.includes(code)) {
            if (error.code === "ENOENT") {
              this.invalidateDetection();
              reject2(new Error(`Git executable not found: ${executable}`));
              return;
            }
            const message = (stderr || stdout || error.message || "Git command failed").trim();
            reject2(new Error(message));
            return;
          }
          resolve2({ stdout: stdout || "", stderr: stderr || "", code });
        }
      );
    });
  }
  async runBuffer(args, allowedExitCodes = [0], cwd) {
    const argv = commandArguments(args);
    this.assertImportComplete();
    const executable = await this.effectiveExecutable();
    return await new Promise((resolve2, reject2) => {
      (0, import_child_process2.execFile)(
        executable,
        argv,
        {
          cwd: cwd || this.vaultPath,
          windowsHide: true,
          encoding: null,
          maxBuffer: 50 * 1024 * 1024
        },
        (error, stdout, stderr) => {
          const code = typeof error?.code === "number" ? error.code : error ? -1 : 0;
          if (error && !allowedExitCodes.includes(code)) {
            if (error.code === "ENOENT") {
              this.invalidateDetection();
              reject2(new Error(`Git executable not found: ${executable}`));
              return;
            }
            const message = (stderr?.toString("utf8") || stdout?.toString("utf8") || error.message || "Git command failed").trim();
            reject2(new Error(message));
            return;
          }
          resolve2({ stdout: stdout || Buffer.alloc(0), stderr: stderr?.toString("utf8") || "", code });
        }
      );
    });
  }
  isRemoteImportInProgress() {
    return this.remoteImportInProgress;
  }
  cancelNetwork() {
    this.networkAbort?.abort();
  }
  isNetworkBusy() {
    return this.networkAbort !== null;
  }
  async runNetwork(args) {
    const argv = commandArguments(args);
    this.assertImportComplete();
    if (this.networkAbort) throw new Error("Another remote Git operation is in progress.");
    const executable = await this.effectiveExecutable();
    const controller = new AbortController();
    this.networkAbort = controller;
    try {
      return await new Promise((resolve2, reject2) => {
        (0, import_child_process2.execFile)(executable, argv, {
          cwd: this.vaultPath,
          windowsHide: true,
          encoding: "utf8",
          maxBuffer: 4 * 1024 * 1024,
          // Leave time to complete a browser-based credential helper sign-in.
          timeout: 3e5,
          signal: controller.signal,
          env: {
            ...process.env,
            // GCM may use its GUI/browser; never wait for an invisible TTY
            // username/password prompt from ordinary Git.
            GIT_TERMINAL_PROMPT: "0",
            GCM_INTERACTIVE: "auto"
          }
        }, (error, stdout, stderr) => {
          if (error) {
            const details = `${stdout || ""}
${stderr || ""}
${error.message || ""}`.toLowerCase();
            if (controller.signal.aborted) reject2(new Error("Remote Git operation cancelled."));
            else if (error.killed || error.code === "ETIMEDOUT") reject2(new Error(args[0] === "push" ? "Push timed out. The server may already have accepted it. Fetch and verify the remote state before retrying." : "Remote Git operation timed out."));
            else if (/authentication (?:was )?cancelled|authentication (?:was )?canceled|user cancelled|user canceled/.test(details)) {
              reject2(new Error("Git authentication was cancelled. The operation was not automatically retried."));
            } else if (/authentication failed|could not read username|could not read password|permission denied \(publickey\)|authentication required|invalid credentials|terminal prompts disabled|credential-manager.*not a git command|credential helper.*not found|fatal: could not read/.test(details)) {
              reject2(new RemoteGitAuthenticationError(/publickey|ssh_askpass|ssh-askpass/.test(details) ? "ssh" : "https"));
            } else if (/403|permission denied to|write access to repository not granted|insufficient permission|not authorized to push|requested url returned error: 403/.test(details)) {
              reject2(new Error("The remote account does not have permission for this operation. Check repository access and your Git account."));
            } else if (/repository not found|not a git repository|remote: not found|does not appear to be a git repository/.test(details)) {
              reject2(new Error("Remote repository not found or access was denied. Check its URL and your account's repository access."));
            } else if (/non-fast-forward|fetch first|rejected|failed to push some refs/.test(details)) {
              reject2(new Error("Remote rejected the push. Fetch to inspect upstream changes; no force push was attempted."));
            } else if (/could not resolve host|network is unreachable|connection refused|unable to access|timed out/.test(details)) {
              reject2(new Error("Cannot reach the remote Git server. Check your connection and repository address."));
            } else reject2(new Error(args[0] === "push" ? "Push result is uncertain. Fetch and verify the remote state before retrying." : "Remote Git operation failed. Check the remote URL, permissions and system Git authentication."));
            return;
          }
          resolve2({ stdout: stdout || "", stderr: stderr || "", code: 0 });
        });
      });
    } finally {
      if (this.networkAbort === controller) this.networkAbort = null;
    }
  }
  validateRemoteUrl(value) {
    const url = value.trim();
    if (!url || url.length > 2048 || hasControl(url) || /\s/.test(url) || url.startsWith("-")) {
      throw new Error("Enter a valid HTTPS or SSH repository URL.");
    }
    if (/^[A-Za-z][A-Za-z0-9+.-]*:\/\//.test(url)) {
      let parsed;
      try {
        parsed = new URL(url);
      } catch {
        throw new Error("Invalid remote repository URL.");
      }
      if (!["https:", "ssh:"].includes(parsed.protocol) || !parsed.hostname || parsed.password || parsed.search || parsed.hash) {
        throw new Error("Only HTTPS and SSH repository URLs without embedded credentials are supported.");
      }
      if (parsed.username && parsed.protocol === "https:") {
        throw new Error("Do not include credentials in the remote URL. Use system Git authentication.");
      }
      return url;
    }
    if (!/^[\w.-]+@[A-Za-z0-9][A-Za-z0-9.-]*:[^\s:][^\s]*$/.test(url)) {
      throw new Error("Use an HTTPS or SSH Git repository URL.");
    }
    return url;
  }
  // GitHub CLI uses its own login, separate from Git's credential helper.
  // Look in the common GUI-app locations because Obsidian's PATH can be
  // different from the user's terminal PATH on macOS.
  githubExecutable() {
    const name2 = process.platform === "win32" ? "gh.exe" : "gh";
    const directories = [
      ...(process.env.PATH || "").split(path6.delimiter).filter(Boolean),
      ...process.platform === "darwin" ? ["/opt/homebrew/bin", "/usr/local/bin"] : []
    ];
    for (const directory of directories) {
      const candidate = path6.join(directory, name2);
      try {
        if (fs9.statSync(candidate).isFile()) return candidate;
      } catch {
      }
    }
    throw new Error("GitHub CLI (gh) is not installed. Install it and run gh auth login, then try again.");
  }
  async githubCli(args) {
    const argv = commandArguments(args);
    const executable = this.githubExecutable();
    return await new Promise((resolve2, reject2) => {
      (0, import_child_process2.execFile)(executable, argv, {
        cwd: this.vaultPath,
        encoding: "utf8",
        windowsHide: true,
        maxBuffer: 256 * 1024,
        timeout: 45e3,
        env: {
          ...process.env,
          GH_PROMPT_DISABLED: "1",
          GH_NO_UPDATE_NOTIFIER: "1",
          GIT_TERMINAL_PROMPT: "0"
        }
      }, (error, stdout, stderr) => {
        if (!error) {
          resolve2(stdout || "");
          return;
        }
        const diagnostic = `${stderr || ""}
${error.message || ""}`.toLowerCase();
        if (error.killed || error.code === "ETIMEDOUT") {
          reject2(new Error("GitHub did not respond in time. Check GitHub before retrying repository creation."));
        } else if (/authentication|not logged|gh auth login|no oauth token|http 401/.test(diagnostic)) {
          reject2(new Error("GitHub CLI is not signed in. Run gh auth login, then try again."));
        } else if (/http 422|already exists|name already/.test(diagnostic)) {
          reject2(new Error("This GitHub repository name is unavailable. Choose another name, or connect the existing repository."));
        } else if (/http 403|forbidden|permission|resource not accessible/.test(diagnostic)) {
          reject2(new Error("Your GitHub login does not have permission to create this repository. Check your account permissions."));
        } else {
          reject2(new Error("GitHub repository creation could not be confirmed. Check your GitHub account before trying Create again."));
        }
      });
    });
  }
  async createGithubRepository(name2, visibility) {
    const repository = name2.trim();
    if (!/^[A-Za-z0-9][A-Za-z0-9_.-]{0,99}$/.test(repository)) {
      throw new Error("Enter a repository name (1\u2013100 characters: letters, numbers, '.', '_' or '-').");
    }
    if (visibility !== "private" && visibility !== "public") throw new Error("Invalid repository visibility.");
    if (!this.hasLocalRepository()) throw new Error("Initialize the local repository first.");
    this.assertImportComplete();
    if (this.githubCreationInProgress || this.isNetworkBusy()) throw new Error("Another remote operation is in progress.");
    if ((await this.remoteSummary()).configured) throw new Error("Disconnect the existing origin before creating a new remote repository.");
    this.githubCreationInProgress = true;
    let createdUrl;
    try {
      await this.githubCli(["auth", "status", "--hostname", "github.com"]);
      const output = await this.githubCli([
        "api",
        "--hostname",
        "github.com",
        "--method",
        "POST",
        "/user/repos",
        "--raw-field",
        `name=${repository}`,
        "--field",
        `private=${visibility === "private"}`,
        "--field",
        "auto_init=false",
        "--jq",
        "{name: .name, clone_url: .clone_url, private: .private}"
      ]);
      let response;
      try {
        response = parseRecord(output);
      } catch {
      }
      const cloneUrl = response?.clone_url;
      const match = typeof cloneUrl === "string" ? /^https:\/\/github\.com\/([A-Za-z0-9-]+)\/([A-Za-z0-9_.-]+)\.git$/.exec(cloneUrl) : null;
      if (typeof cloneUrl !== "string" || !match || match[2].toLowerCase() !== repository.toLowerCase() || typeof response?.name !== "string" || response.name.toLowerCase() !== repository.toLowerCase() || response?.private !== (visibility === "private")) {
        throw new Error("GitHub may have created the repository, but its response could not be verified. Check GitHub and use Connect existing repository; do not create it again.");
      }
      createdUrl = this.validateRemoteUrl(cloneUrl);
    } finally {
      this.githubCreationInProgress = false;
    }
    try {
      await this.connectRemote(createdUrl);
      return { url: createdUrl, connected: true };
    } catch {
      try {
        const current = await this.remoteSummary();
        if (current.configured && current.displayUrl === createdUrl) {
          return { url: createdUrl, connected: true };
        }
      } catch {
      }
      return {
        url: createdUrl,
        connected: false,
        warning: "Repository created on GitHub, but origin could not be connected. Use Connect existing repository with this URL; do not create it again."
      };
    }
  }
  async connectRemote(url) {
    const validated = this.validateRemoteUrl(url);
    if (this.isNetworkBusy()) throw new Error("Cancel the running remote operation first.");
    if (!this.hasLocalRepository()) throw new Error("Initialize the local repository first.");
    const existing = (await this.run(["remote"])).stdout.split(/\r?\n/).map((s) => s.trim());
    if (existing.includes("origin")) throw new Error("A remote named origin is already configured. Disconnect it before connecting another.");
    await this.run(["remote", "add", "origin", validated]);
    await this.run(["config", "--local", "vvc.remoteEverConfigured", "true"]);
    await this.run(["config", "--local", "vvc.lastFetchedAt", "0"]);
  }
  async updateRemoteUrl(url) {
    const validated = this.validateRemoteUrl(url);
    if (this.isNetworkBusy()) throw new Error("Cancel the running remote operation first.");
    if (!(await this.remoteSummary()).configured) throw new Error("No origin remote is configured.");
    await this.run(["remote", "set-url", "origin", validated]);
    await this.run(["config", "--local", "vvc.remoteEverConfigured", "true"]);
    await this.run(["config", "--local", "vvc.lastFetchedAt", "0"]);
  }
  async disconnectRemote() {
    if (this.isNetworkBusy()) throw new Error("Cancel the running remote operation first.");
    if ((await this.run(["remote"])).stdout.split(/\r?\n/).includes("origin")) {
      await this.run(["config", "--local", "vvc.remoteEverConfigured", "true"]);
      await this.run(["remote", "remove", "origin"]);
      await this.run(["config", "--local", "vvc.lastFetchedAt", "0"]);
    }
  }
  async remoteSummary() {
    const empty = {
      configured: false,
      remote: "",
      displayUrl: "",
      upstream: "",
      ahead: null,
      behind: null,
      lastFetchedAt: null
    };
    if (!this.hasLocalRepository()) return empty;
    const names = (await this.run(["remote"])).stdout.split(/\r?\n/).map((s) => s.trim());
    if (!names.includes("origin")) return empty;
    const rawUrl = (await this.run(["remote", "get-url", "origin"])).stdout.trim();
    const displayUrl = rawUrl.replace(/^([a-z][a-z+.-]*:\/\/)[^@/]+@/i, "$1").split(/[?#]/, 1)[0];
    const upstreamResult = await this.run([
      "rev-parse",
      "--abbrev-ref",
      "--symbolic-full-name",
      "@{upstream}"
    ], [0, 128]);
    const upstream = upstreamResult.code === 0 ? upstreamResult.stdout.trim() : "";
    let ahead = null;
    let behind = null;
    if (upstream) {
      const count = await this.run(["rev-list", "--left-right", "--count", "HEAD...@{upstream}"], [0, 128]);
      if (count.code === 0) {
        const [a, b] = count.stdout.trim().split(/\s+/).map(Number);
        if (Number.isFinite(a) && Number.isFinite(b)) {
          ahead = a;
          behind = b;
        }
      }
    }
    const fetched = await this.run(["config", "--local", "--get", "vvc.lastFetchedAt"], [0, 1]);
    const timestamp = Number(fetched.stdout.trim());
    const lastFetchedAt = fetched.code === 0 && Number.isFinite(timestamp) && timestamp > 0 ? timestamp : null;
    return { configured: true, remote: "origin", displayUrl, upstream, ahead, behind, lastFetchedAt };
  }
  async fetchRemote() {
    if (!(await this.remoteSummary()).configured) throw new Error("Connect a remote repository first.");
    await this.runNetwork(["fetch", "--no-tags", "origin"]);
    await this.run(["config", "--local", "vvc.lastFetchedAt", String(Date.now())]);
  }
  async pushRemote(expectedBranch) {
    if (!(await this.remoteSummary()).configured) throw new Error("Connect a remote repository first.");
    const branch = await this.currentBranch();
    if (!branch || branch === "(detached)" || branch !== expectedBranch) {
      throw new Error("Current branch changed. Refresh before pushing.");
    }
    await this.run(["config", "--local", "vvc.remoteEverConfigured", "true"]);
    await this.runNetwork(["push", "--porcelain", "--set-upstream", "origin", `HEAD:refs/heads/${branch}`]);
  }
  async gitVersion(force = false) {
    const environment = await this.detectGit(force);
    if (!environment.available) throw new Error(environment.message || "Git is unavailable.");
    return environment.version;
  }
  // P1.0 read-only boundary for a checkout-free clone in an isolated staging
  // directory. It must not be used as authorization to write a Vault: another
  // full preflight is required immediately before the eventual P1.2 install.
  async inspectStagedRemoteImport(stagingDirectory) {
    if (this.hasLocalRepository()) throw new Error("The Vault already has a Git repository.");
    const stagedGit = path6.join(stagingDirectory, ".git");
    if (!fs9.lstatSync(stagedGit).isDirectory()) throw new Error("Staged Git repository must use a normal .git directory.");
    const branch = (await this.run(["symbolic-ref", "--quiet", "--short", "HEAD"], [0], stagingDirectory)).stdout.trim();
    if (!branch || branch.startsWith("-")) throw new Error("Source repository has no usable default branch.");
    const head = (await this.run(["rev-parse", "--verify", "HEAD^{commit}"], [0], stagingDirectory)).stdout.trim();
    if (!/^[0-9a-f]{40,64}$/.test(head)) throw new Error("Source repository has no complete HEAD commit.");
    const tree = (await this.run(["ls-tree", "--full-tree", "-rz", "-l", "HEAD"], [0], stagingDirectory)).stdout;
    const plan = inspectRemoteImportTree(this.vaultPath, tree, this.plugin.app.vault.configDir);
    const trackedIgnoreFiles = [...plan.importFiles, ...plan.existingFiles].filter((name2) => name2 === ".gitignore" || name2.endsWith("/.gitignore"));
    for (const ignoreName of trackedIgnoreFiles) {
      if (plan.existingFiles.includes(ignoreName)) {
        const source2 = (await this.runBuffer(["show", `HEAD:${ignoreName}`], [0], stagingDirectory)).stdout;
        const local = fs9.readFileSync(path6.join(this.vaultPath, ...ignoreName.split("/")));
        if (!local.equals(source2)) {
          throw new Error(`Local and source ${ignoreName} differ; cannot safely merge their Ignore rules.`);
        }
      } else if (ignoreName !== ".gitignore") {
        throw new Error(`Remote-only nested Ignore file must be imported safely before baseline planning: ${ignoreName}`);
      }
    }
    const trackedAttributes = [...plan.importFiles, ...plan.existingFiles].filter((name2) => name2 === ".gitattributes" || name2.endsWith("/.gitattributes"));
    for (const name2 of trackedAttributes) {
      const blob = (await this.runBuffer(["show", `HEAD:${name2}`], [0], stagingDirectory)).stdout;
      assertSupportedAttributeFile(name2, blob);
      if (plan.existingFiles.includes(name2)) {
        const local = fs9.readFileSync(path6.join(this.vaultPath, ...name2.split("/")));
        if (!local.equals(blob)) throw new Error(`Local and source ${name2} differ; refusing ambiguous Git attributes.`);
      }
    }
    for (const name2 of plan.localOnlyFiles.filter((name3) => name3 === ".gitattributes" || name3.endsWith("/.gitattributes"))) {
      assertSupportedAttributeFile(name2, fs9.readFileSync(checkedVaultFilePath(this.vaultPath, name2)));
    }
    await this.run(["read-tree", "HEAD"], [0], stagingDirectory);
    const attributePaths = [...plan.importFiles, ...plan.existingFiles, ...plan.localOnlyFiles];
    await this.assertSupportedWorkingAttributes(attributePaths, stagingDirectory, void 0, true);
    await this.assertSupportedWorkingAttributes(attributePaths, stagingDirectory, this.vaultPath);
    const newLinks = plan.importFiles.filter((name2) => plan.symlinkFiles.includes(name2));
    if (newLinks.length && process.platform === "win32") {
      throw new Error("Importing Git symbolic links requires a filesystem with native symbolic link support.");
    }
    for (const name2 of newLinks) {
      if (name2 === ".gitignore" || name2.endsWith("/.gitignore") || name2 === ".gitattributes" || name2.endsWith("/.gitattributes")) {
        throw new Error(`Git Ignore/attributes must be regular files: ${name2}`);
      }
      const blob = (await this.runBuffer(["show", `HEAD:${name2}`], [0], stagingDirectory)).stdout;
      checkedRemoteSymlinkTarget(name2, blob, plan);
    }
    return { sourceHead: head, sourceBranch: branch, plan, pluginIgnoresObsidian: !plan.tracksObsidian };
  }
  // Build C -> D entirely inside the disposable checkout-free clone. Neither
  // this method nor its Git commands modify the live Vault. A production
  // installer must repeat preflight and check the file hashes before writing.
  async prepareRemoteBaseline(stage) {
    const { sourceHead, sourceBranch, plan } = await this.inspectStagedRemoteImport(stage);
    if (plan.trackedFileCount === 0) throw new Error("Source default branch contains no files.");
    const vault = this.vaultPath;
    const localHasIgnore = [...plan.existingFiles, ...plan.localOnlyFiles].includes(".gitignore");
    const remoteHasIgnore = [...plan.existingFiles, ...plan.importFiles].includes(".gitignore");
    const defaultIgnores = defaultIgnoresFor(plan.configDirs, plan.trackedConfigs);
    let sourceIgnore = "";
    if (remoteHasIgnore && !localHasIgnore) {
      const raw = (await this.runBuffer(["show", "HEAD:.gitignore"], [0], stage)).stdout;
      if (raw.length > 512 * 1024 || raw.includes(0)) throw new Error("Source .gitignore is too large or invalid.");
      sourceIgnore = raw.toString("utf8");
      if (!Buffer.from(sourceIgnore, "utf8").equals(raw)) throw new Error("Source .gitignore encoding is unsupported.");
    }
    const excludePath = path6.join(stage, ".git", "info", "exclude");
    fs9.mkdirSync(path6.dirname(excludePath), { recursive: true });
    fs9.writeFileSync(excludePath, defaultIgnores + "\n" + sourceIgnore);
    await this.run(["read-tree", "HEAD"], [0], stage);
    const others = (await this.run(["--work-tree", vault, "ls-files", "--others", "--exclude-standard", "-z"], [0], stage)).stdout.split("\0").filter(Boolean);
    const localOnly = new Set(plan.localOnlyFiles);
    if (others.some((name2) => !localOnly.has(name2))) {
      throw new Error("Vault changed during remote import preflight. Retry.");
    }
    const localSnapshot = [];
    const stageExistingFile = async (name2) => {
      const absolute = path6.join(vault, ...name2.split("/"));
      const info = fs9.lstatSync(absolute);
      if (!info.isFile() || info.isSymbolicLink()) throw new Error(`Vault file changed during import: ${name2}`);
      const hash2 = (await this.run(["hash-object", "-w", "--no-filters", "--", absolute], [0], stage)).stdout.trim();
      if (!/^[0-9a-f]{40,64}$/.test(hash2)) throw new Error("Failed to hash Vault content.");
      const mode = info.mode & 73 ? "100755" : "100644";
      await this.run(["update-index", "--add", "--cacheinfo", `${mode},${hash2},${name2}`], [0], stage);
      localSnapshot.push({ path: name2, objectId: hash2, mode });
    };
    for (const name2 of plan.existingFiles) await stageExistingFile(name2);
    for (const name2 of others) await stageExistingFile(name2);
    for (const name2 of plan.deferredObsidian) {
      await this.run(["update-index", "--force-remove", "--", name2], [0], stage);
    }
    let generatedGitignore = null;
    if (!remoteHasIgnore && !localHasIgnore) {
      generatedGitignore = defaultIgnores;
      const temp = path6.join(stage, "vvc-default-ignore.tmp");
      try {
        fs9.writeFileSync(temp, generatedGitignore, { flag: "wx" });
        const hash2 = (await this.run(["hash-object", "-w", "--no-filters", "--", temp], [0], stage)).stdout.trim();
        await this.run(["update-index", "--add", "--cacheinfo", `100644,${hash2},.gitignore`], [0], stage);
      } finally {
        if (fs9.existsSync(temp)) fs9.rmSync(temp, { force: true });
      }
    }
    const tree = (await this.run(["write-tree"], [0], stage)).stdout.trim();
    const originalTree = (await this.run(["rev-parse", "HEAD^{tree}"], [0], stage)).stdout.trim();
    const baselineCreated = tree !== originalTree;
    let preparedHead = sourceHead;
    if (baselineCreated) {
      const config = [];
      if (this.plugin.settings.identityMode === "vault") {
        const name3 = (this.plugin.settings.authorName || "").trim();
        const email2 = (this.plugin.settings.authorEmail || "").trim();
        if (name3 && email2) config.push("-c", `user.name=${name3}`, "-c", `user.email=${email2}`);
      }
      const name2 = (await this.run([...config, "config", "--get", "user.name"], [0, 1], stage)).stdout.trim();
      const email = (await this.run([...config, "config", "--get", "user.email"], [0, 1], stage)).stdout.trim();
      if (!name2 || !email) throw new Error("Set a Git author name and email before remote initialization.");
      preparedHead = (await this.run([
        ...config,
        "commit-tree",
        tree,
        "-p",
        sourceHead,
        "-m",
        "Initialize current Vault baseline",
        "--no-gpg-sign"
      ], [0], stage)).stdout.trim();
      await this.run(["update-ref", `refs/heads/${sourceBranch}`, preparedHead, sourceHead], [0], stage);
    }
    const refs = (await this.run([
      "for-each-ref",
      "--format=%(refname) %(objectname)",
      "refs/remotes/origin"
    ], [0], stage)).stdout;
    for (const line of refs.split("\n").filter(Boolean)) {
      const [ref, sha] = line.trim().split(" ");
      if (ref === "refs/remotes/origin/HEAD") continue;
      if (!ref.startsWith("refs/remotes/origin/") || !/^[0-9a-f]{40,64}$/.test(sha)) {
        throw new Error("Invalid source branch ref.");
      }
      await this.run(["update-ref", `refs/vvc/import/heads/${ref.slice("refs/remotes/origin/".length)}`, sha], [0], stage);
    }
    await this.run(["remote", "remove", "origin"], [0], stage);
    const finalHead = (await this.run(["rev-parse", "HEAD"], [0], stage)).stdout.trim();
    if (finalHead !== preparedHead) throw new Error("Prepared HEAD verification failed.");
    return {
      sourceHead,
      preparedHead,
      baselineCreated,
      plan,
      trackedLocalOnly: others,
      generatedGitignore,
      localSnapshot
    };
  }
  // Isolated/disposable-Vault integration path. A transaction marker is left
  // on ANY post-claim error; no existing Vault file may be removed or replaced.
  // Production UI remains gated on crash/recovery and live editor validation.
  async installPreparedRemoteBaseline(stage, prepared) {
    if (this.hasLocalRepository()) throw new Error("The Vault already contains Git metadata.");
    const vault = this.vaultPath;
    assertNoUnsavedMarkdownViews(this.plugin.app, vault);
    const hashAlgorithm = prepared.preparedHead.length === 64 ? "sha256" : "sha1";
    if (!/^[0-9a-f]{40,64}$/.test(prepared.preparedHead) || !/^[0-9a-f]{40,64}$/.test(prepared.sourceHead)) {
      throw new Error("Invalid prepared Git commit identity.");
    }
    const sourceTree = (await this.run([
      "ls-tree",
      "--full-tree",
      "-rz",
      "-l",
      prepared.sourceHead
    ], [0], stage)).stdout;
    const observedPlan = inspectRemoteImportTree(vault, sourceTree, this.plugin.app.vault.configDir);
    if (JSON.stringify(observedPlan) !== JSON.stringify(prepared.plan)) {
      throw new Error("Vault file paths changed after import planning. Retry.");
    }
    const indexEntries = /* @__PURE__ */ new Map();
    const indexed = (await this.run(["ls-files", "--stage", "-z"], [0], stage)).stdout;
    for (const record of indexed.split("\0").filter(Boolean)) {
      const match = /^(100644|100755|120000) ([0-9a-f]{40,64}) 0\t([^\0]+)$/.exec(record);
      if (!match || indexEntries.has(match[3])) throw new Error("Prepared Git index contains an unsupported entry.");
      indexEntries.set(match[3], { mode: match[1], objectId: match[2] });
    }
    const tree = (await this.run(["write-tree"], [0], stage)).stdout.trim();
    const committedTree = (await this.run(["rev-parse", `${prepared.preparedHead}^{tree}`], [0], stage)).stdout.trim();
    if (tree !== committedTree || (await this.run(["rev-parse", "HEAD"], [0], stage)).stdout.trim() !== prepared.preparedHead) {
      throw new Error("Prepared Git index and baseline commit disagree.");
    }
    if ((await this.run(["remote"], [0], stage)).stdout.trim()) {
      throw new Error("Imported source is still configured as a Push remote.");
    }
    const safeFile = (name2, exists, mode) => {
      const parts = name2.split("/");
      let current = vault;
      for (const part of parts.slice(0, -1)) {
        current = path6.join(current, part);
        if (fs9.existsSync(current)) {
          const info = fs9.lstatSync(current);
          if (!info.isDirectory() || info.isSymbolicLink()) throw new Error("Vault path changed during import.");
        } else if (exists) throw new Error("Existing Vault file directory disappeared.");
      }
      const absolute = path6.join(current, parts[parts.length - 1]);
      if (exists) {
        const info = fs9.lstatSync(absolute);
        if (mode === "120000" ? !info.isSymbolicLink() : !info.isFile() || info.isSymbolicLink()) {
          throw new Error("Vault file changed during import.");
        }
      } else if (fs9.existsSync(absolute) || fs9.readdirSync(current).includes(parts[parts.length - 1])) {
        throw new Error("A planned remote-only file now exists. Import will not overwrite it.");
      }
      return absolute;
    };
    const blobHash = (absolute, mode) => {
      const info = fs9.lstatSync(absolute);
      if (mode === "120000") {
        if (!info.isSymbolicLink()) throw new Error("Expected imported symbolic link is missing.");
        const data = fs9.readlinkSync(absolute, { encoding: "buffer" });
        return crypto2.createHash(hashAlgorithm).update(`blob ${data.length}\0`).update(data).digest("hex");
      }
      if (!info.isFile() || info.isSymbolicLink()) throw new Error("Unsupported file appeared during import.");
      const hash2 = crypto2.createHash(hashAlgorithm);
      hash2.update(`blob ${info.size}\0`);
      const fd = fs9.openSync(absolute, fs9.constants.O_RDONLY | (fs9.constants.O_NOFOLLOW || 0));
      try {
        const chunk = Buffer.allocUnsafe(1024 * 128);
        for (; ; ) {
          const count = fs9.readSync(fd, chunk, 0, chunk.length, null);
          if (count === 0) break;
          hash2.update(chunk.subarray(0, count));
        }
      } finally {
        fs9.closeSync(fd);
      }
      return hash2.digest("hex");
    };
    for (const entry of prepared.localSnapshot) {
      const file = safeFile(entry.path, true);
      const mode = fs9.lstatSync(file).mode & 73 ? "100755" : "100644";
      if (mode !== entry.mode || blobHash(file) !== entry.objectId || indexEntries.get(entry.path)?.objectId !== entry.objectId) {
        throw new Error(`A local Vault file was modified after baseline preparation: ${entry.path}`);
      }
    }
    const plannedNew = prepared.plan.importFiles.concat(
      prepared.generatedGitignore === null ? [] : [".gitignore"]
    );
    const linkTargets = /* @__PURE__ */ new Map();
    for (const file of plannedNew) {
      if (!indexEntries.has(file)) throw new Error("Prepared baseline is missing a planned remote file.");
      const indexed2 = indexEntries.get(file);
      if (indexed2.mode === "120000") {
        const blob = (await this.runBuffer(["cat-file", "blob", indexed2.objectId], [0], stage)).stdout;
        const digest2 = crypto2.createHash(hashAlgorithm).update(`blob ${blob.length}\0`).update(blob).digest("hex");
        if (digest2 !== indexed2.objectId || !prepared.plan.symlinkFiles.includes(file)) {
          throw new Error("Prepared symbolic link content differs from the remote Git tree.");
        }
        const link = checkedRemoteSymlinkTarget(file, blob, prepared.plan);
        const destination2 = indexEntries.get(link.resolved);
        if (!destination2 || !["100644", "100755"].includes(destination2.mode)) {
          throw new Error(`Cannot import symbolic link ${JSON.stringify(file)}: its target ${JSON.stringify(link.resolved)} is not a regular file in the final Git index.`);
        }
        linkTargets.set(file, link);
      }
      let current = vault;
      for (const segment of file.split("/").slice(0, -1)) {
        current = path6.join(current, segment);
        if (fs9.existsSync(current)) {
          const entry = fs9.lstatSync(current);
          if (!entry.isDirectory() || entry.isSymbolicLink()) {
            throw new Error("Remote path no longer resolves to a regular directory.");
          }
        }
      }
      if (fs9.existsSync(path6.join(vault, ...file.split("/")))) {
        throw new Error("Remote-only file was created by another process.");
      }
    }
    const executable = await this.effectiveExecutable();
    const journal = {
      version: 2,
      phase: "claiming-git-directory",
      expectedHead: prepared.preparedHead,
      expectedFiles: plannedNew.map((name2) => ({ path: name2, ...indexEntries.get(name2) }))
    };
    installStagedGitMetadata(vault, path6.join(stage, ".git"), void 0, journal);
    const ensureParent = (filename) => {
      let current = vault;
      for (const part of filename.split("/").slice(0, -1)) {
        current = path6.join(current, part);
        if (!fs9.existsSync(current)) fs9.mkdirSync(current);
        const info = fs9.lstatSync(current);
        if (!info.isDirectory() || info.isSymbolicLink()) throw new Error("A remote target directory was replaced during import.");
      }
    };
    const copyBlob = async (file, objectId, mode) => {
      ensureParent(file);
      const target = path6.join(vault, ...file.split("/"));
      const child = (0, import_child_process2.spawn)(executable, ["-C", stage, "cat-file", "blob", objectId], {
        windowsHide: true,
        stdio: ["ignore", "pipe", "ignore"],
        env: { ...process.env, GIT_TERMINAL_PROMPT: "0" }
      });
      const exited = new Promise((resolve2, reject2) => {
        child.once("error", reject2);
        child.once("close", (code) => resolve2(code));
      });
      try {
        const output = fs9.createWriteStream(target, { flags: "wx", mode: mode === "100755" ? 493 : 420 });
        const [, code] = await Promise.all([(0, import_promises.pipeline)(child.stdout, output), exited]);
        if (code !== 0) throw new Error("Git could not extract an imported file blob.");
        fs9.chmodSync(target, mode === "100755" ? 493 : 420);
      } catch (error) {
        child.kill();
        throw error;
      }
    };
    const writeOrder = plannedNew.filter((file) => !linkTargets.has(file)).concat(plannedNew.filter((file) => linkTargets.has(file)));
    for (const file of writeOrder) {
      const index = indexEntries.get(file);
      if (file === ".gitignore" && prepared.generatedGitignore !== null) {
        fs9.writeFileSync(path6.join(vault, file), prepared.generatedGitignore, { flag: "wx", mode: 420 });
      } else if (index.mode === "120000") {
        const link = linkTargets.get(file);
        const expectedTarget = indexEntries.get(link.resolved);
        const targetFile = safeFile(link.resolved, true, expectedTarget.mode);
        const targetMode = fs9.lstatSync(targetFile).mode & 73 ? "100755" : "100644";
        if (targetMode !== expectedTarget.mode) {
          throw new Error(`Cannot install symbolic link ${JSON.stringify(file)}: target ${JSON.stringify(link.resolved)} changed during import.`);
        }
        ensureParent(file);
        fs9.symlinkSync(link.target, path6.join(vault, ...file.split("/")));
      } else {
        await copyBlob(file, index.objectId, index.mode);
      }
    }
    for (const [name2, entry] of indexEntries) {
      const absolute = safeFile(name2, true, entry.mode);
      const info = fs9.lstatSync(absolute);
      const actualMode = info.isSymbolicLink() ? "120000" : info.mode & 73 ? "100755" : "100644";
      if (actualMode !== entry.mode || blobHash(absolute, entry.mode) !== entry.objectId) {
        throw new Error(`Installed Vault content does not match baseline Git index: ${name2}`);
      }
    }
    fs9.unlinkSync(path6.join(vault, ".git", "vvc-import-pending"));
    fs9.unlinkSync(path6.join(vault, ".vvc-remote-import-pending"));
  }
  summarizePreparedImport(prepared, sourceBranch) {
    const snapshot = JSON.stringify({
      sourceHead: prepared.sourceHead,
      sourceBranch,
      plan: prepared.plan,
      trackedLocalOnly: prepared.trackedLocalOnly,
      generatedGitignore: prepared.generatedGitignore,
      localSnapshot: prepared.localSnapshot
    });
    return {
      sourceHead: prepared.sourceHead,
      sourceBranch,
      plan: prepared.plan,
      pluginIgnoresObsidian: !prepared.plan.tracksObsidian,
      trackedLocalOnly: prepared.trackedLocalOnly,
      baselineCreated: prepared.baselineCreated,
      snapshotFingerprint: crypto2.createHash("sha256").update(snapshot).digest("hex")
    };
  }
  async withStagedRemote(url, action2) {
    const validated = this.validateRemoteUrl(url);
    if (this.hasLocalRepository()) throw new Error("A Git repository already exists in this Vault.");
    if (this.isNetworkBusy()) throw new Error("Another remote Git operation is in progress.");
    const folder = fs9.mkdtempSync(path6.join(os.tmpdir(), "vvc-remote-import-"));
    const stage = path6.join(folder, "source");
    try {
      await this.runNetwork(["clone", "--no-checkout", "--", validated, stage]);
      return await action2(stage);
    } finally {
      fs9.rmSync(folder, { recursive: true, force: true });
    }
  }
  /** Preview only; all Git objects and generated commits stay in disposable storage. */
  async previewRemoteImport(url) {
    if (this.remoteImportInProgress) throw new Error("Remote initialization is already running.");
    return this.withStagedRemote(url, async (stage) => {
      const { sourceBranch } = await this.inspectStagedRemoteImport(stage);
      const prepared = await this.prepareRemoteBaseline(stage);
      return this.summarizePreparedImport(prepared, sourceBranch);
    });
  }
  /**
   * Re-clone and recompute a complete snapshot after user confirmation.
   * Any change in source HEAD, Vault files, or effective Ignore decisions
   * invalidates the preview BEFORE installing Git metadata or other files.
   */
  async initializeFromRemote(url, approved, progress) {
    if (this.remoteImportInProgress) throw new Error("Remote initialization is already running.");
    this.remoteImportInProgress = true;
    try {
      progress?.("Rechecking remote and local files\u2026");
      await this.withStagedRemote(url, async (stage) => {
        const { sourceBranch } = await this.inspectStagedRemoteImport(stage);
        const prepared = await this.prepareRemoteBaseline(stage);
        const current = this.summarizePreparedImport(prepared, sourceBranch);
        if (current.snapshotFingerprint !== approved.snapshotFingerprint || current.sourceHead !== approved.sourceHead || current.sourceBranch !== approved.sourceBranch) {
          throw new Error("The source history or local Vault changed since preview. Review the updated import before confirming again.");
        }
        progress?.("Installing verified Git history\u2026");
        await this.installPreparedRemoteBaseline(stage, prepared);
      });
    } finally {
      this.remoteImportInProgress = false;
    }
  }
  async initRepository() {
    await this.run(["init", "--quiet"]);
    const probe = await this.run(["rev-parse", "--git-dir"], [0, 128]);
    if (probe.code !== 0 || !probe.stdout.trim()) {
      throw new Error("Git initialization completed without creating a usable repository. Check Vault folder permissions and try again.");
    }
    const gitignorePath = path6.join(this.vaultPath, ".gitignore");
    if (!fs9.existsSync(gitignorePath)) {
      fs9.writeFileSync(gitignorePath, defaultIgnoresFor(configFolders(this.vaultPath, this.plugin.app.vault.configDir)), "utf8");
    }
    await this.applyConfiguredIdentity();
  }
  async applyConfiguredIdentity() {
    if (!this.hasLocalRepository()) return;
    if (this.plugin.settings.identityMode !== "vault") return;
    const { authorName, authorEmail } = this.plugin.settings;
    if (authorName.trim()) await this.run(["config", "--local", "user.name", authorName.trim()]);
    if (authorEmail.trim()) await this.run(["config", "--local", "user.email", authorEmail.trim()]);
  }
  async getIdentity() {
    if (!this.hasLocalRepository()) return { name: "", email: "" };
    const name2 = await this.run(["config", "--get", "user.name"], [0, 1]);
    const email = await this.run(["config", "--get", "user.email"], [0, 1]);
    return { name: name2.stdout.trim(), email: email.stdout.trim() };
  }
  async setLocalIdentity(name2, email) {
    await this.run(["config", "--local", "user.name", name2.trim()]);
    await this.run(["config", "--local", "user.email", email.trim()]);
  }
  async attachmentGitStates() {
    this.assertImportComplete();
    if (!this.hasLocalRepository()) return () => {
      if (fs9.existsSync(this.gitDirPath())) throw new Error("Repository changed. Rescan attachments.");
      return "No repository";
    };
    const indexPath = (await this.run(["rev-parse", "--git-path", "index"])).stdout.trimEnd();
    const indexFile = path6.resolve(this.vaultPath, indexPath);
    const indexStamp = () => {
      try {
        const stat2 = fs9.lstatSync(indexFile);
        return [stat2.dev, stat2.ino, stat2.size, stat2.ctimeMs, stat2.mtimeMs].join(":");
      } catch (error) {
        if (errorCode(error) === "ENOENT") return "unborn";
        throw error;
      }
    };
    const baseline = indexStamp();
    const names = async (args) => {
      const result = await this.run(["--no-optional-locks", ...args]);
      return new Set(result.stdout.split("\0").filter(Boolean).map((name2) => name2.normalize("NFC")));
    };
    const [tracked, ignored, staged, modified] = await Promise.all([
      names(["ls-files", "--cached", "-z"]),
      names(["ls-files", "--others", "--ignored", "--exclude-standard", "-z"]),
      names(["diff", "--cached", "--name-only", "--no-ext-diff", "--no-renames", "-z"]),
      names(["diff-files", "--name-only", "--no-ext-diff", "--no-renames", "-z"])
    ]);
    return (name2) => {
      if (baseline !== indexStamp()) throw new Error("Git index changed. Rescan attachments.");
      const p = name2.normalize("NFC");
      return staged.has(p) ? "Staged" : modified.has(p) ? "Modified" : tracked.has(p) ? "Tracked" : ignored.has(p) ? "Ignored" : "Untracked";
    };
  }
  async status() {
    if (!this.hasLocalRepository()) return [];
    const result = await this.run([
      "-c",
      "core.quotepath=false",
      "status",
      "--porcelain=v2",
      "-z",
      "--untracked-files=all"
    ]);
    const records = result.stdout.split("\0");
    const entries = [];
    for (let i = 0; i < records.length; i++) {
      const record = records[i];
      if (!record) continue;
      if (record.startsWith("? ")) {
        entries.push({
          path: record.slice(2),
          indexCode: "?",
          workTreeCode: "?",
          staged: false,
          changed: true,
          isGitLink: false,
          gitLinkHeadChanged: false,
          gitLinkDirty: false,
          gitLinkUntracked: false
        });
        continue;
      }
      if (record.startsWith("1 ")) {
        const parsed = splitPorcelainFields(record, 8);
        if (!parsed) continue;
        const [, xy = "..", submoduleField = "N..."] = parsed.fields;
        const indexCode = statusCodeFromPorcelainV2(xy[0]);
        const workTreeCode = statusCodeFromPorcelainV2(xy[1]);
        const gitLink = gitLinkFlags(submoduleField);
        entries.push({
          path: parsed.rest,
          indexCode,
          workTreeCode,
          staged: indexCode !== " ",
          changed: workTreeCode !== " ",
          isGitLink: gitLink.isGitLink,
          gitLinkHeadChanged: gitLink.headChanged,
          gitLinkDirty: gitLink.dirty,
          gitLinkUntracked: gitLink.untracked
        });
        continue;
      }
      if (record.startsWith("2 ")) {
        const parsed = splitPorcelainFields(record, 9);
        if (!parsed) continue;
        const [, xy = "..", submoduleField = "N..."] = parsed.fields;
        const indexCode = statusCodeFromPorcelainV2(xy[0]);
        const workTreeCode = statusCodeFromPorcelainV2(xy[1]);
        const gitLink = gitLinkFlags(submoduleField);
        const originalPath = i + 1 < records.length ? records[++i] || "" : void 0;
        entries.push({
          path: parsed.rest,
          originalPath: originalPath || void 0,
          indexCode,
          workTreeCode,
          staged: indexCode !== " ",
          changed: workTreeCode !== " ",
          isGitLink: gitLink.isGitLink,
          gitLinkHeadChanged: gitLink.headChanged,
          gitLinkDirty: gitLink.dirty,
          gitLinkUntracked: gitLink.untracked
        });
        continue;
      }
      if (record.startsWith("u ")) {
        const parsed = splitPorcelainFields(record, 10);
        if (!parsed) continue;
        const [, xy = "UU", submoduleField = "N..."] = parsed.fields;
        const indexCode = statusCodeFromPorcelainV2(xy[0]);
        const workTreeCode = statusCodeFromPorcelainV2(xy[1]);
        const gitLink = gitLinkFlags(submoduleField);
        entries.push({
          path: parsed.rest,
          indexCode,
          workTreeCode,
          staged: indexCode !== " ",
          changed: workTreeCode !== " ",
          isGitLink: gitLink.isGitLink,
          gitLinkHeadChanged: gitLink.headChanged,
          gitLinkDirty: gitLink.dirty,
          gitLinkUntracked: gitLink.untracked
        });
      }
    }
    return entries;
  }
  async hasHead() {
    if (!this.hasLocalRepository()) return false;
    const result = await this.run(["rev-parse", "--verify", "HEAD"], [0, 128]);
    return result.code === 0;
  }
  async isClean() {
    const entries = await this.status();
    return entries.length === 0;
  }
  async fileHasChanges(filePath) {
    if (!this.hasLocalRepository()) return false;
    const result = await this.run([
      "-c",
      "core.quotepath=false",
      "status",
      "--porcelain=v1",
      "--",
      `:(literal)${filePath}`
    ]);
    return result.stdout.trim().length > 0;
  }
  async stageFile(filePath) {
    await this.run(["add", "--", `:(literal)${filePath}`]);
  }
  async inspectIgnoreFiles(filePaths) {
    if (!this.hasLocalRepository()) throw new Error("Initialize the local Git repository first.");
    this.assertImportComplete();
    if (!filePaths.length || filePaths.length > 256) throw new Error("Select 1\u2013256 files or folders.");
    const unique = [...new Set(filePaths)];
    const result = [];
    for (const filePath of unique) {
      exactGitIgnoreRule(filePath);
      const segments = filePath.split("/");
      if (segments.some((segment) => segment.toLowerCase() === ".git") || filePath === ".gitignore") {
        throw new Error(`Protected Vault or Git configuration cannot be ignored: ${filePath}`);
      }
      let current = this.vaultPath;
      let directory = false;
      for (let i = 0; i < segments.length; i++) {
        current = path6.join(current, segments[i]);
        const info = fs9.lstatSync(current);
        if (info.isSymbolicLink() || (i === segments.length - 1 ? !info.isFile() && !info.isDirectory() : !info.isDirectory())) {
          throw new Error(`Only regular files or directories inside the Vault can be ignored: ${filePath}`);
        }
        if (info.isDirectory() && fs9.existsSync(path6.join(current, ".git"))) {
          throw new Error(`This path belongs to a nested Git repository; manage its ignore rules inside that repository: ${filePath}`);
        }
        if (i === segments.length - 1) directory = info.isDirectory();
      }
      const literal2 = `:(literal)${filePath}${directory ? "/" : ""}`;
      const index = (await this.run(["ls-files", "--stage", "-z", "--", literal2])).stdout.split("\0").filter(Boolean);
      if (!directory && index.length > 1 || index.some((entry) => {
        const indexPath = entry.slice(entry.indexOf("	") + 1);
        return !/^100(?:644|755) [0-9a-f]{40,64} 0\t/.test(entry) || (directory ? !indexPath.startsWith(filePath + "/") : indexPath !== filePath);
      })) {
        throw new Error(`Path has an unsupported or conflicted Git index entry: ${filePath}`);
      }
      if (directory) {
        const rootIndex = (await this.run(["ls-files", "--stage", "-z", "--", `:(literal)${filePath}`])).stdout.split("\0").filter(Boolean);
        if (rootIndex.some((entry) => entry.slice(entry.indexOf("	") + 1) === filePath)) {
          throw new Error(`Directory conflicts with a tracked file in the Git index: ${filePath}`);
        }
      }
      const staged = (await this.run(["diff", "--cached", "--name-only", "-z", "--", literal2])).stdout;
      if (staged) throw new Error(`Resolve staged changes for ${filePath} before excluding it from Git.`);
      const ignored = (await this.run([
        "check-ignore",
        "--no-index",
        "-q",
        "--",
        directory ? filePath + "/" : filePath
      ], [0, 1])).code === 0;
      result.push({ path: filePath, tracked: index.length > 0, trackedFiles: index.length, ignored, directory });
    }
    return result.filter((entry) => !result.some((parent) => parent.directory && entry.path.startsWith(parent.path + "/")));
  }
  // Capture only the target Git index entries; never reset unrelated staged work.
  async ignoreIndexEntries(files) {
    const map = /* @__PURE__ */ new Map();
    if (!files.length) return map;
    const paths = files.map((file) => `:(literal)${file.path}${file.directory ? "/" : ""}`);
    const records = (await this.run(["ls-files", "--stage", "-z", "--", ...paths])).stdout.split("\0").filter(Boolean);
    for (const entry of records) {
      const match = /^(100644|100755) ([0-9a-f]{40,64}) 0\t(.+)$/s.exec(entry);
      if (!match || !files.some((file) => file.directory ? match[3].startsWith(file.path + "/") : match[3] === file.path)) {
        throw new Error("Selected paths have unexpected Git index entries; retry without changing the index.");
      }
      if (map.has(match[3])) throw new Error("Selected paths have duplicated Git index entries.");
      map.set(match[3], { mode: match[1], hash: match[2] });
    }
    return map;
  }
  sameIgnoreIndex(expected, actual, allowRemoved) {
    for (const [name2, value] of actual) {
      const original = expected.get(name2);
      if (!original || original.mode !== value.mode || original.hash !== value.hash) return false;
    }
    return allowRemoved || actual.size === expected.size;
  }
  async ignoreHead() {
    return await this.hasHead() ? (await this.run(["rev-parse", "HEAD"])).stdout.trim() : "";
  }
  async ignoreStageEntry() {
    const raw = (await this.run(["ls-files", "--stage", "-z", "--", ":(literal).gitignore"])).stdout;
    if (!raw) return null;
    const match = /^(100644|100755) ([0-9a-f]{40,64}) 0\t\.gitignore\0$/.exec(raw);
    if (!match) throw new Error("The staged .gitignore has an unsupported or conflicted entry.");
    return { mode: match[1], hash: match[2] };
  }
  sameIgnoreEntry(left, right) {
    return left?.mode === right?.mode && left?.hash === right?.hash && left === null === (right === null);
  }
  async ignoreStageText(entry) {
    if (!entry) return "";
    const bytes = (await this.runBuffer(["cat-file", "blob", entry.hash])).stdout;
    if (bytes.includes(0) || !Buffer.from(bytes.toString("utf8"), "utf8").equals(bytes)) {
      throw new Error("Staged .gitignore is not valid UTF-8 text.");
    }
    return bytes.toString("utf8");
  }
  // Construct an index blob from the STAGED content, never the worktree.
  // This cannot accidentally stage pre-existing user edits.
  async ignoreWriteStage(before, text) {
    if (!this.sameIgnoreEntry(before, await this.ignoreStageEntry())) {
      throw new Error("Staged .gitignore changed during Ignore; retry.");
    }
    const tmp = fs9.mkdtempSync(path6.join(os.tmpdir(), "vvc-ignore-"));
    const file = path6.join(tmp, "rules");
    try {
      fs9.writeFileSync(file, text, { flag: "wx", mode: 384 });
      const hash2 = (await this.run(["hash-object", "-w", "--", file])).stdout.trim();
      if (!/^[0-9a-f]{40,64}$/.test(hash2)) throw new Error("Invalid hash for staged ignore rules.");
      if (!this.sameIgnoreEntry(before, await this.ignoreStageEntry())) {
        throw new Error("Staged .gitignore changed during Ignore; retry.");
      }
      const after = { mode: before?.mode || "100644", hash: hash2 };
      try {
        await this.run(["update-index", "--add", "--cacheinfo", after.mode, after.hash, ".gitignore"]);
        if (!this.sameIgnoreEntry(after, await this.ignoreStageEntry())) {
          throw new Error("Could not verify staged ignore rules.");
        }
      } catch (error) {
        try {
          const current = await this.ignoreStageEntry();
          if (this.sameIgnoreEntry(current, after)) {
            await this.ignoreRestoreStage(after, before);
          } else if (!this.sameIgnoreEntry(current, before)) {
            throw new Error("Staged .gitignore was concurrently changed.");
          }
        } catch {
          throw new Error("Staging the ignore rule failed and the index could not be safely restored. Check .gitignore before retrying.");
        }
        throw error;
      }
      return after;
    } finally {
      try {
        fs9.unlinkSync(file);
      } catch {
      }
      try {
        fs9.rmdirSync(tmp);
      } catch {
      }
    }
  }
  async ignoreRestoreStage(after, before) {
    if (!this.sameIgnoreEntry(after, await this.ignoreStageEntry())) {
      throw new Error("Staged .gitignore changed; refusing to overwrite it.");
    }
    if (before) {
      await this.run(["update-index", "--add", "--cacheinfo", before.mode, before.hash, ".gitignore"]);
    } else {
      await this.run(["update-index", "--force-remove", "--", ".gitignore"]);
    }
    if (!this.sameIgnoreEntry(before, await this.ignoreStageEntry())) {
      throw new Error("Staged .gitignore could not be restored.");
    }
  }
  ignoreRestoreWorktree(before, after) {
    const dest = path6.join(this.vaultPath, ".gitignore");
    const stat2 = fs9.lstatSync(dest);
    if (!stat2.isFile() || stat2.isSymbolicLink() || !fs9.readFileSync(dest).equals(after)) {
      throw new Error(".gitignore has been changed by another operation.");
    }
    if (before === null) fs9.unlinkSync(dest);
    else fs9.writeFileSync(dest, before);
  }
  async ignoreRestoreTargets(files, snapshot) {
    const now = await this.ignoreIndexEntries(files);
    if (!this.sameIgnoreIndex(snapshot, now, true)) {
      throw new Error("Target Git index changed outside this Ignore operation.");
    }
    for (const [name2, original] of snapshot) {
      if (now.has(name2)) continue;
      await this.run(["update-index", "--add", "--cacheinfo", original.mode, original.hash, name2]);
    }
    if (!this.sameIgnoreIndex(snapshot, await this.ignoreIndexEntries(files), false)) {
      throw new Error("Could not verify restored target Git index.");
    }
  }
  async undoLastIgnore(id2) {
    if (this.ignoreInProgress || this.isNetworkBusy()) throw new Error("Another Git operation is in progress.");
    const undo = this.ignoreUndoStack[this.ignoreUndoStack.length - 1];
    if (!undo || undo.id !== id2) throw new Error("Only the most recent Ignore operation can be undone.");
    this.ignoreInProgress = true;
    try {
      if (await this.ignoreHead() !== undo.head) throw new Error("Git HEAD changed; Undo is no longer safe.");
      if (!this.sameIgnoreEntry(undo.stageAfter, await this.ignoreStageEntry())) {
        throw new Error("Staged .gitignore changed since Ignore; Undo cannot overwrite it.");
      }
      const dest = path6.join(this.vaultPath, ".gitignore");
      const stat2 = fs9.lstatSync(dest);
      if (!stat2.isFile() || stat2.isSymbolicLink() || !fs9.readFileSync(dest).equals(undo.workAfter)) {
        throw new Error(".gitignore changed since Ignore; Undo cannot overwrite it.");
      }
      if ((await this.ignoreIndexEntries(undo.files)).size !== 0) {
        throw new Error("Target Git index changed since Ignore; Undo cannot overwrite it.");
      }
      await this.ignoreRestoreTargets(undo.files, undo.targets);
      await this.ignoreRestoreStage(undo.stageAfter, undo.stageBefore);
      this.ignoreRestoreWorktree(undo.workBefore, undo.workAfter);
      this.ignoreUndoStack.pop();
    } finally {
      this.ignoreInProgress = false;
    }
  }
  async verifyManagedIgnoreRules() {
    if (!this.ignoreUndoStack.length) return;
    const head = await this.ignoreHead();
    const staged = (await this.ignoreStageText(await this.ignoreStageEntry())).split(/\r?\n/);
    for (const undo of this.ignoreUndoStack) {
      if (undo.head !== head) continue;
      for (const rule of undo.rules) {
        if (!staged.includes(rule)) {
          throw new Error("An Ignore from Git rule has been removed from staging. Review .gitignore before committing.");
        }
      }
    }
  }
  async ignoreFiles(filePaths) {
    if (this.ignoreInProgress || this.isNetworkBusy()) throw new Error("Another Git operation is in progress.");
    this.ignoreInProgress = true;
    try {
      const inspected = await this.inspectIgnoreFiles(filePaths);
      const actionable = inspected.filter((entry) => entry.tracked || !entry.ignored);
      if (!actionable.length) return { changed: 0, untracked: 0, alreadyIgnored: inspected.length, trackedFiles: 0 };
      const tracked = actionable.filter((entry) => entry.tracked);
      const originalIndex = await this.ignoreIndexEntries(tracked);
      if (originalIndex.size !== tracked.reduce((sum, item) => sum + item.trackedFiles, 0)) {
        throw new Error("The selected Git index changed during inspection. Retry.");
      }
      const head = await this.ignoreHead();
      const ignorePath = path6.join(this.vaultPath, ".gitignore");
      let before = null;
      try {
        const info = fs9.lstatSync(ignorePath);
        if (!info.isFile() || info.isSymbolicLink() || info.size > 1024 * 1024) {
          throw new Error("The Vault .gitignore is not a safe regular text file.");
        }
        before = fs9.readFileSync(ignorePath);
        if (before.includes(0) || !Buffer.from(before.toString("utf8"), "utf8").equals(before)) {
          throw new Error("The Vault .gitignore must be valid UTF-8 without NUL bytes.");
        }
      } catch (error) {
        if (errorCode(error) !== "ENOENT") throw error;
      }
      const stageBefore = await this.ignoreStageEntry();
      if (!stageBefore && await this.hasHead()) {
        const inHead = (await this.run(["ls-tree", "-z", "HEAD", "--", ".gitignore"])).stdout;
        if (inHead) throw new Error(".gitignore is staged for deletion. Resolve its staged deletion before Ignore.");
      }
      const stageOriginal = await this.ignoreStageText(stageBefore);
      const original = before === null ? "" : before.toString("utf8");
      const rules = [...new Set(actionable.map((entry) => exactGitIgnoreRule(entry.path, entry.directory)))];
      const append = (text) => {
        const newline = text.includes("\r\n") ? "\r\n" : "\n";
        const existing = new Set(text.split(/\r?\n/));
        const missing = rules.filter((rule) => !existing.has(rule));
        return text + (missing.length ? (text && !text.endsWith("\n") ? newline : "") + missing.join(newline) + newline : "");
      };
      const workAfter = Buffer.from(append(original), "utf8");
      const stageText = append(stageOriginal);
      let workChanged = false;
      let stageChanged = false;
      let stageAfter = null;
      let rmStarted = false;
      try {
        if (!workAfter.equals(before ?? Buffer.alloc(0))) {
          if (before === null) {
            fs9.writeFileSync(ignorePath, workAfter, { flag: "wx" });
          } else {
            if (!fs9.readFileSync(ignorePath).equals(before)) {
              throw new Error(".gitignore changed while Ignore was being prepared. Retry.");
            }
            fs9.appendFileSync(ignorePath, workAfter.subarray(before.length));
          }
          workChanged = true;
        }
        for (const entry of actionable) {
          const applied = await this.run([
            "check-ignore",
            "--no-index",
            "-q",
            "--",
            entry.directory ? entry.path + "/" : entry.path
          ], [0, 1]);
          if (applied.code !== 0) {
            throw new Error("An existing ignore rule overrides the selection: " + entry.path + ". No files were untracked.");
          }
        }
        if (stageText !== stageOriginal) {
          stageAfter = await this.ignoreWriteStage(stageBefore, stageText);
          stageChanged = true;
        } else stageAfter = stageBefore;
        if (tracked.length) {
          if (!this.sameIgnoreIndex(originalIndex, await this.ignoreIndexEntries(tracked), false)) {
            throw new Error("Selected Git index entries changed during Ignore. Retry.");
          }
          rmStarted = true;
          await this.run([
            "rm",
            "--cached",
            "-r",
            "-q",
            "--",
            ...tracked.map((entry) => ":(literal)" + entry.path + (entry.directory ? "/" : ""))
          ]);
          if ((await this.ignoreIndexEntries(tracked)).size) {
            throw new Error("Not all selected Git index entries were removed.");
          }
        }
      } catch (error) {
        let targetOK = true;
        let stageOK = !stageChanged;
        let workOK = !workChanged;
        try {
          if (rmStarted) await this.ignoreRestoreTargets(tracked, originalIndex);
        } catch {
          targetOK = false;
        }
        if (targetOK) {
          try {
            if (stageChanged) {
              await this.ignoreRestoreStage(stageAfter, stageBefore);
              stageOK = true;
            }
          } catch {
            stageOK = false;
          }
          if (stageOK && workChanged) {
            try {
              this.ignoreRestoreWorktree(before, workAfter);
              workOK = true;
            } catch {
              workOK = false;
            }
          }
        }
        const cause = error instanceof Error ? error.message : String(error);
        if (!targetOK || !stageOK || !workOK) {
          throw new Error("Ignore failed: " + cause + ". Partial changes may remain; inspect the target Git index and .gitignore before retrying.");
        }
        throw error;
      }
      const undoId = ++this.ignoreUndoSerial;
      this.ignoreUndoStack.push({
        id: undoId,
        head,
        files: tracked,
        targets: originalIndex,
        workBefore: before,
        workAfter,
        stageBefore,
        stageAfter,
        rules
      });
      return {
        changed: actionable.length,
        untracked: tracked.length,
        alreadyIgnored: inspected.length - actionable.length,
        trackedFiles: originalIndex.size,
        undoId
      };
    } finally {
      this.ignoreInProgress = false;
    }
  }
  async stageAll() {
    await this.run(["add", "-A"]);
  }
  async unstageFile(filePath, restore) {
    if (restore) {
      const index = path6.resolve(this.vaultPath, (await this.run(["rev-parse", "--git-path", "index"])).stdout.trimEnd());
      const lock = index + ".lock";
      const fd = fs9.openSync(lock, "wx", 384);
      let committed = false;
      try {
        fs9.closeSync(fd);
        await this.verifyRestoreGit(filePath, restore.git);
        const stat2 = fs9.lstatSync(index);
        if (!stat2.isFile()) throw new Error("Unsupported Git index.");
        await fs9.promises.copyFile(index, lock);
        const literal2 = `:(literal)${filePath}`;
        const args = restore.git.head ? ["reset", "-q", restore.git.head, "--", literal2] : ["rm", "--cached", "-q", "--ignore-unmatch", "--", literal2];
        await this.run(args, [0], void 0, lock);
        await this.verifyRestoreGit(filePath, restore.git);
        assertNoUnsavedMarkdownViews(this.plugin.app, this.vaultPath, /* @__PURE__ */ new Set([filePath]));
        verifyTarget(checkedVaultFilePath(this.vaultPath, filePath), restore.file);
        fs9.renameSync(lock, index);
        committed = true;
      } finally {
        if (!committed) fs9.unlinkSync(lock);
      }
      return;
    }
    if (await this.hasHead()) {
      await this.run(["reset", "-q", "HEAD", "--", `:(literal)${filePath}`]);
    } else {
      await this.run(["rm", "--cached", "-q", "--ignore-unmatch", "--", `:(literal)${filePath}`]);
    }
  }
  async unstageAll() {
    if (await this.hasHead()) {
      await this.run(["reset", "-q", "HEAD", "--", "."]);
    } else {
      await this.run(["rm", "-r", "--cached", "-q", "--ignore-unmatch", "."]);
    }
  }
  async commit(message) {
    await this.verifyManagedIgnoreRules();
    await this.applyConfiguredIdentity();
    await this.run(["commit", "-m", message]);
    this.ignoreUndoStack = [];
  }
  async commitMessage(hash2) {
    if (!/^[0-9a-f]{40,64}$/i.test(hash2)) throw new Error("Invalid commit identifier.");
    return (await this.run(["log", "-1", "--format=%B", hash2])).stdout.trimEnd();
  }
  /**
   * Reword only the current, unpublished branch tip. Editing older commits
   * would rewrite all their descendants, which requires a separate workflow.
   */
  async editableHeadCommit(expectedHash) {
    if (!/^[0-9a-f]{40,64}$/i.test(expectedHash)) throw new Error("Invalid commit identifier.");
    if (!this.hasLocalRepository()) throw new Error("Git repository unavailable.");
    const head = (await this.run(["rev-parse", "--verify", "HEAD"])).stdout.trim();
    if (head !== expectedHash) {
      throw new Error("The selected commit is no longer the current branch tip. Refresh Vault History.");
    }
    const currentRef = (await this.run(["symbolic-ref", "--quiet", "HEAD"], [0, 1])).stdout.trim();
    if (!currentRef.startsWith("refs/heads/")) throw new Error("Switch to a local branch before editing its latest commit.");
    const refsAtHead = (await this.run(["for-each-ref", "--points-at", head, "--format=%(refname)"])).stdout.trim().split("\n").filter(Boolean);
    if (refsAtHead.length !== 1 || refsAtHead[0] !== currentRef) {
      throw new Error("This commit is shared by another reference or tag. Its message cannot be safely edited here.");
    }
    const containingRefs = (await this.run([
      "for-each-ref",
      `--contains=${head}`,
      "--format=%(refname)",
      "refs/heads",
      "refs/remotes",
      "refs/tags"
    ])).stdout.trim().split("\n").filter(Boolean);
    if (containingRefs.length !== 1 || containingRefs[0] !== currentRef) {
      throw new Error("Another branch, remote reference or tag contains this commit. Editing it would rewrite shared history.");
    }
    const configuredRemotes = (await this.run(["remote"])).stdout.trim();
    if (configuredRemotes) {
      throw new Error("This Vault has a configured Git remote. To avoid rewriting a possibly pushed commit, message editing is available only in local-only repositories.");
    }
    const remoteHistory = (await this.run(["for-each-ref", "--format=%(refname)", "refs/remotes"])).stdout.trim();
    if (remoteHistory) {
      throw new Error("This Vault retains remote-tracking history. Message editing is disabled because the commit may have been pushed.");
    }
    const remotePreviouslyConnected = await this.run(["config", "--local", "--bool", "--get", "vvc.remoteEverConfigured"], [0, 1]);
    const importedRefs = (await this.run(["for-each-ref", "--format=%(refname)", "refs/vvc/import"])).stdout.trim();
    if (remotePreviouslyConnected.stdout.trim() === "true" || importedRefs) {
      throw new Error("This Vault has previously connected or imported remote history. Rewording a possibly shared commit is disabled.");
    }
    const raw = (await this.run(["cat-file", "-p", head])).stdout;
    if (/^gpgsig(?:-| )/m.test(raw.split("\n\n", 1)[0])) {
      throw new Error("Signed commits cannot be reworded here because their signatures would be invalidated.");
    }
    const message = await this.commitMessage(head);
    return { hash: head, message, ref: currentRef };
  }
  async rewordHeadCommit(expectedHash, newMessage) {
    const message = newMessage.trim();
    if (!message) throw new Error("Enter a commit message.");
    if (message.includes("\0")) throw new Error("A commit message cannot contain null characters.");
    const old = await this.editableHeadCommit(expectedHash);
    if (message === old.message.trim()) throw new Error("The commit message has not changed.");
    await this.applyConfiguredIdentity();
    const raw = (await this.runBuffer(["cat-file", "commit", old.hash])).stdout;
    if (!Buffer.from(raw.toString("utf8"), "utf8").equals(raw)) throw new Error("Unsupported commit encoding.");
    const headers = raw.toString("utf8").split("\n\n", 1)[0].split("\n");
    if (headers.some((line) => !/^(tree|parent|author|committer) /.test(line))) {
      throw new Error("Commit contains unsupported metadata; its message cannot be rewritten safely.");
    }
    const tree = headers.find((line) => line.startsWith("tree "))?.slice(5);
    const parents = headers.filter((line) => line.startsWith("parent ")).map((line) => line.slice(7));
    const author = /^author (.*) <([^<>]*)> ([0-9]+) ([+-][0-9]{4})$/.exec(headers.find((line) => line.startsWith("author ")) || "");
    if (!author || !/^[0-9a-f]{40,64}$/.test(tree || "") || parents.some((sha) => !/^[0-9a-f]{40,64}$/.test(sha))) {
      throw new Error("Malformed original commit metadata.");
    }
    const hooksDir = fs9.mkdtempSync(path6.join(os.tmpdir(), "vvc-reword-hooks-"));
    let updated;
    try {
      const executable = await this.effectiveExecutable();
      this.assertImportComplete();
      const args = [
        "-c",
        `core.hooksPath=${hooksDir}`,
        "commit-tree",
        tree,
        ...parents.flatMap((sha) => ["-p", sha]),
        "--no-gpg-sign",
        "-m",
        message
      ];
      updated = await new Promise((resolve2, reject2) => {
        (0, import_child_process2.execFile)(executable, args, {
          cwd: this.vaultPath,
          windowsHide: true,
          encoding: "utf8",
          maxBuffer: 1024 * 1024,
          env: { ...process.env, GIT_AUTHOR_NAME: author[1], GIT_AUTHOR_EMAIL: author[2], GIT_AUTHOR_DATE: `@${author[3]} ${author[4]}` }
        }, (error, stdout, stderr) => {
          if (error) reject2(new Error(stderr || "Unable to create replacement commit."));
          else resolve2(stdout.trim());
        });
      });
      if (!/^[0-9a-f]{40,64}$/.test(updated) || updated === old.hash) throw new Error("Git did not create a replacement commit.");
      const currentRef = (await this.run(["symbolic-ref", "--quiet", "HEAD"], [0, 1])).stdout.trim();
      if (currentRef !== old.ref) throw new Error("Current branch changed. Refresh before editing its message.");
      await this.run(["-c", `core.hooksPath=${hooksDir}`, "update-ref", "-m", "vvc: edit commit message", old.ref, updated, old.hash]);
    } finally {
      fs9.rmSync(hooksDir, { recursive: true, force: true });
    }
    return updated;
  }
  async currentBranch() {
    if (!this.hasLocalRepository()) return "";
    const direct = await this.run(["branch", "--show-current"], [0, 128]);
    if (direct.stdout.trim()) return direct.stdout.trim();
    const symbolic = await this.run(["symbolic-ref", "--short", "HEAD"], [0, 128]);
    return symbolic.stdout.trim() || "(detached)";
  }
  async branches() {
    if (!this.hasLocalRepository()) return [];
    const result = await this.run([
      "branch",
      "--format=%(refname:short)	%(HEAD)	%(objectname)	%(objectname:short)	%(subject)"
    ]);
    const branches = result.stdout.split(/\r?\n/).filter(Boolean).map((line) => {
      const [name2 = "", head = "", hash2 = "", shortHash = "", ...subjectParts] = line.split("	");
      return {
        name: name2,
        current: head.trim() === "*",
        hash: hash2,
        shortHash,
        subject: subjectParts.join("	")
      };
    });
    const current = await this.currentBranch();
    if (current && current !== "(detached)" && !branches.some((branch) => branch.name === current)) {
      branches.unshift({ name: current, current: true, hash: "", shortHash: "", subject: "" });
    }
    return branches;
  }
  async switchBranch(name2) {
    await this.effectiveExecutable();
    assertNoUnsavedMarkdownViews(this.plugin.app, this.vaultPath);
    await this.run(["switch", "--no-overwrite-ignore", name2]);
  }
  async validateBranchName(name2) {
    await this.run(["check-ref-format", "--branch", name2]);
  }
  async createBranchFromCommit(name2, commit) {
    await this.validateBranchName(name2);
    assertNoUnsavedMarkdownViews(this.plugin.app, this.vaultPath);
    await this.run(["switch", "--no-overwrite-ignore", "-c", name2, commit]);
  }
  async branchOrigins(branches) {
    if (!this.hasLocalRepository()) return [];
    const separator = "";
    const candidates2 = branches.filter((branch) => Boolean(branch.name));
    const resolved = await Promise.all(candidates2.map(async (branch) => {
      const result = await this.run([
        "reflog",
        "show",
        "-n1",
        "--grep-reflog=^branch: Created from ",
        `--format=%H${separator}%gs`,
        branch.name
      ], [0, 1, 128]);
      if (result.code !== 0) return null;
      for (const line of result.stdout.split(/\r?\n/)) {
        if (!line) continue;
        const [hash2 = "", ...subjectParts] = line.split(separator);
        const subject = subjectParts.join(separator);
        if (/^branch: Created from /i.test(subject) && hash2) {
          return { branch: branch.name, hash: hash2 };
        }
      }
      return null;
    }));
    return resolved.filter((origin) => origin !== null);
  }
  async vaultGraph(limit = HISTORY_LIMIT) {
    if (!this.hasLocalRepository() || !await this.hasHead()) return [];
    const marker = "";
    const separator = "";
    const result = await this.run([
      "log",
      "--all",
      "--decorate",
      "--topo-order",
      `-n${limit}`,
      `--pretty=format:${marker}%H${separator}%h${separator}%P${separator}%ct${separator}%D${separator}%s`
    ]);
    const entries = [];
    for (const line of result.stdout.split(/\r?\n/)) {
      if (!line || !line.startsWith(marker)) continue;
      const fields = line.slice(marker.length).split(separator);
      entries.push({
        hash: fields[0] || "",
        shortHash: fields[1] || "",
        parents: fields[2] || "",
        timestamp: Number(fields[3] || 0),
        decorations: fields[4] || "",
        subject: fields.slice(5).join(separator)
      });
    }
    return entries;
  }
  async historicalRemovalPatch(entry) {
    if (!/^[0-9a-f]{40,64}$/.test(entry.hash)) throw new Error("Invalid historical commit.");
    if (entry.renamedTo) throw new Error("This commit renamed the file.");
    if (await this.historicalFileBlob(entry)) {
      throw new Error("This commit contains a file version rather than a removal event.");
    }
    checkedVaultFilePath(this.vaultPath, entry.pathAtCommit);
    const output = await this.runBuffer([
      "show",
      "--format=",
      "--no-color",
      "--no-ext-diff",
      "--no-renames",
      "--diff-filter=D",
      entry.hash,
      "--",
      `:(literal)${entry.pathAtCommit}`
    ]);
    if (output.stdout.length > 1024 * 1024) {
      throw new Error("This historical patch is too large to display in the plugin.");
    }
    return output.stdout.toString("utf8");
  }
  async isFileTracked(filePath) {
    checkedVaultFilePath(this.vaultPath, filePath);
    return Boolean((await this.run(["ls-files", "--stage", "-z", "--", `:(literal)${filePath}`])).stdout);
  }
  async fileHistory(filePath, limit = 80) {
    if (!this.hasLocalRepository() || !await this.hasHead()) return [];
    const result = await this.run([
      "log",
      "--follow",
      `-n${limit}`,
      "--name-only",
      "-z",
      "--format=%H%x00%h%x00%ct%x00%D%x00%s%x00",
      "--",
      `:(literal)${filePath}`
    ]);
    const tokens = result.stdout.split("\0");
    const history = [];
    for (let i = 0; i < tokens.length; ) {
      if (!tokens[i]) {
        i++;
        continue;
      }
      const hash2 = tokens[i++];
      if (!/^[0-9a-f]{40,64}$/.test(hash2) || i + 4 > tokens.length) {
        throw new Error("Malformed file history; refusing to use an ambiguous file path.");
      }
      const shortHash = tokens[i++], timestamp = Number(tokens[i++]);
      const decorations = tokens[i++], subject = tokens[i++];
      if (tokens[i++] !== "") throw new Error("Malformed file history separator.");
      const name2 = tokens[i++] || "";
      if (!name2.startsWith("\n")) throw new Error("Malformed file history path.");
      history.push({
        hash: hash2,
        shortHash,
        timestamp,
        decorations,
        subject,
        pathAtCommit: name2.slice(1) || filePath
      });
    }
    let cursor = 0;
    await Promise.all(Array.from({ length: Math.min(8, history.length) }, async () => {
      while (cursor < history.length) {
        const index = cursor++;
        const entry = history[index];
        entry.contentAvailable = Boolean(await this.historicalFileBlob(entry));
        if (!entry.contentAvailable) {
          const { stdout } = await this.run([
            "diff-tree",
            "-r",
            "--no-commit-id",
            "--name-status",
            "-z",
            "-M",
            "--diff-filter=R",
            entry.hash
          ]);
          const fields = stdout.split("\0");
          for (let i = 0; i + 2 < fields.length; i += 3) {
            if (/^R[0-9]+$/.test(fields[i]) && fields[i + 1] === entry.pathAtCommit) {
              entry.renamedTo = fields[i + 2];
              break;
            }
          }
        }
      }
    }));
    return history;
  }
  async historicalFileBlob(entry) {
    if (!/^[0-9a-f]{40,64}$/.test(entry.hash)) throw new Error("Invalid historical commit identifier.");
    const tree = (await this.run([
      "ls-tree",
      "--full-tree",
      "-z",
      entry.hash,
      "--",
      `:(literal)${entry.pathAtCommit}`
    ])).stdout;
    if (!tree) return null;
    const records = tree.split("\0").filter(Boolean);
    const match = records.length === 1 && /^(100644|100755) blob ([0-9a-f]{40,64})\t([^\0]+)$/.exec(records[0]);
    if (!match || match[3] !== entry.pathAtCommit) {
      throw new Error("Unsupported or ambiguous historical file type.");
    }
    return { mode: match[1], hash: match[2] };
  }
  ensureHistoryPreviewIgnored() {
    const gitDir = this.gitDirPath();
    const infoDir = path6.join(gitDir, "info");
    const excludePath = path6.join(infoDir, "exclude");
    const rule = "~vault-version-control-history-preview-*.md";
    fs9.mkdirSync(infoDir, { recursive: true });
    let existing = "";
    try {
      if (fs9.existsSync(excludePath)) existing = fs9.readFileSync(excludePath, "utf8");
    } catch {
      existing = "";
    }
    const lines = existing.split(/\r?\n/).map((line) => line.trim());
    if (lines.includes(rule)) return;
    const prefix = existing && !existing.endsWith("\n") ? "\n" : "";
    fs9.appendFileSync(excludePath, `${prefix}# Vault Version Control temporary history previews
${rule}
`, "utf8");
  }
  async readFileVersion(entry) {
    const file = await this.historicalFileBlob(entry);
    if (!file) throw new Error("This commit does not contain this file. Choose an earlier version.");
    return (await this.runBuffer(["cat-file", "blob", file.hash])).stdout;
  }
  async assertSupportedWorkingAttributes(files, cwd, workTree, cached = false) {
    const batches = [];
    let batch = [], bytes = 0;
    for (const name2 of files) {
      const count = Buffer.byteLength(name2, "utf8") + 1;
      if (batch.length && bytes + count > 8192) {
        batches.push(batch);
        batch = [];
        bytes = 0;
      }
      batch.push(name2);
      bytes += count;
    }
    if (batch.length) batches.push(batch);
    for (const names of batches) {
      const args = workTree ? ["--work-tree", workTree] : [];
      args.push("check-attr", "-z", ...cached ? ["--cached"] : [], "working-tree-encoding", "filter", "--", ...names);
      const fields = (await this.run(args, [0], cwd)).stdout.split("\0");
      if (fields.pop() !== "" || fields.length !== names.length * 6) throw new Error("Unable to verify effective Git attributes.");
      for (let i = 0; i < fields.length; i += 3) {
        if (!["unspecified", "unset"].includes(fields[i + 2])) {
          throw new Error(`Unsupported ${fields[i + 1]} encoding/filter attribute for ${fields[i]}. Raw import/restore was refused.`);
        }
      }
    }
  }
  captureWorkingFileSnapshot(filePath) {
    return snapshotRegularFile(checkedVaultFilePath(this.vaultPath, filePath));
  }
  async captureRestoreSnapshot(filePath) {
    return restoreSnapshot(checkedVaultFilePath(this.vaultPath, filePath));
  }
  async restoreGitState(filePath) {
    const branch = (await this.run(["symbolic-ref", "-q", "HEAD"], [0, 1])).stdout.trim();
    const head = (await this.run(["rev-parse", "--verify", "-q", "HEAD"], [0, 1])).stdout.trim();
    const index = (await this.run(["ls-files", "--stage", "-z", "--", `:(literal)${filePath}`])).stdout;
    return { branch, head, index };
  }
  async verifyRestoreGit(filePath, expected) {
    const current = await this.restoreGitState(filePath);
    if (current.index !== expected.index) throw new Error("Staged file changed during restore. Review and retry.");
    if (current.branch !== expected.branch || current.head !== expected.head) {
      throw new Error("Branch or HEAD changed during restore. Review and retry.");
    }
  }
  async captureRestoreState(filePath) {
    const git = await this.restoreGitState(filePath);
    const file = await this.captureRestoreSnapshot(filePath);
    return { git, file };
  }
  async restoreFile(filePath, entry, expected) {
    const { file: before, git } = expected ?? await this.captureRestoreState(filePath);
    if (expected) await this.verifyRestoreGit(filePath, git);
    assertNoUnsavedMarkdownViews(this.plugin.app, this.vaultPath, /* @__PURE__ */ new Set([filePath]));
    if (!/^[0-9a-f]{40,64}$/i.test(entry.hash)) throw new Error("Invalid commit identifier.");
    await this.run(["cat-file", "-e", `${entry.hash}^{commit}`]);
    const historical = await this.historicalFileBlob(entry);
    if (!historical) {
      throw new Error("This commit does not contain this file. Choose an earlier version. The local file was not changed.");
    }
    const size2 = Number((await this.run(["cat-file", "-s", historical.hash])).stdout.trim());
    if (!Number.isSafeInteger(size2) || size2 < 0) throw new Error("Invalid historical file size.");
    const executable = await this.effectiveExecutable();
    const historicalMode = historical.mode === "100755" ? 493 : 420;
    await this.assertSupportedWorkingAttributes([filePath]);
    const needsUnstage = await this.fileHasChanges(filePath);
    const metadata = (await this.run(["rev-parse", "--absolute-git-dir"])).stdout.trim();
    const absolute = checkedVaultFilePath(this.vaultPath, filePath);
    const unchanged = async (snapshot) => JSON.stringify(await this.captureRestoreSnapshot(filePath)) === JSON.stringify(snapshot);
    if (!await unchanged(before)) throw new Error("File changed since confirmation. Review and retry.");
    assertNoUnsavedMarkdownViews(this.plugin.app, this.vaultPath, /* @__PURE__ */ new Set([filePath]));
    fs9.mkdirSync(path6.dirname(absolute), { recursive: true });
    checkedVaultFilePath(this.vaultPath, filePath);
    const metadataStat = fs9.lstatSync(metadata);
    if (!metadataStat.isDirectory() || metadataStat.isSymbolicLink() || metadataStat.dev !== fs9.statSync(path6.dirname(absolute)).dev) {
      throw new Error("Restore requires normal Git metadata on the same filesystem as the target.");
    }
    const nonce = `${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const tempPath = path6.join(metadata, `vvc-restore-${nonce}.tmp`);
    const backupPath = path6.join(metadata, `vvc-restore-${nonce}.bak`);
    const description = backupPath + ".json";
    let backedUp = false;
    let installed = null;
    let backup = null;
    let ownsTemp = false;
    try {
      const handle = await fs9.promises.open(tempPath, "wx", 384);
      ownsTemp = true;
      let verified;
      try {
        await writeRestoreBlob(executable, this.vaultPath, historical.hash, handle);
        await handle.chmod(historicalMode);
        verified = await handle.stat();
        if (verified.size !== size2) throw new Error("Incomplete Git restore output.");
      } finally {
        await handle.close();
      }
      const published = await restoreSnapshot(tempPath, historical.hash);
      await this.verifyRestoreGit(filePath, git);
      if (!await unchanged(before)) throw new Error("File changed before installation. Review and retry.");
      if (before.exists) {
        fs9.writeFileSync(description, JSON.stringify({ path: filePath, sha256: before.sha256 }) + "\n", { flag: "wx", mode: 384 });
        await fs9.promises.copyFile(absolute, backupPath, fs9.constants.COPYFILE_EXCL);
        backedUp = true;
        backup = await restoreSnapshot(backupPath);
        if (backup.sha256 !== before.sha256 || !await unchanged(before)) {
          throw new Error("File changed while the restore backup was being made.");
        }
      }
      await this.verifyRestoreGit(filePath, git);
      checkedVaultFilePath(this.vaultPath, filePath);
      assertNoUnsavedMarkdownViews(this.plugin.app, this.vaultPath, /* @__PURE__ */ new Set([filePath]));
      verifyRestoreTemp(tempPath, verified);
      if (backup) verifyTarget(backupPath, backup);
      verifyTarget(absolute, before);
      if (before.exists) fs9.renameSync(tempPath, absolute);
      else fs9.linkSync(tempPath, absolute);
      installed = published;
      if (!before.exists) fs9.unlinkSync(tempPath);
      ownsTemp = false;
      installed.stamp = fileStamp(fs9.lstatSync(absolute));
      if (!await unchanged(installed)) throw new Error("File changed immediately after restore installation.");
      if (needsUnstage) {
        await this.verifyRestoreGit(filePath, git);
        await this.unstageFile(filePath, { git, file: installed });
      }
    } catch (error) {
      if (installed) {
        let safe = false;
        try {
          if (await unchanged(installed)) {
            checkedVaultFilePath(this.vaultPath, filePath);
            assertNoUnsavedMarkdownViews(this.plugin.app, this.vaultPath, /* @__PURE__ */ new Set([filePath]));
            if (backup) verifyTarget(backupPath, backup);
            verifyTarget(absolute, installed);
            safe = true;
          }
        } catch {
        }
        if (!safe) throw new RestoreSafetyError(
          `Restore failed after a concurrent file change. Current content was preserved. ${backedUp ? "Original backup: " + backupPath + "." : ""} ${failureMessage(error)}`,
          backedUp ? backupPath : void 0
        );
        if (backedUp) {
          try {
            fs9.renameSync(backupPath, absolute);
          } catch (rollback) {
            throw new RestoreSafetyError(`Rollback failed. Original backup retained at: ${backupPath}. ${failureMessage(rollback)}`, backupPath);
          }
          backedUp = false;
          fs9.unlinkSync(description);
        } else if (installed.exists) fs9.unlinkSync(absolute);
      }
      if (backedUp) throw new RestoreSafetyError(`${failureMessage(error)} Original backup retained at: ${backupPath}`, backupPath);
      throw error;
    } finally {
      if (ownsTemp) {
        try {
          fs9.unlinkSync(tempPath);
        } catch {
        }
      }
    }
    if (backedUp) {
      try {
        fs9.unlinkSync(backupPath);
        fs9.unlinkSync(description);
      } catch (error) {
        console.warn("Vault Version Control: retained restore backup", backupPath, error);
      }
    }
  }
  async readDiffSource(source2) {
    if (!isTextPath(source2.filePath)) throw new Error("Compare supports text files only. Binary comparison is unavailable.");
    const bytes = await this.readDiffBytes(source2);
    if (bytes.includes(0) || !Buffer.from(bytes.toString("utf8"), "utf8").equals(bytes)) {
      throw new Error("Binary or non-UTF-8 content cannot be compared as text.");
    }
    return bytes;
  }
  async readDiffBytes(source2) {
    if (source2.kind === "working-tree") {
      const absolutePath = checkedVaultFilePath(this.vaultPath, source2.filePath);
      let info;
      try {
        info = fs9.lstatSync(absolutePath);
      } catch (error) {
        if (errorCode(error) === "ENOENT") throw new Error(`Current local file is no longer on disk: ${source2.filePath}`);
        throw error;
      }
      if (!info.isFile() || info.isSymbolicLink()) {
        throw new Error("Current local comparison source must be a regular file.");
      }
      return fs9.readFileSync(absolutePath);
    }
    if (source2.absentAtCommit) {
      throw new Error("Removed from Git is a history event, not a file version. Compare a committed version with the current local file instead.");
    }
    return await this.readFileVersion(source2);
  }
  async canAutoRestoreDiff(left, right) {
    const isSmallSource = async (source2) => {
      let size2;
      if (source2.kind === "working-tree") {
        const file = path6.join(this.vaultPath, ...source2.filePath.split("/"));
        const stat2 = fs9.statSync(file);
        if (!stat2.isFile()) return false;
        size2 = stat2.size;
      } else if (source2.absentAtCommit) {
        return false;
      } else {
        const historical = await this.historicalFileBlob(source2);
        if (!historical) return false;
        const result = await this.run(["cat-file", "-s", historical.hash]);
        size2 = Number(result.stdout.trim());
      }
      if (!Number.isSafeInteger(size2) || size2 < 0 || size2 > DIFF_AUTO_RESTORE_MAX_BYTES) return false;
      const buffer = await this.readDiffSource(source2);
      if (buffer.length > DIFF_AUTO_RESTORE_MAX_BYTES) return false;
      let lines = buffer.length ? 1 : 0;
      let lineBytes = 0;
      for (let index = 0; index < buffer.length; index += 1) {
        if (buffer[index] === 10) {
          if (index < buffer.length - 1) lines += 1;
          lineBytes = 0;
          if (lines > DIFF_PAGE_ROWS) return false;
        } else {
          lineBytes += 1;
          if (lineBytes > DIFF_AUTO_RESTORE_MAX_LINE_BYTES) return false;
        }
      }
      return true;
    };
    try {
      const [smallLeft, smallRight] = await Promise.all([isSmallSource(left), isSmallSource(right)]);
      return smallLeft && smallRight;
    } catch {
      return false;
    }
  }
  async diffSources(left, right, onProgress) {
    if (left.kind === "revision" && left.absentAtCommit || right.kind === "revision" && right.absentAtCommit) {
      throw new Error("Removed from Git is a history event, not a file version. Select two available file contents to compare.");
    }
    onProgress?.({
      step: 1,
      totalSteps: 4,
      message: "Loading comparison sources\u2026",
      detail: "0 of 2 sources loaded"
    });
    let loadedSources = 0;
    const readWithProgress = async (source2) => {
      const content2 = await this.readDiffSource(source2);
      loadedSources += 1;
      onProgress?.({
        step: 1,
        totalSteps: 4,
        message: "Loading comparison sources\u2026",
        detail: `${loadedSources} of 2 sources loaded`
      });
      return content2;
    };
    const [leftContent, rightContent] = await Promise.all([
      readWithProgress(left),
      readWithProgress(right)
    ]);
    onProgress?.({
      step: 2,
      totalSteps: 4,
      message: "Preparing comparison\u2026",
      detail: "Preparing temporary inputs"
    });
    const gitDirResult = await this.run(["rev-parse", "--git-dir"]);
    const gitDirText = gitDirResult.stdout.trim();
    const tempBase = path6.isAbsolute(gitDirText) ? gitDirText : path6.resolve(this.vaultPath, gitDirText || ".git");
    if (!fs9.existsSync(tempBase) || !fs9.statSync(tempBase).isDirectory()) {
      throw new Error("Unable to resolve the Git metadata directory for comparison.");
    }
    const nonce = `${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const leftTemp = path6.join(tempBase, `vvc-diff-${nonce}-a.tmp`);
    const rightTemp = path6.join(tempBase, `vvc-diff-${nonce}-b.tmp`);
    try {
      fs9.writeFileSync(leftTemp, leftContent);
      fs9.writeFileSync(rightTemp, rightContent);
      onProgress?.({
        step: 3,
        totalSteps: 4,
        message: "Comparing file contents\u2026",
        detail: "Git is computing the differences"
      });
      const result = await this.run([
        "diff",
        "--no-index",
        "--no-color",
        "--histogram",
        "--unified=999999",
        "--",
        leftTemp,
        rightTemp
      ], [0, 1]);
      onProgress?.({
        step: 4,
        totalSteps: 4,
        message: "Preparing comparison view\u2026",
        detail: "Processing comparison result"
      });
      return result.stdout;
    } finally {
      if (fs9.existsSync(leftTemp)) fs9.rmSync(leftTemp, { force: true });
      if (fs9.existsSync(rightTemp)) fs9.rmSync(rightTemp, { force: true });
    }
  }
  async diffFiles(fileA, fileB) {
    return await this.diffSources(workingTreeDiffSource(fileA), workingTreeDiffSource(fileB));
  }
};
var InitializeFromRemoteModal = class extends import_obsidian13.Modal {
  constructor(plugin) {
    super(plugin.app);
    this.plugin = plugin;
    this.repositoryUrl = "";
    this.active = false;
    this.fetchingPreview = false;
  }
  onOpen() {
    this.showUrlEntry();
  }
  onClose() {
    if (this.fetchingPreview) {
      this.active = false;
      this.fetchingPreview = false;
      this.plugin.git.cancelNetwork();
    }
  }
  showUrlEntry(message = "") {
    const content2 = this.contentEl;
    content2.replaceChildren();
    htmlEl(content2, "h2", "vvc-modal-title", "Initialize from Remote");
    htmlEl(
      content2,
      "p",
      "vvc-modal-copy",
      "Import Git history into this Vault without overwriting its existing files or Obsidian settings."
    );
    htmlEl(content2, "label", "vvc-field-label", "Repository URL (HTTPS or SSH)");
    const input = htmlEl(content2, "input", "vvc-text-input");
    input.type = "text";
    input.placeholder = "https://github.com/you/notes.git";
    input.value = this.repositoryUrl;
    const status = htmlEl(content2, "div", "vvc-import-status", message);
    if (message) status.classList.add("is-error");
    const authHelp = htmlEl(content2, "div", "vvc-remote-auth-help");
    const actions = htmlEl(content2, "div", "vvc-modal-actions");
    const cancel = buttonEl(actions, "Cancel", "vvc-button");
    const previewButton = buttonEl(actions, "Preview import", "vvc-button vvc-button-primary");
    cancel.addEventListener("click", () => {
      if (this.active) this.plugin.git.cancelNetwork();
      this.active = false;
      this.close();
    });
    onAsync(previewButton, "click", async () => {
      if (this.active) return;
      this.repositoryUrl = input.value.trim();
      this.active = true;
      this.fetchingPreview = true;
      previewButton.disabled = true;
      input.disabled = true;
      status.textContent = "Checking remote history and Vault files\u2026";
      authHelp.replaceChildren();
      try {
        const preview = await this.plugin.git.previewRemoteImport(this.repositoryUrl);
        if (!this.active) return;
        this.active = false;
        this.fetchingPreview = false;
        this.showPreview(preview);
      } catch (error) {
        if (!this.active) return;
        this.active = false;
        this.fetchingPreview = false;
        previewButton.disabled = false;
        input.disabled = false;
        status.textContent = error instanceof Error ? error.message : "Unable to preview remote repository.";
        status.classList.add("is-error");
        showGitAuthenticationFailure(authHelp, this.plugin, error);
        if (/Git author name and email/i.test(status.textContent)) {
          const settings = buttonEl(content2, "Configure Git author", "vvc-link-button");
          settings.addEventListener("click", () => this.plugin.openPluginSettings());
        }
      }
    });
    window.setTimeout(() => input.focus(), 0);
  }
  showPreview(preview) {
    const content2 = this.contentEl;
    content2.replaceChildren();
    htmlEl(content2, "h2", "vvc-modal-title", "Review remote import");
    htmlEl(
      content2,
      "p",
      "vvc-modal-copy",
      `Source branch: ${preview.sourceBranch} \xB7 commit ${preview.sourceHead.slice(0, 7)}`
    );
    const summary = htmlEl(content2, "div", "vvc-import-summary");
    const trackedObsidian = preview.trackedLocalOnly.filter((file) => preview.plan.configDirs.some((folder) => inConfig(file, folder))).length;
    const lines = [
      `${preview.plan.trackedFileCount} files in source history's latest commit`,
      `${preview.plan.importFiles.length} remote files to add without overwriting local files`,
      ...preview.plan.symlinkFiles?.filter((file) => preview.plan.importFiles.includes(file)).length ? [`${preview.plan.symlinkFiles.filter((file) => preview.plan.importFiles.includes(file)).length} safe internal symbolic links included`] : [],
      `${preview.plan.existingFiles.length} existing Vault files preserved`,
      `${preview.trackedLocalOnly.length} local-only files automatically added to Git (${trackedObsidian} Obsidian settings files)`,
      `${preview.plan.localOnlyFiles.length - preview.trackedLocalOnly.length} local-only files ignored`,
      `${preview.plan.deferredObsidian.length} remote-only Obsidian settings files not installed`
    ];
    for (const line of lines) htmlEl(summary, "div", "vvc-modal-copy", line);
    htmlEl(
      content2,
      "p",
      "vvc-modal-copy",
      preview.pluginIgnoresObsidian ? "The source does not track Obsidian settings; existing local settings remain ignored by default." : "The source tracks Obsidian settings; local settings are preserved and normal Git Ignore rules apply."
    );
    htmlEl(
      content2,
      "p",
      "vvc-modal-copy",
      "Original Git history will be retained. The source repository will NOT be connected as a Push destination. History can contain sensitive files even if later deleted."
    );
    const paths = htmlEl(content2, "details", "vvc-error-details");
    htmlEl(paths, "summary", "vvc-error-summary", "File details");
    const appendFiles = (title2, files) => {
      if (!files.length) return;
      htmlEl(paths, "div", "vvc-field-label", `${title2} (${files.length})`);
      const list = htmlEl(paths, "div", "vvc-import-file-list");
      for (const file of files.slice(0, 50)) htmlEl(list, "div", "vvc-command-code", file);
      if (files.length > 50) htmlEl(list, "div", "vvc-modal-copy", `\u2026and ${files.length - 50} more`);
    };
    appendFiles("Remote files to add", preview.plan.importFiles);
    appendFiles("Internal symbolic links", (preview.plan.symlinkFiles || []).filter((file) => preview.plan.importFiles.includes(file)));
    appendFiles("Local-only files to track", preview.trackedLocalOnly);
    appendFiles("Remote Obsidian settings not installed", preview.plan.deferredObsidian);
    const status = htmlEl(content2, "div", "vvc-import-status");
    const actions = htmlEl(content2, "div", "vvc-modal-actions");
    const back = buttonEl(actions, "Back", "vvc-button");
    const confirm = buttonEl(actions, "Initialize from Remote", "vvc-button vvc-button-primary");
    back.addEventListener("click", () => this.showUrlEntry());
    onAsync(confirm, "click", async () => {
      if (this.active) return;
      this.active = true;
      back.disabled = true;
      confirm.disabled = true;
      status.textContent = "Preparing import\u2026";
      try {
        await this.plugin.git.initializeFromRemote(this.repositoryUrl, preview, (message) => {
          status.textContent = message;
        });
        this.active = false;
        this.close();
        new import_obsidian13.Notice("Remote Git history imported. The source repository is not connected for Push.");
        await this.plugin.refreshVersionControlNow();
      } catch (error) {
        this.active = false;
        const detail = error instanceof Error ? error.message : "Unable to initialize from remote.";
        if (this.plugin.git.hasLocalRepository()) {
          this.close();
          new import_obsidian13.Notice("Import interrupted. Existing Vault files were kept. Review the recovery status in Version Control.", 9e3);
          await this.plugin.refreshVersionControlNow();
        } else {
          this.showUrlEntry(`${detail} Preview the import again before retrying.`);
          if (error instanceof RemoteGitAuthenticationError) {
            const authHelp = htmlEl(this.contentEl, "div", "vvc-remote-auth-help");
            showGitAuthenticationFailure(authHelp, this.plugin, error);
          }
        }
      }
    });
  }
};
var RemoteRepositoryModal = class extends import_obsidian13.Modal {
  constructor(plugin, current) {
    super(plugin.app);
    this.plugin = plugin;
    this.current = current;
    this.createdRepositoryUrl = "";
    this.creationOutcomeUncertain = false;
  }
  onOpen() {
    const content2 = this.contentEl;
    content2.replaceChildren();
    htmlEl(content2, "h2", "vvc-modal-title", "Remote repository");
    htmlEl(
      content2,
      "p",
      "vvc-modal-copy",
      "Connect your own Git repository. Connecting does not fetch or push any files."
    );
    if (this.current.configured) {
      htmlEl(content2, "div", "vvc-field-label", "Current origin");
      htmlEl(content2, "div", "vvc-command-code", this.current.displayUrl);
      htmlEl(content2, "label", "vvc-field-label", "Change repository URL");
      const urlInput = htmlEl(content2, "input", "vvc-text-input");
      urlInput.type = "text";
      urlInput.value = this.current.displayUrl;
      const error = htmlEl(content2, "div", "vvc-inline-error");
      const actions = htmlEl(content2, "div", "vvc-modal-actions");
      buttonEl(actions, "Close", "vvc-button").addEventListener("click", () => this.close());
      const update = buttonEl(actions, "Update URL", "vvc-button");
      onAsync(update, "click", async () => {
        update.disabled = true;
        try {
          await this.plugin.git.updateRemoteUrl(urlInput.value);
          this.close();
          await this.plugin.refreshVersionControlNow();
        } catch (failure) {
          update.disabled = false;
          error.textContent = failure instanceof Error ? failure.message : "Unable to update URL.";
        }
      });
      const disconnect = buttonEl(actions, "Disconnect", "vvc-button");
      onAsync(disconnect, "click", async () => {
        disconnect.disabled = true;
        try {
          await this.plugin.git.disconnectRemote();
          this.close();
          await this.plugin.refreshVersionControlNow();
        } catch (error2) {
          disconnect.disabled = false;
          new import_obsidian13.Notice(error2 instanceof Error ? error2.message : "Could not disconnect remote.", 7e3);
        }
      });
      return;
    }
    this.showChoice();
  }
  showChoice() {
    const content2 = this.contentEl;
    content2.replaceChildren();
    htmlEl(content2, "h2", "vvc-modal-title", "Remote repository");
    htmlEl(content2, "p", "vvc-modal-copy", this.createdRepositoryUrl ? `GitHub repository already created: ${this.createdRepositoryUrl}. Connect it instead of creating again.` : this.creationOutcomeUncertain ? "GitHub creation result is uncertain. Check your GitHub account before attempting to create another repository." : "Create a GitHub repository or connect an existing Git repository. Nothing is pushed automatically.");
    const actions = htmlEl(content2, "div", "vvc-modal-actions");
    buttonEl(actions, "Cancel", "vvc-button").addEventListener("click", () => this.close());
    buttonEl(actions, "Connect existing repository", "vvc-button").addEventListener("click", () => this.showConnectEntry(this.createdRepositoryUrl));
    if (!this.createdRepositoryUrl && !this.creationOutcomeUncertain) {
      buttonEl(actions, "Create GitHub Repository", "vvc-button vvc-button-primary").addEventListener("click", () => this.showCreateEntry());
    }
  }
  showConnectEntry(prefill = "") {
    const content2 = this.contentEl;
    content2.replaceChildren();
    htmlEl(content2, "h2", "vvc-modal-title", "Connect existing repository");
    htmlEl(content2, "p", "vvc-modal-copy", "Connect origin without transferring files.");
    htmlEl(content2, "label", "vvc-field-label", "Repository URL (HTTPS or SSH)");
    const input = htmlEl(content2, "input", "vvc-text-input");
    input.type = "text";
    input.placeholder = "https://github.com/you/my-vault.git";
    input.value = prefill;
    const error = htmlEl(content2, "div", "vvc-inline-error");
    const actions = htmlEl(content2, "div", "vvc-modal-actions");
    buttonEl(actions, "Back", "vvc-button").addEventListener("click", () => this.showChoice());
    const connect = buttonEl(actions, "Connect", "vvc-button vvc-button-primary");
    onAsync(connect, "click", async () => {
      connect.disabled = true;
      error.textContent = "";
      try {
        await this.plugin.git.connectRemote(input.value);
        this.close();
        await this.plugin.refreshVersionControlNow();
      } catch (failure) {
        connect.disabled = false;
        error.textContent = failure instanceof Error ? failure.message : "Unable to connect remote.";
      }
    });
    window.setTimeout(() => input.focus(), 0);
  }
  showCreateEntry() {
    if (this.createdRepositoryUrl || this.creationOutcomeUncertain) {
      this.showChoice();
      return;
    }
    const content2 = this.contentEl;
    content2.replaceChildren();
    htmlEl(content2, "h2", "vvc-modal-title", "Create GitHub Repository");
    htmlEl(
      content2,
      "p",
      "vvc-modal-copy",
      "Create an empty repository in your signed-in GitHub account. It will be connected as origin; no files will be uploaded."
    );
    htmlEl(content2, "label", "vvc-field-label", "Repository name");
    const name2 = htmlEl(content2, "input", "vvc-text-input");
    name2.type = "text";
    name2.placeholder = "my-vault";
    htmlEl(content2, "label", "vvc-field-label", "Visibility");
    const visibility = htmlEl(content2, "select", "vvc-text-input");
    htmlEl(visibility, "option", "", "Private").value = "private";
    htmlEl(visibility, "option", "", "Public").value = "public";
    visibility.value = "private";
    const notice = htmlEl(
      content2,
      "p",
      "vvc-modal-copy",
      "Private by default. Creating a repository does not upload Git history."
    );
    visibility.addEventListener("change", () => {
      notice.textContent = visibility.value === "public" ? "Public repositories are visible to everyone. No Vault files or history will be uploaded now." : "Private by default. Creating a repository does not upload Git history.";
    });
    const error = htmlEl(content2, "div", "vvc-inline-error");
    const actions = htmlEl(content2, "div", "vvc-modal-actions vvc-github-create-actions");
    const setup = buttonEl(actions, "Set up GitHub CLI", "vvc-button");
    setup.hidden = true;
    setup.addEventListener("click", () => new GitHubCliHelpModal(this.plugin).open());
    const back = buttonEl(actions, "Back", "vvc-button");
    back.addEventListener("click", () => this.showChoice());
    const create = buttonEl(actions, "Create repository", "vvc-button vvc-button-primary");
    onAsync(create, "click", async () => {
      create.disabled = true;
      back.disabled = true;
      name2.disabled = true;
      visibility.disabled = true;
      error.replaceChildren();
      setup.hidden = true;
      try {
        const result = await this.plugin.git.createGithubRepository(
          name2.value,
          visibility.value
        );
        if (result.connected) {
          this.close();
          new import_obsidian13.Notice("GitHub repository created and connected. No files were pushed.");
          await this.plugin.refreshVersionControlNow();
          return;
        }
        this.createdRepositoryUrl = result.url;
        error.textContent = `${result.warning} URL: ${result.url}`;
        back.disabled = false;
        create.remove();
        buttonEl(actions, "Connect existing repository", "vvc-button vvc-button-primary").addEventListener("click", () => this.showConnectEntry(result.url));
      } catch (failure) {
        error.textContent = failure instanceof Error ? failure.message : "Unable to create GitHub repository.";
        if (/could not be confirmed|did not respond in time|may have created/.test(error.textContent)) {
          this.creationOutcomeUncertain = true;
          create.remove();
          buttonEl(actions, "Connect existing repository", "vvc-button").addEventListener("click", () => this.showConnectEntry());
        } else {
          create.disabled = false;
        }
        back.disabled = false;
        if (/GitHub CLI \(gh\) is not installed|GitHub CLI is not signed in/.test(error.textContent)) {
          setup.hidden = false;
        }
      } finally {
        name2.disabled = false;
        visibility.disabled = false;
      }
    });
    window.setTimeout(() => name2.focus(), 0);
  }
};
var GitHubCliHelpModal = class extends import_obsidian13.Modal {
  constructor(plugin) {
    super(plugin.app);
    this.plugin = plugin;
  }
  commandWithCopy(parent, command) {
    const row = htmlEl(parent, "div", "vvc-github-cli-command");
    htmlEl(row, "code", "vvc-github-cli-command-text", command);
    const copy = buttonEl(row, "Copy", "vvc-button vvc-github-cli-copy");
    copy.setAttribute("aria-label", `Copy ${command}`);
    onAsync(copy, "click", async () => {
      copy.disabled = true;
      try {
        await this.plugin.copyText(command);
        copy.textContent = "Copied";
        window.setTimeout(() => {
          if (copy.textContent === "Copied") copy.textContent = "Copy";
        }, 1800);
      } catch (failure) {
        new import_obsidian13.Notice(failure instanceof Error ? failure.message : "Unable to copy command.", 6e3);
      } finally {
        copy.disabled = false;
      }
    });
  }
  onOpen() {
    const content2 = this.contentEl;
    content2.replaceChildren();
    htmlEl(content2, "h2", "vvc-modal-title", "Set up GitHub CLI");
    htmlEl(
      content2,
      "p",
      "vvc-modal-copy",
      "Creating GitHub repositories requires a GitHub CLI login, separate from Git Push credentials. Install gh if needed:"
    );
    this.commandWithCopy(content2, "brew install gh");
    htmlEl(content2, "p", "vvc-modal-copy", "Sign in once in Terminal, then retry:");
    this.commandWithCopy(content2, "gh auth login");
    const actions = htmlEl(content2, "div", "vvc-modal-actions");
    buttonEl(actions, "Close", "vvc-button").addEventListener("click", () => this.close());
  }
};
var GitAuthenticationHelpModal = class extends import_obsidian13.Modal {
  constructor(plugin, method) {
    super(plugin.app);
    this.plugin = plugin;
    this.method = method;
  }
  onOpen() {
    const content2 = this.contentEl;
    content2.replaceChildren();
    htmlEl(content2, "h2", "vvc-modal-title", "Set up Git authentication");
    if (this.method === "ssh") {
      htmlEl(
        content2,
        "p",
        "vvc-modal-copy",
        "Configure an SSH key with access to this repository and load it into your SSH agent. Use your Git provider's SSH key instructions, then retry Fetch or Push."
      );
      htmlEl(content2, "div", "vvc-command-code", "ssh -T git@github.com");
      htmlEl(content2, "p", "vvc-modal-copy", "This example tests GitHub; use the host in your repository URL for other providers.");
    } else {
      htmlEl(
        content2,
        "p",
        "vvc-modal-copy",
        "Configure a system Git credential helper. Git Credential Manager supports browser sign-in; existing macOS Keychain or GitHub CLI helpers can also be used."
      );
      htmlEl(content2, "div", "vvc-command-code", "brew install --cask git-credential-manager");
      htmlEl(
        content2,
        "p",
        "vvc-modal-copy",
        "On macOS, installation normally configures Git automatically. If you already installed GCM but need to configure it, run git-credential-manager configure. Alternatively, use GitHub CLI:"
      );
      htmlEl(content2, "div", "vvc-command-code", "gh auth login");
      htmlEl(content2, "div", "vvc-command-code", "gh auth setup-git");
    }
    htmlEl(
      content2,
      "p",
      "vvc-modal-copy",
      "Use the Git executable selected in plugin settings. Credentials remain with your system Git helper, never in this plugin. Retry the operation after setup."
    );
    const actions = htmlEl(content2, "div", "vvc-modal-actions");
    buttonEl(actions, "Close", "vvc-button").addEventListener("click", () => this.close());
  }
};
function showGitAuthenticationFailure(parent, plugin, failure) {
  if (!(failure instanceof RemoteGitAuthenticationError)) return false;
  htmlEl(parent, "span", "vvc-inline-error", failure.message);
  buttonEl(parent, "Set up authentication", "vvc-link-button").addEventListener("click", () => {
    new GitAuthenticationHelpModal(plugin, failure.method).open();
  });
  return true;
}
var ConfirmExcludeFilesModal = class extends import_obsidian13.Modal {
  constructor(plugin, files, batch, onDone) {
    super(plugin.app);
    this.plugin = plugin;
    this.files = files;
    this.batch = batch;
    this.onDone = onDone;
  }
  onOpen() {
    const content2 = this.contentEl;
    content2.replaceChildren();
    const tracked = this.files.reduce((count, file) => count + (file.trackedFiles ?? (file.tracked ? 1 : 0)), 0);
    const folder = !this.batch && this.files[0]?.directory;
    htmlEl(
      content2,
      "h2",
      "vvc-modal-title",
      this.batch ? "Exclude files and folders from Git" : folder ? "Stop tracking folder" : "Stop tracking file"
    );
    const list = htmlEl(content2, "div", "vvc-ignore-confirm-files");
    for (const file of this.files.slice(0, 8)) {
      htmlEl(list, "div", "vvc-ignore-confirm-name", file.path + (file.directory ? "/" : ""));
    }
    if (this.files.length > 8) htmlEl(list, "div", "vvc-modal-copy", `And ${this.files.length - 8} more items.`);
    htmlEl(
      content2,
      "p",
      "vvc-modal-copy",
      this.batch ? `${tracked} tracked ${tracked === 1 ? "file" : "files"} within the ${this.files.length} selected items will stop being tracked. Ignore rules will be added to .gitignore.` : folder ? `Git will stop tracking ${tracked} ${tracked === 1 ? "file" : "files"} within this folder and ignore the entire folder.` : "Git will stop tracking this file and add it to .gitignore."
    );
    htmlEl(
      content2,
      "p",
      "vvc-modal-copy",
      "Local files will be kept. Previous versions remain in Git history. Committing the removal can also remove tracked copies when another device pulls it."
    );
    htmlEl(content2, "p", "vvc-modal-copy", "No commit or push will be performed. Only the new ignore rules and tracked-file removals will be staged.");
    const error = htmlEl(content2, "div", "vvc-inline-error");
    const actions = htmlEl(content2, "div", "vvc-modal-actions");
    buttonEl(actions, "Cancel", "vvc-button").addEventListener("click", () => this.close());
    const confirm = buttonEl(actions, this.batch ? "Exclude selected items" : "Stop tracking", "vvc-button vvc-button-primary");
    onAsync(confirm, "click", async () => {
      confirm.disabled = true;
      try {
        const result = await this.plugin.git.ignoreFiles(this.files.map((file) => file.path));
        this.close();
        this.onDone?.();
        this.plugin.showIgnoreResult(result);
        await this.plugin.refreshVersionControlNow();
      } catch (failure) {
        confirm.disabled = false;
        error.textContent = failure instanceof Error ? failure.message : String(failure);
      }
    });
  }
};
var IgnoreFilesModal = class extends import_obsidian13.Modal {
  constructor(plugin) {
    super(plugin.app);
    this.plugin = plugin;
    this.selected = /* @__PURE__ */ new Set();
  }
  onOpen() {
    const content2 = this.contentEl;
    content2.replaceChildren();
    htmlEl(content2, "h2", "vvc-modal-title", "Ignore files and folders from Git");
    htmlEl(content2, "p", "vvc-modal-copy", "Search and select Vault files or folders. Selecting a folder includes all its contents. Local files will not be deleted.");
    const search = htmlEl(content2, "input", "vvc-text-input");
    search.type = "search";
    search.value = "";
    search.placeholder = "Search Vault files or folders\u2026";
    search.setAttribute("aria-label", "Search Vault files or folders");
    const files = this.plugin.app.vault.getFiles().map((file) => ({ path: file.path, directory: false })).filter((entry) => entry.path !== ".gitignore" && !this.plugin.isHistoryPreviewFilePath(entry.path));
    const folders = (this.plugin.app.vault.getAllLoadedFiles?.() || []).filter((entry) => entry instanceof import_obsidian13.TFolder && entry.path && entry.path !== "/").map((entry) => ({ path: entry.path, directory: true }));
    const allPaths = [...files, ...folders].sort((a, b) => a.path.localeCompare(b.path));
    const count = htmlEl(content2, "div", "vvc-ignore-count");
    const list = htmlEl(content2, "div", "vvc-ignore-file-list");
    const error = htmlEl(content2, "div", "vvc-inline-error");
    const actions = htmlEl(content2, "div", "vvc-modal-actions");
    buttonEl(actions, "Cancel", "vvc-button").addEventListener("click", () => this.close());
    const exclude = buttonEl(actions, "Exclude selected items", "vvc-button vvc-button-primary");
    const render = () => {
      list.replaceChildren();
      const query = search.value.trim().toLocaleLowerCase();
      const matching = allPaths.filter((entry) => entry.path.toLocaleLowerCase().includes(query));
      for (const entry of matching.slice(0, 100)) {
        const filePath = entry.path;
        const row = htmlEl(list, "label", "vvc-ignore-file-row");
        const checkbox = htmlEl(row, "input");
        checkbox.type = "checkbox";
        checkbox.checked = this.selected.has(filePath);
        htmlEl(row, "span", "vvc-ignore-file-path", filePath + (entry.directory ? "/" : ""));
        checkbox.addEventListener("change", () => {
          if (checkbox.checked) this.selected.add(filePath);
          else this.selected.delete(filePath);
          count.textContent = `${this.selected.size} items selected \xB7 ${matching.length} matching` + (matching.length > 100 ? " (showing first 100)" : "");
          exclude.disabled = this.selected.size === 0;
        });
      }
      count.textContent = `${this.selected.size} items selected \xB7 ${matching.length} matching` + (matching.length > 100 ? " (showing first 100)" : "");
      exclude.disabled = this.selected.size === 0;
    };
    search.addEventListener("input", render);
    onAsync(exclude, "click", async () => {
      exclude.disabled = true;
      error.textContent = "";
      const paths = [...this.selected];
      try {
        const inspected = await this.plugin.git.inspectIgnoreFiles(paths);
        if (this.plugin.needsIgnoreConfirmation(inspected)) {
          new ConfirmExcludeFilesModal(this.plugin, inspected, true).open();
          this.close();
          return;
        }
        const result = await this.plugin.git.ignoreFiles(paths);
        this.close();
        this.plugin.showIgnoreResult(result);
        await this.plugin.refreshVersionControlNow();
      } catch (failure) {
        error.textContent = failure instanceof Error ? failure.message : String(failure);
        exclude.disabled = false;
      }
    });
    render();
    window.setTimeout(() => search.focus(), 0);
  }
};
var FirstPushModal = class extends import_obsidian13.Modal {
  constructor(plugin, branch, displayUrl, onConfirm) {
    super(plugin.app);
    this.plugin = plugin;
    this.branch = branch;
    this.displayUrl = displayUrl;
    this.onConfirm = onConfirm;
  }
  onOpen() {
    const content2 = this.contentEl;
    content2.replaceChildren();
    htmlEl(content2, "h2", "vvc-modal-title", "Push to remote repository?");
    htmlEl(
      content2,
      "p",
      "vvc-modal-copy",
      `Push ${this.branch} to origin (${this.displayUrl}). Git will upload the complete reachable commit history, including files deleted in later commits. Check for private notes or credentials first.`
    );
    const error = htmlEl(content2, "div", "vvc-inline-error");
    const actions = htmlEl(content2, "div", "vvc-modal-actions");
    buttonEl(actions, "Cancel", "vvc-button").addEventListener("click", () => this.close());
    const confirm = buttonEl(actions, "Push", "vvc-button vvc-button-primary");
    onAsync(confirm, "click", async () => {
      confirm.disabled = true;
      try {
        await this.onConfirm();
        this.close();
      } catch (failure) {
        confirm.disabled = false;
        error.replaceChildren();
        if (!showGitAuthenticationFailure(error, this.plugin, failure)) {
          error.textContent = failure instanceof Error ? failure.message : "Push failed.";
        }
      }
    });
  }
};
var InitialCommitIdentityModal = class extends import_obsidian13.Modal {
  constructor(plugin, initialName, initialEmail, onConfirm) {
    super(plugin.app);
    this.plugin = plugin;
    this.initialName = initialName;
    this.initialEmail = initialEmail;
    this.onConfirm = onConfirm;
  }
  onOpen() {
    const content2 = this.contentEl;
    content2.replaceChildren();
    htmlEl(content2, "h2", "vvc-modal-title", "Set Git author for this Vault");
    htmlEl(
      content2,
      "p",
      "vvc-modal-copy",
      "Git needs an author name and email before Vault Version Control can create the initial commit. These values will be saved for this Vault."
    );
    htmlEl(content2, "label", "vvc-field-label", "Author name");
    const nameInput = htmlEl(content2, "input", "vvc-text-input");
    nameInput.type = "text";
    nameInput.value = this.initialName;
    nameInput.placeholder = "Your name";
    htmlEl(content2, "label", "vvc-field-label", "Author email");
    const emailInput = htmlEl(content2, "input", "vvc-text-input");
    emailInput.type = "email";
    emailInput.value = this.initialEmail;
    emailInput.placeholder = "you@example.com";
    const errorEl = htmlEl(content2, "div", "vvc-inline-error");
    const actions = htmlEl(content2, "div", "vvc-modal-actions");
    const cancel = buttonEl(actions, "Cancel", "vvc-button");
    const create = buttonEl(actions, "Save and create initial commit", "vvc-button vvc-button-primary");
    cancel.addEventListener("click", () => this.close());
    onAsync(create, "click", async () => {
      const name2 = nameInput.value.trim();
      const email = emailInput.value.trim();
      errorEl.textContent = "";
      if (!name2 || !email) {
        errorEl.textContent = "Enter both an author name and email.";
        return;
      }
      create.disabled = true;
      try {
        this.plugin.settings.identityMode = "vault";
        this.plugin.settings.authorName = name2;
        this.plugin.settings.authorEmail = email;
        await this.plugin.saveSettings();
        await this.plugin.git.setLocalIdentity(name2, email);
        await this.onConfirm(name2, email);
        this.close();
      } catch (error) {
        create.disabled = false;
        errorEl.textContent = error instanceof Error ? error.message : String(error);
      }
    });
    window.setTimeout(() => (this.initialName ? emailInput : nameInput).focus(), 0);
  }
};
var ConfirmRestoreModal = class extends import_obsidian13.Modal {
  constructor(app, filePath, commit, onConfirm) {
    super(app);
    this.filePath = filePath;
    this.commit = commit;
    this.onConfirm = onConfirm;
  }
  onOpen() {
    const content2 = this.contentEl;
    content2.replaceChildren();
    htmlEl(content2, "h2", "vvc-modal-title", "Use historical file version?");
    htmlEl(
      content2,
      "p",
      "vvc-modal-copy",
      `${this.filePath} has uncommitted changes. Using ${this.commit.shortHash} will replace the working-tree contents and unstage any staged changes for this file. The current branch and committed history are not changed.`
    );
    const actions = htmlEl(content2, "div", "vvc-modal-actions");
    const cancel = buttonEl(actions, "Cancel", "vvc-button");
    const restore = buttonEl(actions, "Use this version", "vvc-button vvc-button-primary");
    cancel.addEventListener("click", () => this.close());
    onAsync(restore, "click", async () => {
      restore.disabled = true;
      try {
        await this.onConfirm();
        this.close();
      } catch (error) {
        restore.disabled = false;
        showRestoreFailure(error);
      }
    });
  }
};
var ViewCommitMessageModal = class extends import_obsidian13.Modal {
  constructor(plugin, commit) {
    super(plugin.app);
    this.plugin = plugin;
    this.commit = commit;
  }
  onOpen() {
    this.modalEl.classList.add("vvc-view-commit-modal");
    const content2 = this.contentEl;
    content2.replaceChildren();
    htmlEl(content2, "h2", "vvc-modal-title", "Commit message");
    htmlEl(
      content2,
      "p",
      "vvc-modal-copy",
      [this.commit.shortHash, this.commit.timestamp ? formatDate(this.commit.timestamp) : ""].filter(Boolean).join(" \xB7 ")
    );
    const messageEl = htmlEl(content2, "pre", "vvc-view-commit-message", "Loading commit message\u2026");
    messageEl.setAttribute("aria-label", "Full commit message");
    const error = htmlEl(content2, "div", "vvc-inline-error");
    error.setAttribute("role", "alert");
    const actions = htmlEl(content2, "div", "vvc-modal-actions");
    const copy = buttonEl(actions, "Copy message", "vvc-button");
    copy.disabled = true;
    const close = buttonEl(actions, "Close", "vvc-button");
    close.addEventListener("click", () => this.close());
    let fullMessage = null;
    void this.plugin.git.commitMessage(this.commit.hash).then((message) => {
      if (!this.contentEl.isConnected) return;
      fullMessage = message;
      messageEl.textContent = message || "(no commit message)";
      copy.disabled = false;
    }).catch((reason) => {
      if (!this.contentEl.isConnected) return;
      messageEl.textContent = "Unable to load commit message.";
      error.textContent = reason instanceof Error ? reason.message : String(reason);
    });
    onAsync(copy, "click", async () => {
      if (fullMessage === null) return;
      try {
        await this.plugin.copyText(fullMessage);
        new import_obsidian13.Notice("Commit message copied.");
      } catch (reason) {
        error.textContent = reason instanceof Error ? reason.message : String(reason);
      }
    });
  }
};
var EditCommitMessageModal = class extends import_obsidian13.Modal {
  constructor(plugin, commit) {
    super(plugin.app);
    this.plugin = plugin;
    this.commit = commit;
  }
  onOpen() {
    const content2 = this.contentEl;
    content2.replaceChildren();
    htmlEl(content2, "h2", "vvc-modal-title", "Edit commit message");
    const explanation = htmlEl(content2, "p", "vvc-modal-copy");
    htmlEl(explanation, "span", "", "Edit the latest commit ");
    htmlEl(explanation, "code", "", `(${this.commit.shortHash})`);
    htmlEl(explanation, "span", "", " message. The commit hash will change, but file contents will not.");
    const label = htmlEl(content2, "label", "vvc-field-label", "Commit message");
    const input = htmlEl(content2, "textarea", "vvc-text-input vvc-edit-commit-message");
    input.rows = 4;
    input.disabled = true;
    const id2 = `vvc-reword-${this.commit.shortHash}`;
    input.id = id2;
    label.htmlFor = id2;
    const error = htmlEl(content2, "div", "vvc-inline-error");
    error.setAttribute("role", "alert");
    const actions = htmlEl(content2, "div", "vvc-modal-actions");
    const cancel = buttonEl(actions, "Cancel", "vvc-button");
    const save = buttonEl(actions, "Save message", "vvc-button vvc-button-primary");
    save.disabled = true;
    cancel.addEventListener("click", () => this.close());
    let originalMessage = "";
    let editable = false;
    input.addEventListener("input", () => {
      save.disabled = !editable || !input.value.trim() || input.value.trim() === originalMessage.trim();
      if (editable) error.textContent = "";
    });
    void this.plugin.git.commitMessage(this.commit.hash).then(async (message) => {
      if (!this.contentEl.isConnected) return;
      originalMessage = message;
      input.value = message;
      input.disabled = false;
      input.readOnly = true;
      try {
        await this.plugin.git.editableHeadCommit(this.commit.hash);
        if (!this.contentEl.isConnected) return;
        editable = true;
        input.readOnly = false;
        window.setTimeout(() => input.focus(), 0);
      } catch (reason) {
        if (this.contentEl.isConnected) {
          error.textContent = reason instanceof Error ? reason.message : String(reason);
        }
      }
    }).catch((reason) => {
      if (this.contentEl.isConnected) {
        error.textContent = reason instanceof Error ? reason.message : String(reason);
      }
    });
    onAsync(save, "click", async () => {
      if (save.disabled) return;
      save.disabled = true;
      error.textContent = "";
      try {
        await this.plugin.git.rewordHeadCommit(this.commit.hash, input.value);
        this.close();
        new import_obsidian13.Notice("Commit message updated. The commit hash has changed.");
        await this.plugin.refreshVersionControlNow();
      } catch (reason) {
        error.textContent = reason instanceof Error ? reason.message : String(reason);
        save.disabled = false;
      }
    });
  }
};
var StartFromVersionModal = class extends import_obsidian13.Modal {
  constructor(plugin, commit) {
    super(plugin.app);
    this.plugin = plugin;
    this.commit = commit;
  }
  onOpen() {
    const content2 = this.contentEl;
    content2.replaceChildren();
    htmlEl(content2, "h2", "vvc-modal-title", "Start from this version");
    htmlEl(
      content2,
      "p",
      "vvc-modal-copy",
      `Create a new branch from ${this.commit.shortHash || "the selected commit"}. Existing commits and branches remain unchanged.`
    );
    const label = htmlEl(content2, "label", "vvc-field-label", "Branch name");
    const input = htmlEl(content2, "input", "vvc-text-input");
    input.type = "text";
    const initialName = `from-${(this.commit.shortHash || "version").replace(/[^A-Za-z0-9._-]/g, "-")}`;
    input.value = initialName;
    void this.plugin.makeDefaultBranchName(this.commit.shortHash || "version").then((name2) => {
      if (input.value === initialName) input.value = name2;
    });
    label.htmlFor = "";
    const errorEl = htmlEl(content2, "div", "vvc-inline-error");
    const actions = htmlEl(content2, "div", "vvc-modal-actions");
    const cancel = buttonEl(actions, "Cancel", "vvc-button");
    const create = buttonEl(actions, "Create and switch", "vvc-button vvc-button-primary");
    cancel.addEventListener("click", () => this.close());
    onAsync(create, "click", async () => {
      const branchName = input.value.trim();
      errorEl.textContent = "";
      if (!branchName) {
        errorEl.textContent = "Enter a branch name.";
        return;
      }
      create.disabled = true;
      try {
        if (!await this.plugin.git.isClean()) {
          throw new Error("Working tree not clean: commit the current changes before starting from a historical version.");
        }
        await this.plugin.git.createBranchFromCommit(branchName, this.commit.hash || "");
        new import_obsidian13.Notice(`Switched to new branch: ${branchName}`);
        this.close();
        await this.plugin.refreshVersionControlNow();
      } catch (error) {
        create.disabled = false;
        errorEl.textContent = gitFailureNotice(error, "branch");
      }
    });
    window.setTimeout(() => input.focus(), 0);
  }
};
function parseDiffSource(value) {
  if (!isRecord(value)) return null;
  if (value.kind === "working-tree" && typeof value.filePath === "string") {
    return workingTreeDiffSource(value.filePath, typeof value.tracked === "boolean" ? value.tracked : void 0);
  }
  if (value.kind === "revision" && typeof value.filePath === "string" && typeof value.pathAtCommit === "string" && typeof value.hash === "string") {
    return {
      kind: "revision",
      filePath: value.filePath,
      pathAtCommit: value.pathAtCommit,
      hash: value.hash,
      shortHash: typeof value.shortHash === "string" && value.shortHash ? value.shortHash : value.hash.slice(0, 7),
      timestamp: Number(value.timestamp || 0),
      // Preserve the event classification through Obsidian's view state.
      // Otherwise a removed commit is incorrectly read as a file blob.
      absentAtCommit: value.absentAtCommit === true
    };
  }
  return null;
}
function inlineSegments(left, right) {
  if (left === right) return [[{ text: left, changed: false }], [{ text: right, changed: false }]];
  let prefix = 0;
  const minLength = Math.min(left.length, right.length);
  while (prefix < minLength && left[prefix] === right[prefix]) prefix += 1;
  let suffix = 0;
  while (suffix < left.length - prefix && suffix < right.length - prefix && left[left.length - 1 - suffix] === right[right.length - 1 - suffix]) {
    suffix += 1;
  }
  const make = (value) => {
    const segments = [];
    if (prefix > 0) segments.push({ text: value.slice(0, prefix), changed: false });
    const middleEnd = suffix > 0 ? value.length - suffix : value.length;
    if (middleEnd > prefix) segments.push({ text: value.slice(prefix, middleEnd), changed: true });
    if (suffix > 0) segments.push({ text: value.slice(value.length - suffix), changed: false });
    if (!segments.length) segments.push({ text: value, changed: true });
    return segments;
  };
  return [make(left), make(right)];
}
function parseUnifiedDiff(diffText) {
  if (!diffText.trim()) return [];
  const rows = [];
  const lines = diffText.split(/\r?\n/);
  let leftLine = 0;
  let rightLine = 0;
  let inHunk = false;
  let sawHunk = false;
  let removed = [];
  let added = [];
  const flushChanges = () => {
    const count = Math.max(removed.length, added.length);
    for (let i = 0; i < count; i += 1) {
      const left = removed[i];
      const right = added[i];
      if (left && right) {
        const [leftSegments, rightSegments] = inlineSegments(left.text, right.text);
        left.segments = leftSegments;
        right.segments = rightSegments;
        rows.push({ kind: "changed", left, right });
      } else if (left) {
        rows.push({ kind: "removed", left });
      } else if (right) {
        rows.push({ kind: "added", right });
      }
    }
    removed = [];
    added = [];
  };
  for (const line of lines) {
    const hunk = line.match(/^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/);
    if (hunk) {
      flushChanges();
      if (sawHunk) rows.push({ kind: "separator" });
      leftLine = Number(hunk[1]);
      rightLine = Number(hunk[2]);
      inHunk = true;
      sawHunk = true;
      continue;
    }
    if (!inHunk) continue;
    if (line.startsWith("\\ No newline at end of file")) continue;
    if (line.startsWith(" ")) {
      flushChanges();
      rows.push({
        kind: "equal",
        left: { lineNumber: leftLine, text: line.slice(1) },
        right: { lineNumber: rightLine, text: line.slice(1) }
      });
      leftLine += 1;
      rightLine += 1;
      continue;
    }
    if (line.startsWith("-")) {
      removed.push({ lineNumber: leftLine, text: line.slice(1) });
      leftLine += 1;
      continue;
    }
    if (line.startsWith("+")) {
      added.push({ lineNumber: rightLine, text: line.slice(1) });
      rightLine += 1;
      continue;
    }
  }
  flushChanges();
  return rows;
}
var DiffView = class extends import_obsidian13.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.state = { left: null, right: null, diffText: "", wrapLines: true };
    this.resizeObserver = null;
    this.diffBodyEl = null;
    this.overviewEl = null;
    this.overviewViewportEl = null;
    this.diffRows = null;
    this.diffWindowSize = DIFF_PAGE_ROWS;
    this.diffWindowGeneration = 0;
    this.diffJumpId = 0;
    this.diffJumpTimer = null;
    this.diffJumpHint = null;
    this.overviewRaf = null;
    this.horizontalMeasureRaf = null;
    this.horizontalScrollRaf = null;
    this.pendingHorizontalDelta = 0;
    this.horizontalOffset = 0;
    this.maxHorizontalOffset = 0;
    this.horizontalVisibilityObserver = null;
    this.visibleHorizontalContents = /* @__PURE__ */ new Set();
    this.headerCenterEl = null;
    this.headerEl = null;
    this.wrapActionEl = null;
    this.comparisonRequestId = 0;
    this.comparisonRunning = false;
    this.comparisonCompleted = false;
    this.comparisonIdentical = false;
    this.diffWindowStart = 0;
    this.diffWindowEnd = 0;
    this.diffWindowBusy = false;
    this.diffRowHeight = 28;
    this.diffRowHeightMeasured = false;
    this.lastDiffTypographySignature = "";
    this.diffTopSpacer = null;
    this.diffBottomSpacer = null;
    this.diffScrollRaf = null;
    this.progressOverlayEl = null;
    this.progressMessageEl = null;
    this.progressDetailEl = null;
    this.progressMetaEl = null;
    this.progressBarEl = null;
    this.progressStartedAt = 0;
    this.progressTimer = null;
    this.plugin = plugin;
  }
  getViewType() {
    return DIFF_VIEW_TYPE;
  }
  getDisplayText() {
    const left = this.state.left;
    const right = this.state.right;
    if (!left || !right) return "Compare files";
    const sameFile2 = left.filePath === right.filePath;
    if (sameFile2) {
      return `Diff: ${path6.basename(left.filePath)} \xB7 ${diffSourceLabel(left)} \u2194 ${diffSourceLabel(right)}`;
    }
    return `Diff: ${path6.basename(left.filePath)} \u2194 ${path6.basename(right.filePath)}`;
  }
  getIcon() {
    return "diff";
  }
  getState() {
    return {
      left: this.state.left,
      right: this.state.right,
      wrapLines: this.state.wrapLines !== false
    };
  }
  async setState(state, result) {
    await super.setState(state, result);
    const legacyLeft = typeof state?.fileA === "string" && state.fileA ? workingTreeDiffSource(state.fileA) : null;
    const legacyRight = typeof state?.fileB === "string" && state.fileB ? workingTreeDiffSource(state.fileB) : null;
    this.state = {
      left: parseDiffSource(state?.left) || legacyLeft,
      right: parseDiffSource(state?.right) || legacyRight,
      diffText: typeof state?.diffText === "string" ? state.diffText : "",
      wrapLines: state?.wrapLines !== false
    };
    this.comparisonRequestId += 1;
    this.comparisonRunning = false;
    this.comparisonCompleted = false;
    this.diffWindowGeneration += 1;
    this.comparisonIdentical = false;
    this.diffJumpId += 1;
    this.clearDiffJumpHint();
    this.diffRows = null;
    this.diffWindowBusy = false;
    if (this.diffScrollRaf !== null) window.cancelAnimationFrame(this.diffScrollRaf);
    this.diffScrollRaf = null;
    this.stopProgressTimer();
    refreshLeafHeader(this.leaf);
    this.updateNativeHeader();
    if (!this.state.left || !this.state.right || !this.plugin.git?.canAutoRestoreDiff) {
      this.render();
      return;
    }
    const requestId = this.comparisonRequestId;
    this.comparisonRunning = true;
    this.progressStartedAt = Date.now();
    this.renderProgress({
      step: 1,
      totalSteps: 4,
      message: "Restoring comparison\u2026",
      detail: "Checking document size"
    });
    this.startProgressTimer();
    window.setTimeout(() => {
      if (requestId !== this.comparisonRequestId) return;
      void this.autoRestoreSmallComparison(requestId);
    }, 0);
  }
  async autoRestoreSmallComparison(requestId) {
    if (!this.state.left || !this.state.right) return;
    let small = false;
    try {
      small = await this.plugin.git.canAutoRestoreDiff(this.state.left, this.state.right);
    } catch {
    }
    if (requestId !== this.comparisonRequestId) return;
    this.comparisonRunning = false;
    this.stopProgressTimer();
    if (small) {
      this.startComparison(true);
    } else {
      this.render();
      this.updateNativeHeader();
    }
  }
  startComparison(forceReload = false) {
    if (!this.state.left || !this.state.right) return;
    const requestId = ++this.comparisonRequestId;
    if (forceReload) this.state.diffText = "";
    this.diffWindowStart = 0;
    this.diffWindowEnd = 0;
    this.diffWindowBusy = false;
    this.diffWindowSize = DIFF_PAGE_ROWS;
    this.diffWindowGeneration += 1;
    this.diffJumpId += 1;
    this.clearDiffJumpHint();
    this.diffRows = null;
    this.diffRowHeight = 28;
    this.diffRowHeightMeasured = false;
    this.lastDiffTypographySignature = "";
    this.diffTopSpacer = null;
    this.diffBottomSpacer = null;
    if (this.diffScrollRaf !== null) window.cancelAnimationFrame(this.diffScrollRaf);
    this.diffScrollRaf = null;
    this.comparisonCompleted = false;
    this.comparisonRunning = true;
    this.updateWrapAction();
    this.comparisonIdentical = false;
    this.progressStartedAt = Date.now();
    this.stopProgressTimer();
    this.renderProgress({
      step: this.state.diffText ? 4 : 1,
      totalSteps: 4,
      message: this.state.diffText ? "Preparing comparison view\u2026" : "Starting comparison\u2026",
      detail: this.state.diffText ? "Processing comparison result" : "Initializing"
    });
    this.startProgressTimer();
    window.setTimeout(() => {
      void this.loadAndRenderComparison(requestId);
    }, 0);
  }
  async loadAndRenderComparison(requestId) {
    try {
      if (!this.state.left || !this.state.right) return;
      if (!this.state.diffText) {
        this.state.diffText = await this.plugin.git.diffSources(
          this.state.left,
          this.state.right,
          (progress) => {
            if (requestId !== this.comparisonRequestId) return;
            this.updateProgress(progress);
          }
        );
      }
      if (requestId !== this.comparisonRequestId) return;
      await this.renderDiffIncrementally(requestId);
      if (requestId === this.comparisonRequestId) this.comparisonCompleted = true;
    } catch (error) {
      if (requestId !== this.comparisonRequestId) return;
      this.comparisonRunning = false;
      this.comparisonCompleted = false;
      this.stopProgressTimer();
      this.progressOverlayEl?.remove();
      this.clearProgressRefs();
      this.state.diffText = "";
      const message = error instanceof Error ? error.message : String(error);
      refreshLeafHeader(this.leaf);
      this.render(message);
      this.updateNativeHeader();
    }
  }
  async onOpen() {
    this.installNativeHeaderControls();
    if (!this.comparisonRunning) this.render();
    this.updateNativeHeader();
    this.resizeObserver = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width || 0;
      this.contentEl.classList.toggle("is-narrow", width > 0 && width < 760);
      this.measureHorizontalRange();
      this.scheduleOverviewUpdate();
    });
    this.resizeObserver.observe(this.contentEl);
  }
  async onClose() {
    this.comparisonRequestId += 1;
    this.comparisonRunning = false;
    this.stopProgressTimer();
    this.clearProgressRefs();
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    if (this.overviewRaf !== null) window.cancelAnimationFrame(this.overviewRaf);
    if (this.horizontalMeasureRaf !== null) window.cancelAnimationFrame(this.horizontalMeasureRaf);
    if (this.horizontalScrollRaf !== null) window.cancelAnimationFrame(this.horizontalScrollRaf);
    if (this.diffScrollRaf !== null) window.cancelAnimationFrame(this.diffScrollRaf);
    this.horizontalVisibilityObserver?.disconnect();
    this.horizontalVisibilityObserver = null;
    this.visibleHorizontalContents.clear();
    this.pendingHorizontalDelta = 0;
    this.overviewRaf = null;
    this.horizontalMeasureRaf = null;
    this.horizontalScrollRaf = null;
    this.diffBodyEl = null;
    this.diffScrollRaf = null;
    this.diffWindowBusy = false;
    this.diffTopSpacer = null;
    this.diffBottomSpacer = null;
    this.overviewEl = null;
    this.overviewViewportEl = null;
    this.diffRows = null;
    this.headerCenterEl?.remove();
    this.headerCenterEl = null;
    this.wrapActionEl?.remove();
    this.wrapActionEl = null;
    this.headerEl?.classList.remove("vvc-diff-native-header");
    this.headerEl = null;
  }
  onPaneMenu(menu, _source) {
    if (!this.comparisonCompleted || this.comparisonIdentical) return;
    const gridLines = this.plugin.settings.diffGridLines !== false;
    menu.addItem((item) => {
      item.setTitle("Grid lines").setChecked(gridLines).onClick(async () => {
        this.plugin.settings.diffGridLines = !gridLines;
        this.contentEl.classList.toggle("is-gridless", this.plugin.settings.diffGridLines === false);
        await this.plugin.saveSettings();
        this.scheduleOverviewUpdate();
      });
    });
  }
  refreshTypography() {
    const content2 = this.contentEl;
    const typography = this.plugin.resolveMarkdownTypography(content2);
    const values = {
      "--vvc-diff-font-family": typography?.fontFamily,
      "--vvc-diff-font-size": typography?.fontSize,
      "--vvc-diff-font-weight": typography?.fontWeight,
      "--vvc-diff-line-height": typography?.lineHeight,
      "--vvc-diff-letter-spacing": typography?.letterSpacing
    };
    for (const [name2, value] of Object.entries(values)) {
      if (value) content2.style.setProperty(name2, value);
      else content2.style.removeProperty(name2);
    }
    this.refreshVirtualRowHeight();
    this.measureHorizontalRange();
    this.scheduleOverviewUpdate();
  }
  diffTypographySignature(body) {
    const style = window.getComputedStyle(body);
    return [style.fontFamily, style.fontSize, style.fontWeight, style.lineHeight, style.letterSpacing].join("|");
  }
  refreshVirtualRowHeight() {
    const body = this.diffBodyEl;
    if (!body?.isConnected || !this.diffRowHeightMeasured || !this.diffTopSpacer || !this.diffBottomSpacer) return;
    const signature = this.diffTypographySignature(body);
    if (signature === this.lastDiffTypographySignature) return;
    this.lastDiffTypographySignature = signature;
    const rows = body.querySelectorAll(".vvc-diff-row, .vvc-diff-separator");
    if (!rows.length) return;
    const height = Array.from(rows).reduce((total2, row) => total2 + row.offsetHeight, 0) / rows.length;
    if (height <= 0) return;
    const oldTop = this.diffTopSpacer.offsetHeight;
    const previousScrollTop = body.scrollTop;
    this.diffRowHeight = Math.max(16, Math.min(160, height));
    const newTop = this.diffWindowStart * this.diffRowHeight;
    this.diffTopSpacer.style.height = `${newTop}px`;
    this.diffBottomSpacer.style.height = `${Math.max(0, (this.diffRows?.length ?? this.diffWindowEnd) - this.diffWindowEnd) * this.diffRowHeight}px`;
    body.scrollTop = previousScrollTop + newTop - oldTop;
  }
  installNativeHeaderControls() {
    window.requestAnimationFrame(() => this.updateNativeHeader());
  }
  ensureWrapAction(header) {
    const viewActions = header.querySelector(".view-actions");
    if (!viewActions) {
      this.wrapActionEl = null;
      return;
    }
    let action2 = viewActions.querySelector(".vvc-diff-wrap-native-action");
    if (!action2) {
      action2 = createEl("button");
      action2.type = "button";
      action2.className = "clickable-icon view-action vvc-diff-wrap-native-action";
      action2.setAttribute("aria-label", "Toggle line wrapping");
      (0, import_obsidian13.setIcon)(action2, "wrap-text");
      htmlEl(action2, "span", "vvc-diff-wrap-action-label", "Wrap");
      action2.addEventListener("click", () => this.toggleWrap());
      viewActions.prepend(action2);
    }
    this.wrapActionEl = action2;
    this.updateWrapAction();
  }
  updateNativeHeader() {
    const leafContent = this.contentEl.closest(".workspace-leaf-content");
    const header = leafContent?.querySelector(".view-header");
    if (!header) {
      this.wrapActionEl = null;
      return;
    }
    this.ensureWrapAction(header);
    if (this.headerEl !== header) {
      this.headerCenterEl?.remove();
      this.headerEl?.classList.remove("vvc-diff-native-header");
      this.headerEl = header;
      header.classList.add("vvc-diff-native-header");
      this.headerCenterEl = htmlEl(header, "div", "vvc-diff-header-center");
    }
    if (!this.headerCenterEl) return;
    this.headerCenterEl.replaceChildren();
    const leftSource = this.state.left;
    const rightSource = this.state.right;
    const left = htmlEl(this.headerCenterEl, "div", "vvc-diff-header-file");
    htmlEl(left, "span", "vvc-diff-header-label", "A");
    const leftText = htmlEl(left, "div", "vvc-diff-header-file-text");
    const leftName = htmlEl(leftText, "span", "vvc-diff-header-file-name", leftSource ? path6.basename(leftSource.filePath) : "File A");
    leftName.title = leftSource?.filePath || "File A";
    if (leftSource) htmlEl(leftText, "span", "vvc-diff-header-version", diffSourceDetail(leftSource));
    htmlEl(this.headerCenterEl, "span", "vvc-diff-header-arrow", "\u2194");
    const right = htmlEl(this.headerCenterEl, "div", "vvc-diff-header-file");
    htmlEl(right, "span", "vvc-diff-header-label", "B");
    const rightText = htmlEl(right, "div", "vvc-diff-header-file-text");
    const rightName = htmlEl(rightText, "span", "vvc-diff-header-file-name", rightSource ? path6.basename(rightSource.filePath) : "File B");
    rightName.title = rightSource?.filePath || "File B";
    if (rightSource) htmlEl(rightText, "span", "vvc-diff-header-version", diffSourceDetail(rightSource));
    this.updateWrapAction();
  }
  updateWrapAction() {
    if (!this.wrapActionEl) return;
    const wrapped = this.state.wrapLines !== false;
    this.wrapActionEl.classList.toggle("is-active", wrapped);
    this.wrapActionEl.classList.toggle("is-hidden", !this.comparisonCompleted || this.comparisonRunning || this.comparisonIdentical);
    this.wrapActionEl.setAttribute("aria-pressed", wrapped ? "true" : "false");
    this.wrapActionEl.setAttribute("aria-label", wrapped ? "Disable line wrapping" : "Enable line wrapping");
    this.wrapActionEl.title = wrapped ? "Disable line wrapping" : "Enable line wrapping";
  }
  toggleWrap() {
    this.state.wrapLines = this.state.wrapLines === false;
    const content2 = this.contentEl;
    content2.classList.toggle("is-nowrap", this.state.wrapLines === false);
    content2.classList.toggle("is-wrap", this.state.wrapLines !== false);
    this.updateWrapAction();
    this.pendingHorizontalDelta = 0;
    if (this.state.wrapLines !== false) {
      this.horizontalOffset = 0;
      for (const element of Array.from(content2.querySelectorAll(".vvc-diff-code-content"))) {
        element.style.removeProperty("transform");
      }
    } else {
      if (this.diffBodyEl) this.installHorizontalVisibilityObserver(this.diffBodyEl);
      this.applyHorizontalOffsetToVisible();
      this.measureHorizontalRange();
    }
    this.scheduleOverviewUpdate();
  }
  renderCell(parent, side, cell) {
    const element = htmlEl(parent, "div", `vvc-diff-cell vvc-diff-cell-${side}${cell ? "" : " is-empty"}`);
    const number2 = htmlEl(element, "div", "vvc-diff-line-number", cell?.lineNumber == null ? "" : String(cell.lineNumber));
    number2.setAttribute("aria-hidden", "true");
    const code = htmlEl(element, "div", "vvc-diff-code");
    const codeContent = htmlEl(code, "div", "vvc-diff-code-content");
    if (!cell) return;
    if (cell.segments?.length) {
      for (const segment of cell.segments) {
        const span = htmlEl(codeContent, "span", segment.changed ? "vvc-diff-inline-change" : "");
        span.textContent = segment.text || "";
      }
    } else {
      codeContent.textContent = cell.text || " ";
    }
  }
  installSharedHorizontalScroll(body) {
    body.addEventListener("wheel", (event) => {
      if (this.state.wrapLines !== false) return;
      let horizontalDelta = event.deltaX;
      let claimedShiftWheel = false;
      if (event.shiftKey && Math.abs(horizontalDelta) < 0.01 && Math.abs(event.deltaY) > 0.01) {
        horizontalDelta = event.deltaY;
        claimedShiftWheel = true;
      }
      if (Math.abs(horizontalDelta) < 0.01) return;
      if (event.deltaMode === 1) horizontalDelta *= 16;
      else if (event.deltaMode === 2) horizontalDelta *= Math.max(1, body.clientWidth);
      this.pendingHorizontalDelta += horizontalDelta;
      this.scheduleHorizontalScrollFrame();
      if (claimedShiftWheel && this.maxHorizontalOffset > 0) event.preventDefault();
    }, { passive: false });
  }
  scheduleHorizontalScrollFrame() {
    if (this.horizontalScrollRaf !== null) return;
    this.horizontalScrollRaf = window.requestAnimationFrame(() => {
      this.horizontalScrollRaf = null;
      const delta = this.pendingHorizontalDelta;
      this.pendingHorizontalDelta = 0;
      if (!delta) return;
      this.setHorizontalOffset(this.horizontalOffset + delta);
    });
  }
  installHorizontalVisibilityObserver(body) {
    this.horizontalVisibilityObserver?.disconnect();
    this.horizontalVisibilityObserver = null;
    this.visibleHorizontalContents.clear();
    if (this.state.wrapLines !== false) return;
    const rows = Array.from(body.querySelectorAll(".vvc-diff-row"));
    if (!rows.length) return;
    if (typeof IntersectionObserver === "undefined") {
      for (const row of rows) {
        for (const content2 of Array.from(row.querySelectorAll(".vvc-diff-code-content"))) {
          this.visibleHorizontalContents.add(content2);
          content2.classList.add("is-hscroll-active");
        }
      }
      this.applyHorizontalOffsetToVisible();
      return;
    }
    this.horizontalVisibilityObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const row = entry.target;
        const contents = Array.from(row.querySelectorAll(".vvc-diff-code-content"));
        if (entry.isIntersecting) {
          for (const content2 of contents) {
            this.visibleHorizontalContents.add(content2);
            content2.classList.add("is-hscroll-active");
            if (this.state.wrapLines === false) {
              content2.style.transform = `translate3d(${-this.horizontalOffset}px, 0, 0)`;
            }
          }
        } else {
          for (const content2 of contents) {
            this.visibleHorizontalContents.delete(content2);
            content2.classList.remove("is-hscroll-active");
          }
        }
      }
    }, {
      root: body,
      rootMargin: "600px 0px 600px 0px",
      threshold: 0
    });
    for (const row of rows) this.horizontalVisibilityObserver.observe(row);
  }
  applyHorizontalOffsetToVisible() {
    if (this.state.wrapLines !== false) return;
    const transform2 = `translate3d(${-this.horizontalOffset}px, 0, 0)`;
    for (const content2 of this.visibleHorizontalContents) {
      content2.style.transform = transform2;
    }
  }
  setHorizontalOffset(value) {
    const next = Math.max(0, Math.min(this.maxHorizontalOffset, value));
    if (Math.abs(next - this.horizontalOffset) < 0.01) return;
    this.horizontalOffset = next;
    this.applyHorizontalOffsetToVisible();
  }
  measureHorizontalRange() {
    if (this.horizontalMeasureRaf !== null) window.cancelAnimationFrame(this.horizontalMeasureRaf);
    this.horizontalMeasureRaf = window.requestAnimationFrame(() => {
      this.horizontalMeasureRaf = null;
      const body = this.diffBodyEl;
      if (!body) return;
      if (this.state.wrapLines !== false) {
        this.maxHorizontalOffset = 0;
        this.horizontalOffset = 0;
        return;
      }
      let max = 0;
      for (const viewport of Array.from(body.querySelectorAll(".vvc-diff-code"))) {
        const line = viewport.querySelector(".vvc-diff-code-content");
        if (!line) continue;
        max = Math.max(max, line.scrollWidth - viewport.clientWidth);
      }
      this.maxHorizontalOffset = Math.max(0, max);
      const clamped = Math.max(0, Math.min(this.maxHorizontalOffset, this.horizontalOffset));
      this.horizontalOffset = clamped;
      this.applyHorizontalOffsetToVisible();
    });
  }
  scheduleOverviewUpdate() {
    if (this.overviewRaf !== null) window.cancelAnimationFrame(this.overviewRaf);
    this.overviewRaf = window.requestAnimationFrame(() => {
      this.overviewRaf = null;
      this.updateActiveOverviewMarker();
    });
  }
  updateActiveOverviewMarker() {
    const body = this.diffBodyEl;
    const viewport = this.overviewViewportEl;
    if (!body || !viewport) return;
    const height = Math.max(1, body.scrollHeight);
    viewport.style.top = `${Math.min(100, body.scrollTop / height * 100)}%`;
    viewport.style.height = `${Math.min(100, Math.max(1, body.clientHeight / height * 100))}%`;
  }
  buildDiffOverview(rows, overview) {
    overview.replaceChildren();
    this.overviewViewportEl = null;
    this.diffRows = rows;
    if (!rows.length) return;
    const buckets = Math.max(1, Math.min(480, Math.floor((overview.clientHeight || 800) / 2)));
    const changes = /* @__PURE__ */ new Map();
    rows.forEach((row, index) => {
      if (row.kind === "equal" || row.kind === "separator") return;
      const bin = Math.min(buckets - 1, Math.floor(index / Math.max(1, rows.length - 1) * buckets));
      if (!changes.has(bin)) {
        changes.set(bin, {
          index,
          kind: row.kind,
          line: row.right?.lineNumber ?? row.left?.lineNumber ?? null
        });
      }
    });
    for (const [bin, change] of changes) {
      const marker = buttonEl(overview, "", `vvc-diff-overview-marker is-${change.kind}`);
      marker.style.top = `${(bin + 0.5) / buckets * 100}%`;
      marker.title = change.line == null ? "Jump to difference" : `Jump to line ${change.line}`;
      marker.setAttribute("aria-label", marker.title);
      marker.addEventListener("click", (event) => {
        event.stopPropagation();
        void this.jumpToDiffRow(change.index);
      });
    }
    const viewport = htmlEl(overview, "div", "vvc-diff-overview-viewport");
    viewport.setAttribute("aria-hidden", "true");
    this.overviewViewportEl = viewport;
    overview.addEventListener("click", (event) => {
      if (event.target !== overview || !this.diffRows?.length) return;
      const box = overview.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (event.clientY - box.top) / Math.max(1, box.height)));
      void this.jumpToDiffRow(Math.min(rows.length - 1, Math.floor(ratio * rows.length)));
    });
    this.scheduleOverviewUpdate();
  }
  async jumpToDiffRow(index) {
    const body = this.diffBodyEl;
    const overview = this.overviewEl;
    const rows = this.diffRows;
    if (!body || !overview || !rows?.length) return;
    const target = Math.max(0, Math.min(rows.length - 1, index));
    if (rows.length <= DIFF_PAGE_ROWS || target >= this.diffWindowStart && target < this.diffWindowEnd) {
      const node = body.querySelectorAll(".vvc-diff-row, .vvc-diff-separator")[target - this.diffWindowStart];
      if (node) body.scrollTop = Math.max(0, node.offsetTop - body.clientHeight * 0.2);
      return;
    }
    const jump = ++this.diffJumpId;
    const requestId = this.comparisonRequestId;
    this.diffWindowSize = DIFF_JUMP_ROWS;
    const start = Math.min(Math.max(0, rows.length - DIFF_JUMP_ROWS), Math.max(0, target - 20));
    this.clearDiffJumpHint();
    this.diffJumpTimer = window.setTimeout(() => {
      if (jump !== this.diffJumpId || requestId !== this.comparisonRequestId) return;
      const hint = htmlEl(this.contentEl, "div", "vvc-diff-jump-hint", `Loading differences near row ${(target + 1).toLocaleString()}\u2026`);
      hint.setAttribute("role", "status");
      this.diffJumpHint = hint;
    }, 200);
    try {
      await this.renderDiffWindow(body, overview, rows, start, requestId, target);
    } finally {
      if (jump === this.diffJumpId) {
        this.clearDiffJumpHint();
        this.scheduleOverviewUpdate();
      }
    }
  }
  clearDiffJumpHint() {
    if (typeof this.diffJumpTimer === "number") window.clearTimeout(this.diffJumpTimer);
    this.diffJumpTimer = null;
    this.diffJumpHint?.remove();
    this.diffJumpHint = null;
  }
  progressElapsedText() {
    if (!this.progressStartedAt) return "";
    const elapsedSeconds = Math.max(0, Math.floor((Date.now() - this.progressStartedAt) / 1e3));
    if (elapsedSeconds < 60) return `${elapsedSeconds}s elapsed`;
    const minutes = Math.floor(elapsedSeconds / 60);
    const seconds = elapsedSeconds % 60;
    return `${minutes}m ${String(seconds).padStart(2, "0")}s elapsed`;
  }
  startProgressTimer() {
    this.stopProgressTimer();
    this.progressTimer = window.setInterval(() => {
      if (!this.progressMetaEl) return;
      const step = Number(this.progressBarEl?.dataset.step || "0");
      const total2 = Number(this.progressBarEl?.dataset.totalSteps || "4");
      this.progressMetaEl.textContent = `Step ${Math.max(1, step)} of ${total2} \xB7 ${this.progressElapsedText()}`;
    }, 1e3);
  }
  stopProgressTimer() {
    if (this.progressTimer !== null) window.clearInterval(this.progressTimer);
    this.progressTimer = null;
  }
  clearProgressRefs() {
    this.progressOverlayEl = null;
    this.progressMessageEl = null;
    this.progressDetailEl = null;
    this.progressMetaEl = null;
    this.progressBarEl = null;
  }
  ensureProgressOverlay() {
    if (this.progressOverlayEl?.isConnected) return;
    const content2 = this.contentEl;
    const overlay = htmlEl(content2, "div", "vvc-diff-progress-overlay");
    overlay.setAttribute("role", "status");
    overlay.setAttribute("aria-live", "polite");
    const panel = htmlEl(overlay, "div", "vvc-diff-progress-panel");
    htmlEl(panel, "div", "vvc-diff-progress-spinner").setAttribute("aria-hidden", "true");
    const copy = htmlEl(panel, "div", "vvc-diff-progress-copy");
    this.progressMessageEl = htmlEl(copy, "div", "vvc-diff-progress-message", "Comparing files\u2026");
    this.progressDetailEl = htmlEl(copy, "div", "vvc-diff-progress-detail", "Initializing");
    const progress = htmlEl(panel, "progress", "vvc-diff-progress-bar");
    progress.max = 4;
    progress.value = 0;
    progress.dataset.step = "1";
    progress.dataset.totalSteps = "4";
    this.progressMetaEl = htmlEl(panel, "div", "vvc-diff-progress-meta", "Step 1 of 4");
    this.progressOverlayEl = overlay;
    this.progressBarEl = progress;
  }
  renderProgress(progress) {
    const content2 = this.contentEl;
    content2.replaceChildren();
    content2.className = "view-content vvc-diff-view is-comparing";
    content2.classList.toggle("is-nowrap", this.state.wrapLines === false);
    content2.classList.toggle("is-wrap", this.state.wrapLines !== false);
    content2.classList.toggle("is-gridless", this.plugin.settings.diffGridLines === false);
    this.horizontalVisibilityObserver?.disconnect();
    this.horizontalVisibilityObserver = null;
    this.visibleHorizontalContents.clear();
    this.diffBodyEl = null;
    this.overviewEl = null;
    this.overviewViewportEl = null;
    this.diffRows = null;
    this.refreshTypography();
    this.clearProgressRefs();
    this.ensureProgressOverlay();
    this.updateProgress(progress);
  }
  updateProgress(progress) {
    this.ensureProgressOverlay();
    if (this.progressMessageEl) this.progressMessageEl.textContent = progress.message;
    if (this.progressDetailEl) this.progressDetailEl.textContent = progress.detail || "";
    if (this.progressBarEl) {
      this.progressBarEl.max = Math.max(1, progress.totalSteps);
      this.progressBarEl.value = Math.max(0, Math.min(progress.totalSteps, progress.step - 1));
      this.progressBarEl.dataset.step = String(progress.step);
      this.progressBarEl.dataset.totalSteps = String(progress.totalSteps);
    }
    if (this.progressMetaEl) {
      this.progressMetaEl.textContent = `Step ${progress.step} of ${progress.totalSteps} \xB7 ${this.progressElapsedText()}`;
    }
  }
  async nextRenderFrame() {
    await new Promise((resolve2) => window.requestAnimationFrame(() => resolve2()));
  }
  prepareDiffContent() {
    this.horizontalVisibilityObserver?.disconnect();
    this.horizontalVisibilityObserver = null;
    this.visibleHorizontalContents.clear();
    const content2 = this.contentEl;
    content2.replaceChildren();
    content2.className = "view-content vvc-diff-view is-comparing";
    content2.classList.toggle("is-nowrap", this.state.wrapLines === false);
    content2.classList.toggle("is-wrap", this.state.wrapLines !== false);
    content2.classList.toggle("is-gridless", this.plugin.settings.diffGridLines === false);
    this.refreshTypography();
    this.overviewViewportEl = null;
    this.diffRows = null;
    const main = htmlEl(content2, "div", "vvc-diff-main");
    const body = htmlEl(main, "div", "vvc-diff-body");
    const overview = htmlEl(main, "div", "vvc-diff-overview");
    overview.setAttribute("aria-label", "Difference overview");
    this.diffBodyEl = body;
    this.overviewEl = overview;
    this.clearProgressRefs();
    this.ensureProgressOverlay();
    return { body, overview };
  }
  appendDiffRows(body, overview, rows, start, end) {
    for (let index = start; index < end; index += 1) {
      const row = rows[index];
      if (row.kind === "separator") {
        const separator = htmlEl(body, "div", "vvc-diff-separator", "\u22EF unchanged lines \u22EF");
        separator.setAttribute("role", "separator");
        continue;
      }
      const rowEl = htmlEl(body, "div", `vvc-diff-row is-${row.kind}`);
      this.renderCell(rowEl, "left", row.left);
      this.renderCell(rowEl, "right", row.right);
    }
  }
  scheduleDiffScroll(body, overview, rows, requestId) {
    if (this.diffScrollRaf !== null) return;
    this.diffScrollRaf = window.requestAnimationFrame(() => {
      this.diffScrollRaf = null;
      if (requestId !== this.comparisonRequestId || this.diffBodyEl !== body) return;
      void this.advanceDiffWindow(body, overview, rows, requestId);
    });
  }
  async advanceDiffWindow(body, overview, rows, requestId) {
    if (this.diffWindowBusy || rows.length <= DIFF_PAGE_ROWS || requestId !== this.comparisonRequestId) return;
    const viewport = Math.max(1, body.clientHeight);
    const scroll = body.scrollTop;
    const top = this.diffTopSpacer?.offsetHeight ?? 0;
    const bottom = this.diffBottomSpacer?.offsetTop ?? body.scrollHeight;
    const windowSize = this.diffWindowSize || DIFF_PAGE_ROWS;
    const maxStart = Math.max(0, rows.length - windowSize);
    const half = Math.max(1, Math.floor((this.diffWindowEnd - this.diffWindowStart) / 2));
    let next = this.diffWindowStart;
    const nearBottom = scroll + viewport >= bottom - viewport;
    const nearTop = scroll <= top + viewport;
    if (nearBottom && this.diffWindowEnd < rows.length) {
      next = Math.min(maxStart, this.diffWindowStart + half);
      if (scroll > bottom + viewport) {
        next = Math.min(maxStart, Math.max(0, Math.floor(scroll / this.diffRowHeight) - half));
      }
    } else if (nearTop && this.diffWindowStart > 0) {
      next = Math.max(0, this.diffWindowStart - half);
      if (scroll + viewport < top - viewport) {
        next = Math.min(maxStart, Math.max(0, Math.floor(scroll / this.diffRowHeight) - half));
      }
    }
    if (next !== this.diffWindowStart) {
      await this.renderDiffWindow(body, overview, rows, next, requestId);
    }
  }
  async renderDiffWindow(body, overview, rows, start, requestId, targetIndex) {
    if (requestId !== this.comparisonRequestId || this.diffWindowBusy && targetIndex === void 0) return;
    const generation = ++this.diffWindowGeneration;
    this.diffWindowBusy = true;
    try {
      const end = Math.min(rows.length, start + (this.diffWindowSize || DIFF_PAGE_ROWS));
      const previousScrollTop = body.scrollTop;
      const previousNodes = Array.from(body.querySelectorAll(".vvc-diff-row, .vvc-diff-separator"));
      let anchorIndex = -1;
      let anchorTop = 0;
      for (let i = 0; i < previousNodes.length; i += 1) {
        const node = previousNodes[i];
        if (node.offsetTop + node.offsetHeight > previousScrollTop) {
          anchorIndex = this.diffWindowStart + i;
          anchorTop = node.offsetTop;
          break;
        }
      }
      const staging = createFragment();
      const topSpacer = htmlEl(staging, "div", "vvc-diff-virtual-spacer");
      topSpacer.style.height = `${start * this.diffRowHeight}px`;
      for (let index = start; index < end; ) {
        if (requestId !== this.comparisonRequestId || generation !== this.diffWindowGeneration) return;
        const frameStart = Date.now();
        const frameLimit = Math.min(end, index + DIFF_RENDER_BATCH_ROWS);
        do {
          const partEnd = Math.min(frameLimit, index + 50);
          this.appendDiffRows(staging, overview, rows, index, partEnd);
          index = partEnd;
        } while (index < frameLimit && Date.now() - frameStart < DIFF_FRAME_BUDGET_MS);
        const batchEnd = index;
        if (this.comparisonRunning) {
          this.updateProgress({
            step: 4,
            totalSteps: 4,
            message: "Rendering differences\u2026",
            detail: `${batchEnd.toLocaleString()} of ${rows.length.toLocaleString()} rows`
          });
          if (this.progressBarEl) {
            this.progressBarEl.max = Math.max(1, end);
            this.progressBarEl.value = batchEnd;
          }
        }
        await this.nextRenderFrame();
      }
      if (requestId !== this.comparisonRequestId || generation !== this.diffWindowGeneration) return;
      const bottomSpacer = htmlEl(staging, "div", "vvc-diff-virtual-spacer");
      bottomSpacer.style.height = `${(rows.length - end) * this.diffRowHeight}px`;
      this.horizontalVisibilityObserver?.disconnect();
      this.horizontalVisibilityObserver = null;
      this.visibleHorizontalContents.clear();
      body.replaceChildren(staging);
      this.diffWindowStart = start;
      this.diffWindowEnd = end;
      this.diffTopSpacer = topSpacer;
      this.diffBottomSpacer = bottomSpacer;
      const currentNodes = Array.from(body.querySelectorAll(".vvc-diff-row, .vvc-diff-separator"));
      if (targetIndex !== void 0 && targetIndex >= start && targetIndex < end) {
        body.scrollTop = Math.max(0, currentNodes[targetIndex - start].offsetTop - body.clientHeight * 0.2);
      } else if (anchorIndex >= start && anchorIndex < end) {
        body.scrollTop = previousScrollTop + currentNodes[anchorIndex - start].offsetTop - anchorTop;
      }
      if (!this.diffRowHeightMeasured && currentNodes.length) {
        const totalHeight = currentNodes.reduce((height, node) => height + node.offsetHeight, 0);
        if (totalHeight > 0) {
          this.diffRowHeight = Math.max(16, Math.min(160, totalHeight / currentNodes.length));
          this.diffRowHeightMeasured = true;
          this.lastDiffTypographySignature = this.diffTypographySignature(body);
          topSpacer.style.height = `${start * this.diffRowHeight}px`;
          bottomSpacer.style.height = `${(rows.length - end) * this.diffRowHeight}px`;
        }
      }
      this.installHorizontalVisibilityObserver(body);
      this.measureHorizontalRange();
      this.scheduleOverviewUpdate();
    } finally {
      if (generation === this.diffWindowGeneration) {
        this.diffWindowBusy = false;
        if (requestId === this.comparisonRequestId && !this.comparisonRunning) {
          this.scheduleDiffScroll(body, overview, rows, requestId);
        }
      }
    }
  }
  async renderOrdinaryDiff(body, overview, rows, requestId) {
    for (let start = 0; start < rows.length; ) {
      if (requestId !== this.comparisonRequestId) return;
      const frameStart = Date.now();
      const frameLimit = Math.min(rows.length, start + DIFF_RENDER_BATCH_ROWS);
      do {
        const partEnd = Math.min(frameLimit, start + 50);
        this.appendDiffRows(body, overview, rows, start, partEnd);
        start = partEnd;
      } while (start < frameLimit && Date.now() - frameStart < DIFF_FRAME_BUDGET_MS);
      const end = start;
      this.updateProgress({
        step: 4,
        totalSteps: 4,
        message: "Rendering differences\u2026",
        detail: `${end.toLocaleString()} of ${rows.length.toLocaleString()} rows`
      });
      if (this.progressBarEl) {
        this.progressBarEl.max = Math.max(1, rows.length);
        this.progressBarEl.value = end;
      }
      await this.nextRenderFrame();
    }
    if (requestId !== this.comparisonRequestId) return;
    this.installHorizontalVisibilityObserver(body);
    this.measureHorizontalRange();
    this.scheduleOverviewUpdate();
  }
  async renderDiffIncrementally(requestId) {
    this.updateProgress({
      step: 4,
      totalSteps: 4,
      message: "Preparing comparison view\u2026",
      detail: "Parsing differences"
    });
    await this.nextRenderFrame();
    if (requestId !== this.comparisonRequestId) return;
    const rows = parseUnifiedDiff(this.state.diffText);
    if (requestId !== this.comparisonRequestId) return;
    this.comparisonIdentical = rows.length === 0;
    if (!rows.length) {
      this.comparisonRunning = false;
      this.comparisonCompleted = true;
      this.stopProgressTimer();
      this.updateWrapAction();
      this.clearProgressRefs();
      this.render();
      return;
    }
    const { body, overview } = this.prepareDiffContent();
    this.buildDiffOverview(rows, overview);
    const largeDiff = rows.length > DIFF_PAGE_ROWS;
    if (largeDiff) {
      await this.renderDiffWindow(body, overview, rows, 0, requestId);
    } else {
      await this.renderOrdinaryDiff(body, overview, rows, requestId);
    }
    if (requestId !== this.comparisonRequestId) return;
    this.installSharedHorizontalScroll(body);
    body.addEventListener("scroll", () => {
      this.scheduleOverviewUpdate();
      if (largeDiff) this.scheduleDiffScroll(body, overview, rows, requestId);
    }, { passive: true });
    await this.nextRenderFrame();
    await this.nextRenderFrame();
    if (requestId !== this.comparisonRequestId) return;
    this.progressOverlayEl?.remove();
    this.clearProgressRefs();
    this.comparisonRunning = false;
    this.stopProgressTimer();
    this.contentEl.classList.remove("is-comparing");
    this.comparisonCompleted = true;
    this.updateWrapAction();
    this.scheduleOverviewUpdate();
    if (largeDiff) this.scheduleDiffScroll(body, overview, rows, requestId);
  }
  render(errorMessage = "") {
    const content2 = this.contentEl;
    if (!content2) return;
    content2.replaceChildren();
    this.clearProgressRefs();
    content2.className = "view-content vvc-diff-view";
    content2.classList.toggle("is-nowrap", this.state.wrapLines === false);
    content2.classList.toggle("is-wrap", this.state.wrapLines !== false);
    content2.classList.toggle("is-gridless", this.plugin.settings.diffGridLines === false);
    this.refreshTypography();
    this.overviewViewportEl = null;
    this.diffRows = null;
    const main = htmlEl(content2, "div", "vvc-diff-main");
    const body = htmlEl(main, "div", "vvc-diff-body");
    const overview = htmlEl(main, "div", "vvc-diff-overview");
    overview.setAttribute("aria-label", "Difference overview");
    this.diffBodyEl = body;
    this.overviewEl = overview;
    if (errorMessage) {
      const failure = describeGitFailure(errorMessage, "diff");
      content2.classList.add("is-restored");
      const panel = htmlEl(body, "div", "vvc-diff-restored-state");
      panel.setAttribute("role", "alert");
      htmlEl(panel, "h2", "vvc-diff-restored-title", failure.title);
      htmlEl(panel, "p", "vvc-diff-restored-description", failure.guidance);
      const retry = buttonEl(panel, "Retry comparison", "mod-cta");
      retry.addEventListener("click", () => {
        retry.disabled = true;
        this.startComparison(true);
      });
      const details = htmlEl(panel, "details", "vvc-error-details");
      htmlEl(details, "summary", "vvc-error-summary", "Technical details");
      htmlEl(details, "pre", "vvc-error-raw", failure.technical);
      overview.classList.add("is-empty");
      return;
    }
    if (!this.state.left || !this.state.right) {
      htmlEl(body, "div", "vvc-empty", "No comparison selected.");
      overview.classList.add("is-empty");
      return;
    }
    if (!this.comparisonCompleted) {
      content2.classList.add("is-restored");
      const restored = htmlEl(body, "div", "vvc-diff-restored-state");
      const icon2 = htmlEl(restored, "div", "vvc-diff-restored-icon");
      icon2.setAttribute("aria-hidden", "true");
      (0, import_obsidian13.setIcon)(icon2, "diff");
      htmlEl(restored, "h2", "vvc-diff-restored-title", "Comparison not loaded");
      htmlEl(restored, "p", "vvc-diff-restored-description", "Load the comparison to view differences.");
      const load = buttonEl(restored, "Load comparison", "mod-cta");
      load.addEventListener("click", () => {
        load.disabled = true;
        this.startComparison(true);
      });
      overview.classList.add("is-empty");
      return;
    }
    content2.classList.add("is-identical");
    const identical = htmlEl(body, "div", "vvc-diff-identical-state");
    identical.setAttribute("role", "status");
    const icon = htmlEl(identical, "div", "vvc-diff-restored-icon");
    icon.setAttribute("aria-hidden", "true");
    (0, import_obsidian13.setIcon)(icon, "check-circle");
    htmlEl(identical, "h2", "vvc-diff-restored-title", "No differences");
    htmlEl(identical, "p", "vvc-diff-restored-description", "The selected files have identical content.");
    overview.classList.add("is-empty");
  }
};
var TextFileSuggestModal = class extends import_obsidian13.FuzzySuggestModal {
  constructor(plugin, excludedPath, resolveChoice) {
    super(plugin.app);
    this.selectedFile = null;
    this.resolved = false;
    this.resolveTimer = null;
    this.plugin = plugin;
    this.excludedPath = excludedPath;
    this.resolveChoice = resolveChoice;
    this.setPlaceholder(excludedPath ? "Compare with\u2026" : "Choose a text file");
  }
  getItems() {
    return this.plugin.app.vault.getFiles().filter((file) => isTextFile(file) && file.path !== this.excludedPath).sort((a, b) => a.path.localeCompare(b.path));
  }
  getItemText(file) {
    return file.path;
  }
  scheduleResolve() {
    if (this.resolved || this.resolveTimer !== null) return;
    this.resolveTimer = window.setTimeout(() => {
      this.resolveTimer = null;
      if (this.resolved) return;
      this.resolved = true;
      this.resolveChoice(this.selectedFile);
    }, 200);
  }
  onChooseItem(file, _evt) {
    this.selectedFile = file;
    this.scheduleResolve();
  }
  onClose() {
    this.scheduleResolve();
  }
};
var HistoricalRemovalDiffModal = class extends import_obsidian13.Modal {
  constructor(app, filePath, patch, finished) {
    super(app);
    this.filePath = filePath;
    this.patch = patch;
    this.finished = finished;
  }
  onClose() {
    this.finished?.();
  }
  onOpen() {
    const content2 = this.contentEl;
    content2.replaceChildren();
    htmlEl(content2, "h2", "vvc-modal-title", "Git removal change");
    htmlEl(
      content2,
      "p",
      "vvc-modal-copy",
      "This commit removed the file from the Git tree. This is a history diff, not a comparison with the current local file."
    );
    htmlEl(content2, "div", "vvc-history-removal-path", this.filePath);
    htmlEl(content2, "pre", "vvc-history-removal-patch", this.patch || "No file-removal patch is available for this commit.");
  }
};
var FileHistoryPopover = class {
  constructor(plugin) {
    this.currentPath = "";
    this.currentFileTracked = null;
    this.history = [];
    this.compareMode = false;
    this.compareSelections = [];
    this.comparePinned = false;
    this.pinned = false;
    this.hideTimer = null;
    this.requestId = 0;
    this.patchOpen = false;
    this.onDocumentMouseDown = (event) => {
      if (this.patchOpen || this.rootEl.hidden) return;
      if (!this.rootEl.contains(event.target)) this.close();
    };
    this.plugin = plugin;
    this.rootEl = createDiv();
    this.rootEl.className = "vvc-file-history-popover";
    this.rootEl.hidden = true;
    const header = htmlEl(this.rootEl, "div", "vvc-popover-header");
    const headingRow = htmlEl(header, "div", "vvc-popover-heading-row");
    htmlEl(headingRow, "div", "vvc-popover-heading", "File History");
    this.compareButtonEl = buttonEl(headingRow, "Compare", "vvc-link-button vvc-history-compare-button");
    this.compareButtonEl.addEventListener("click", () => this.toggleCompareMode());
    this.titleEl = htmlEl(header, "div", "vvc-popover-path");
    this.historyEl = htmlEl(this.rootEl, "div", "vvc-popover-history");
    document.body.appendChild(this.rootEl);
    this.rootEl.addEventListener("mouseenter", () => this.cancelHide());
    this.rootEl.addEventListener("mouseleave", () => {
      if (!this.pinned) this.scheduleHide();
    });
    this.rootEl.addEventListener("mousedown", (event) => event.stopPropagation());
    document.addEventListener("mousedown", this.onDocumentMouseDown, true);
  }
  destroy() {
    if (this.hideTimer !== null) window.clearTimeout(this.hideTimer);
    document.removeEventListener("mousedown", this.onDocumentMouseDown, true);
    this.rootEl.remove();
  }
  cancelHide() {
    if (this.hideTimer !== null) {
      window.clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
  }
  scheduleHide() {
    this.cancelHide();
    this.hideTimer = window.setTimeout(() => {
      if (!this.pinned) this.close();
    }, HOVER_CLOSE_MS);
  }
  close() {
    this.cancelHide();
    this.rootEl.hidden = true;
    this.pinned = false;
    this.currentPath = "";
    this.currentFileTracked = null;
    this.history = [];
    this.compareMode = false;
    this.compareSelections = [];
    this.comparePinned = false;
  }
  async showHover(filePath, anchor) {
    this.pinned = false;
    await this.show(filePath, { anchor });
  }
  async showPinned(filePath, point) {
    this.pinned = true;
    await this.show(filePath, { point });
  }
  async show(filePath, position) {
    this.cancelHide();
    this.currentPath = filePath;
    this.compareButtonEl.disabled = !isTextPath(filePath);
    this.compareButtonEl.title = this.compareButtonEl.disabled ? "Compare supports text files only." : "";
    this.currentFileTracked = null;
    this.history = [];
    this.compareMode = false;
    this.compareSelections = [];
    this.comparePinned = false;
    this.updateCompareButton();
    const thisRequest = ++this.requestId;
    this.titleEl.textContent = filePath;
    this.historyEl.replaceChildren();
    htmlEl(this.historyEl, "div", "vvc-empty", "Loading history\u2026");
    this.rootEl.hidden = false;
    this.position(position);
    try {
      const [history, tracked] = await Promise.all([
        this.plugin.git.fileHistory(filePath),
        this.plugin.git.isFileTracked(filePath).catch(() => null)
      ]);
      if (thisRequest !== this.requestId || this.currentPath !== filePath) return;
      this.currentFileTracked = tracked;
      this.history = history;
      this.renderHistory();
    } catch (error) {
      if (thisRequest !== this.requestId) return;
      this.historyEl.replaceChildren();
      htmlEl(this.historyEl, "div", "vvc-inline-error", gitFailureNotice(error, "history"));
    }
  }
  updateCompareButton() {
    this.compareButtonEl.textContent = this.compareMode ? "Cancel" : "Compare";
    this.compareButtonEl.classList.toggle("is-active", this.compareMode);
    this.compareButtonEl.setAttribute("aria-pressed", this.compareMode ? "true" : "false");
  }
  toggleCompareMode() {
    this.compareMode = !this.compareMode;
    this.compareSelections = [];
    if (this.compareMode && !this.pinned) {
      this.pinned = true;
      this.comparePinned = true;
    } else if (!this.compareMode && this.comparePinned) {
      this.pinned = false;
      this.comparePinned = false;
    }
    this.updateCompareButton();
    this.renderHistory();
  }
  renderHistory() {
    this.historyEl.replaceChildren();
    if (!this.history.length) {
      htmlEl(this.historyEl, "div", "vvc-empty", "No committed history for this file.");
      return;
    }
    let mergedRemoval = null;
    if (this.compareMode) {
      const hint = this.compareSelections.length === 0 ? "Select two file contents: current local file or committed versions." : "Select another available file content (B).";
      htmlEl(this.historyEl, "div", "vvc-history-compare-hint", hint);
      const currentFile = this.plugin.app.vault.getAbstractFileByPath(this.currentPath);
      if (currentFile instanceof import_obsidian13.TFile && isTextFile(currentFile) && this.localFileAvailable(this.currentPath)) {
        const latest = this.history[0];
        if (this.currentFileTracked === false && latest?.contentAvailable === false && !latest.renamedTo && latest.pathAtCommit === this.currentPath) {
          mergedRemoval = latest;
        }
        this.renderWorkingCopyEntry(mergedRemoval);
      }
    }
    for (const entry of this.history) {
      if (entry === mergedRemoval) continue;
      this.renderHistoryEntry(entry);
    }
  }
  position(position) {
    const width = 320;
    const maxHeight = Math.min(420, window.innerHeight - 16);
    let left = 8;
    let top = 8;
    if (position.anchor) {
      const anchor = position.anchor;
      left = anchor.left - width - 10;
      if (left < 8) left = Math.min(anchor.right + 10, window.innerWidth - width - 8);
      top = Math.min(Math.max(8, anchor.top - 16), window.innerHeight - maxHeight - 8);
    } else if (position.point) {
      left = Math.min(Math.max(8, position.point.x), window.innerWidth - width - 8);
      top = Math.min(Math.max(8, position.point.y), window.innerHeight - maxHeight - 8);
    }
    this.rootEl.style.left = `${left}px`;
    this.rootEl.style.top = `${top}px`;
    this.rootEl.style.width = `${width}px`;
    this.rootEl.style.maxHeight = `${maxHeight}px`;
  }
  sourceKey(source2) {
    return source2.kind === "working-tree" ? `working:${source2.filePath}` : `revision:${source2.hash}:${source2.pathAtCommit}`;
  }
  selectionIndex(source2) {
    const key2 = this.sourceKey(source2);
    return this.compareSelections.findIndex((candidate) => this.sourceKey(candidate) === key2);
  }
  async selectCompareSource(source2) {
    if (source2.kind === "revision" && source2.absentAtCommit) return;
    const existing = this.selectionIndex(source2);
    if (existing >= 0) {
      this.compareSelections.splice(existing, 1);
      this.renderHistory();
      return;
    }
    this.compareSelections.push(source2);
    if (this.compareSelections.length < 2) {
      this.renderHistory();
      return;
    }
    const [first, second] = this.compareSelections;
    const order = (candidate) => candidate.kind === "working-tree" ? Number.POSITIVE_INFINITY : candidate.timestamp;
    const [left, right] = order(first) <= order(second) ? [first, second] : [second, first];
    if ([left, right].some((item) => item.kind === "working-tree" && !this.localFileAvailable(item.filePath))) {
      new import_obsidian13.Notice("Current local file is no longer on disk. Select another version.");
      this.compareSelections = [];
      this.renderHistory();
      return;
    }
    this.close();
    await this.plugin.compareHistorySources(left, right);
  }
  localFileAvailable(filePath) {
    try {
      const stat2 = fs9.lstatSync(checkedVaultFilePath(this.plugin.git.vaultPath, filePath));
      return stat2.isFile() && !stat2.isSymbolicLink();
    } catch {
      return false;
    }
  }
  makeSelectable(row, source2) {
    const selectedIndex = this.selectionIndex(source2);
    row.classList.toggle("is-compare-selectable", this.compareMode);
    row.classList.toggle("is-selected-a", selectedIndex === 0);
    row.classList.toggle("is-selected-b", selectedIndex === 1);
    if (!this.compareMode) return;
    row.setAttribute("role", "button");
    row.setAttribute("aria-label", selectedIndex >= 0 ? `Remove ${selectedIndex === 0 ? "A" : "B"} selection` : "Select version for comparison");
    row.addEventListener("click", () => void this.selectCompareSource(source2));
    row.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      void this.selectCompareSource(source2);
    });
  }
  renderSelectionBadge(row, source2) {
    if (!this.compareMode) return;
    const selectedIndex = this.selectionIndex(source2);
    const badge = htmlEl(row, "div", "vvc-history-selection-badge", selectedIndex === 0 ? "A" : selectedIndex === 1 ? "B" : "");
    badge.setAttribute("aria-hidden", "true");
  }
  renderWorkingCopyEntry(removal = null) {
    const source2 = workingTreeDiffSource(this.currentPath, this.currentFileTracked ?? void 0);
    const row = htmlEl(this.historyEl, "div", "vvc-file-history-entry vvc-working-copy-entry");
    row.tabIndex = 0;
    const timeline = htmlEl(row, "div", "vvc-file-history-timeline");
    timeline.setAttribute("aria-hidden", "true");
    htmlEl(timeline, "span", "vvc-file-history-dot");
    const content2 = htmlEl(row, "div", "vvc-file-history-content");
    htmlEl(content2, "div", "vvc-history-subject", "Current local file");
    const trackStatus = removal ? ` \xB7 Removed from Git in ${removal.shortHash} \xB7 ${new Date(removal.timestamp * 1e3).toLocaleDateString([], { month: "short", day: "numeric" })}` : this.currentFileTracked === false ? " \xB7 Not tracked by Git" : this.currentFileTracked === true ? " \xB7 Tracked by Git" : "";
    const meta2 = htmlEl(
      content2,
      "div",
      "vvc-history-meta",
      `Saved on disk${trackStatus}`
    );
    meta2.title = removal ? `Saved on disk \xB7 Removed from Git in ${removal.shortHash} \xB7 ${formatDate(removal.timestamp)}. Comparison uses saved bytes, not unsaved editor changes.` : "Comparison reads saved bytes from disk, not unsaved Obsidian editor changes.";
    if (removal) this.renderRemovalChangeAction(content2, removal, false);
    this.renderSelectionBadge(row, source2);
    this.makeSelectable(row, source2);
  }
  renderRemovalChangeAction(content2, entry, closeOnOpen) {
    const actions = htmlEl(content2, "div", "vvc-history-actions");
    const change = buttonEl(actions, "View Git change", "vvc-link-button vvc-history-view-button");
    change.addEventListener("keydown", (event) => event.stopPropagation());
    onAsync(change, "click", async (event) => {
      event.stopPropagation();
      if (change.disabled) return;
      change.disabled = true;
      try {
        const sourcePath = this.currentPath;
        const patch = await this.plugin.git.historicalRemovalPatch(entry);
        if (sourcePath !== this.currentPath) return;
        this.patchOpen = !closeOnOpen;
        new HistoricalRemovalDiffModal(this.plugin.app, sourcePath, patch, () => {
          this.patchOpen = false;
        }).open();
        if (closeOnOpen) this.close();
        else change.disabled = false;
      } catch (error) {
        this.patchOpen = false;
        change.disabled = false;
        new import_obsidian13.Notice(error instanceof Error ? error.message : String(error));
      }
    });
  }
  renderHistoryEntry(entry) {
    const source2 = revisionDiffSource(this.currentPath, entry);
    const row = htmlEl(this.historyEl, "div", "vvc-file-history-entry");
    row.tabIndex = 0;
    const timeline = htmlEl(row, "div", "vvc-file-history-timeline");
    timeline.setAttribute("aria-hidden", "true");
    htmlEl(timeline, "span", "vvc-file-history-dot");
    const content2 = htmlEl(row, "div", "vvc-file-history-content");
    const subject = htmlEl(content2, "div", "vvc-history-subject", entry.subject || "(no commit message)");
    subject.title = entry.subject || "(no commit message)";
    const metaParts = [entry.shortHash, formatDate(entry.timestamp)];
    if (entry.decorations) metaParts.push(entry.decorations);
    htmlEl(content2, "div", "vvc-history-meta", metaParts.filter(Boolean).join(" \xB7 "));
    if (entry.renamedTo) {
      row.tabIndex = -1;
      htmlEl(content2, "div", "vvc-history-event-label", "Renamed to " + entry.renamedTo);
      return;
    }
    if (entry.contentAvailable === false) {
      const eventLabel = htmlEl(content2, "div", "vvc-history-event-label", "Removed from Git");
      eventLabel.title = "No file content in this commit";
      eventLabel.setAttribute("aria-label", "Removed from Git; no file content in this commit");
    }
    if (this.compareMode) {
      if (entry.contentAvailable === false) {
        row.tabIndex = -1;
        row.setAttribute("aria-label", "Removed from Git: historical event, not a comparison version");
      } else {
        this.renderSelectionBadge(row, source2);
        this.makeSelectable(row, source2);
      }
      return;
    }
    if (entry.contentAvailable === false) {
      this.renderRemovalChangeAction(content2, entry, true);
      return;
    }
    const actions = htmlEl(content2, "div", "vvc-history-actions");
    if (isMarkdownPath(this.currentPath)) {
      const view = buttonEl(actions, "View", "vvc-link-button vvc-history-view-button");
      onAsync(view, "click", async (event) => {
        event.stopPropagation();
        view.disabled = true;
        try {
          await this.plugin.viewFileFromHistory(this.currentPath, entry);
          this.close();
        } catch (error) {
          view.disabled = false;
          new import_obsidian13.Notice(error instanceof Error ? error.message : String(error));
        }
      });
    }
    const restore = buttonEl(actions, "Use this version", "vvc-link-button vvc-restore-button");
    onAsync(restore, "click", async (event) => {
      event.stopPropagation();
      restore.disabled = true;
      try {
        await this.plugin.restoreFileFromHistory(this.currentPath, entry);
        this.close();
      } catch (error) {
        restore.disabled = false;
        showRestoreFailure(error);
      }
    });
  }
};
var VersionControlView = class extends import_obsidian13.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.refreshSerial = 0;
    this.branchOrigins = [];
    this.remote = { configured: false, remote: "", displayUrl: "", upstream: "", ahead: null, behind: null, lastFetchedAt: null };
    this.remoteAuthenticationFailure = null;
    this.historyFocusBranch = "";
    this.observedCurrentBranch = "";
    this.commitDraft = defaultCommitMessage();
    this.commitDraftIsAutomatic = true;
    this.plugin = plugin;
  }
  getViewType() {
    return VIEW_TYPE;
  }
  getDisplayText() {
    return "Version Control";
  }
  getIcon() {
    return "git-branch";
  }
  async onOpen() {
    const container = this.containerEl;
    container.replaceChildren();
    container.classList.add("vvc-view");
    this.bodyEl = htmlEl(container, "div", "vvc-view-body");
    this.statusMessageEl = htmlEl(container, "div", "vvc-status-message");
    await this.refresh();
  }
  showMoreActions(event) {
    const menu = new import_obsidian13.Menu();
    menu.addItem((item) => {
      item.setTitle("Attachment Management\u2026").setIcon("paperclip").onClick(() => this.plugin.manageAttachments());
    });
    menu.addItem((item) => {
      item.setTitle("Ignore files or folders\u2026").setIcon("file-minus").onClick(() => {
        new IgnoreFilesModal(this.plugin).open();
      });
    });
    menu.addItem((item) => {
      item.setTitle("Remote repository\u2026").setIcon("cloud").onClick(() => {
        new RemoteRepositoryModal(this.plugin, this.remote).open();
      });
    });
    menu.addItem((item) => item.setTitle("Scan remote attachments\u2026").setIcon("download").onClick(() => this.plugin.localizeAttachments(null)));
    if (this.plugin.git.isNetworkBusy()) menu.addItem((item) => {
      item.setTitle("Cancel remote operation").setIcon("x-circle").onClick(() => this.plugin.git.cancelNetwork());
    });
    if (this.remote.configured) menu.addItem((item) => {
      item.setTitle("Fetch from origin").setIcon("download").onClick(async () => {
        this.remoteAuthenticationFailure = null;
        this.setStatusMessage("Fetching from remote\u2026");
        window.setTimeout(() => {
          void this.refresh();
        }, 250);
        try {
          await this.plugin.git.fetchRemote();
          new import_obsidian13.Notice("Remote references updated. Files were not modified.");
        } catch (error) {
          if (error instanceof RemoteGitAuthenticationError) this.remoteAuthenticationFailure = error;
          else new import_obsidian13.Notice(error instanceof Error ? error.message : "Fetch failed.", 7e3);
        } finally {
          await this.refresh();
        }
      });
    });
    menu.addItem((item) => {
      item.setTitle("Refresh Git Status").setIcon("refresh-cw").onClick(async () => {
        await this.refresh(true);
      });
    });
    menu.showAtMouseEvent(event);
  }
  async onClose() {
  }
  async refresh(manual = false) {
    const serial = ++this.refreshSerial;
    if (!this.bodyEl) return;
    if (manual) {
      this.setStatusMessage("Refreshing Git status\u2026");
      this.plugin.git.invalidateDetection();
    }
    const environment = await this.plugin.git.detectGit();
    if (serial !== this.refreshSerial) return;
    if (!environment.available) {
      this.renderGitEnvironmentError(environment);
      return;
    }
    try {
      if (!this.plugin.git.hasLocalRepository()) {
        this.renderNotInitialized();
        if (manual) this.setStatusMessage("Git status refreshed.");
        return;
      }
      const [status, currentBranch, branches, graph, remote] = await Promise.all([
        this.plugin.git.status(),
        this.plugin.git.currentBranch(),
        this.plugin.git.branches(),
        this.plugin.git.vaultGraph(),
        this.plugin.git.remoteSummary()
      ]);
      const branchOrigins = await this.plugin.git.branchOrigins(branches);
      if (serial !== this.refreshSerial) return;
      this.branchOrigins = branchOrigins;
      this.remote = remote;
      const scrollTop = this.bodyEl.scrollTop;
      const scrollLeft = this.bodyEl.scrollLeft;
      this.renderRepository(status, currentBranch, branches, graph);
      this.bodyEl.scrollTop = scrollTop;
      this.bodyEl.scrollLeft = scrollLeft;
      if (manual) this.setStatusMessage("Git status refreshed.");
    } catch (error) {
      if (serial !== this.refreshSerial) return;
      this.renderGitCommandError(error instanceof Error ? error.message : String(error));
    }
  }
  setStatusMessage(message) {
    if (!this.statusMessageEl) return;
    this.statusMessageEl.textContent = message;
    if (message) {
      window.setTimeout(() => {
        if (this.statusMessageEl?.textContent === message) this.statusMessageEl.textContent = "";
      }, 3500);
    }
  }
  renderGitEnvironmentError(environment) {
    this.bodyEl.replaceChildren();
    const panel = htmlEl(this.bodyEl, "div", "vvc-state-panel vvc-git-error-panel");
    let title2 = "Git is unavailable";
    let copy = "No usable Git executable was found. Vault Version Control can check again or you can choose a custom Git executable in settings.";
    let command = "";
    if (environment.kind === "xcode_license") {
      title2 = "Git needs one-time macOS setup";
      copy = "Apple Git is installed, but the Xcode license has not been accepted. Open Terminal and complete Apple's license prompt, then check again.";
      command = "sudo xcodebuild -license";
    } else if (environment.kind === "command_line_tools") {
      title2 = "Git requires Apple Command Line Tools";
      copy = "The Command Line Tools required by Apple Git are not installed or are not configured. Start the macOS installer, then check again when installation finishes.";
      command = "xcode-select --install";
    } else if (environment.kind === "permission") {
      title2 = "Git is not accessible";
      copy = "Obsidian cannot run the selected Git executable. Check its execute permissions and the configured path, then try again.";
    } else if (environment.mode === "custom") {
      title2 = "Custom Git is unavailable";
      copy = "The configured Git executable could not be used. Check the path, switch back to Auto detect, or test the configuration again.";
    }
    htmlEl(panel, "div", "vvc-state-title", title2);
    htmlEl(panel, "div", "vvc-state-copy", copy);
    if (command) htmlEl(panel, "code", "vvc-command-code", command);
    const actions = htmlEl(panel, "div", "vvc-state-actions");
    if (environment.kind === "xcode_license") {
      const terminal = buttonEl(actions, "Open Terminal", "vvc-button");
      terminal.addEventListener("click", () => void this.plugin.openTerminal());
      const copyButton = buttonEl(actions, "Copy command", "vvc-button");
      onAsync(copyButton, "click", async () => {
        await this.plugin.copyText(command);
        new import_obsidian13.Notice("Command copied.");
      });
    } else if (environment.kind === "command_line_tools") {
      const install = buttonEl(actions, "Start installation", "vvc-button");
      onAsync(install, "click", async () => {
        install.disabled = true;
        try {
          await this.plugin.startCommandLineToolsInstall();
          new import_obsidian13.Notice("macOS Command Line Tools installer started.");
        } catch (error) {
          new import_obsidian13.Notice(error instanceof Error ? error.message : String(error), 7e3);
        } finally {
          install.disabled = false;
        }
      });
    }
    const check = buttonEl(actions, "Check again", "vvc-button vvc-button-primary");
    onAsync(check, "click", async () => {
      check.disabled = true;
      await this.refresh(true);
    });
    const advanced = buttonEl(actions, "Configure Git executable", "vvc-link-button vvc-settings-link");
    advanced.addEventListener("click", () => this.plugin.openPluginSettings());
    if (environment.message && environment.kind !== "xcode_license" && environment.kind !== "command_line_tools") {
      const details = htmlEl(panel, "details", "vvc-error-details");
      htmlEl(details, "summary", "vvc-error-summary", "Technical details");
      htmlEl(details, "pre", "vvc-error-raw", environment.message);
    }
  }
  renderGitCommandError(message) {
    const failure = describeGitFailure(message, "status");
    this.bodyEl.replaceChildren();
    const panel = htmlEl(this.bodyEl, "div", "vvc-state-panel vvc-git-error-panel");
    htmlEl(panel, "div", "vvc-state-title", failure.title);
    htmlEl(panel, "div", "vvc-state-copy", failure.guidance);
    const actions = htmlEl(panel, "div", "vvc-state-actions");
    const check = buttonEl(actions, "Check again", "vvc-button vvc-button-primary");
    check.addEventListener("click", () => {
      check.disabled = true;
      void this.refresh(true);
    });
    if (/interrupted remote initialization detected/i.test(message)) {
      try {
        const report = this.plugin.git.inspectInterruptedRemoteImport();
        const diagnostic = report.state === "journaled" ? `Imported files: ${report.matchingFiles.length} verified, ${report.missingFiles.length} missing, ${report.changedOrUnsafeFiles.length} changed or unsafe.` : "This interrupted import needs a manual review before it can be recovered.";
        htmlEl(panel, "div", "vvc-state-copy", diagnostic);
        if (report.state === "journaled" && report.metadataPresent && !report.missingFiles.length && !report.changedOrUnsafeFiles.length) {
          const recover = buttonEl(actions, "Verify and finish initialization", "vvc-button");
          onAsync(recover, "click", async () => {
            recover.disabled = true;
            try {
              await this.plugin.git.finalizeVerifiedInterruptedImport();
              new import_obsidian13.Notice("Interrupted initialization verified and completed.");
              await this.refresh(true);
            } catch (error) {
              recover.disabled = false;
              new import_obsidian13.Notice(error instanceof Error ? error.message : "Recovery could not complete.", 7e3);
            }
          });
        } else {
          htmlEl(
            panel,
            "div",
            "vvc-state-copy",
            "No files will be deleted automatically. Keep the Vault unchanged and review the interrupted import before trying again."
          );
        }
      } catch {
        htmlEl(
          panel,
          "div",
          "vvc-state-copy",
          "The recovery journal cannot be verified. Do not delete or overwrite the existing Vault Git metadata."
        );
      }
    }
    if (failure.configureGit) {
      const configure = buttonEl(actions, "Configure Git executable", "vvc-button");
      configure.addEventListener("click", () => void this.plugin.openPluginSettings());
    }
    if (failure.technical) {
      const details = htmlEl(panel, "details", "vvc-error-details");
      htmlEl(details, "summary", "vvc-error-summary", "Technical details");
      htmlEl(details, "pre", "vvc-error-raw", failure.technical);
    }
  }
  renderNotInitialized() {
    this.bodyEl.replaceChildren();
    const panel = htmlEl(this.bodyEl, "div", "vvc-state-panel vvc-setup-panel");
    htmlEl(panel, "div", "vvc-state-title", "Set Up Git");
    htmlEl(panel, "div", "vvc-state-copy", "Start tracking changes locally or connect this Vault to an existing remote repository.");
    const initActions = htmlEl(panel, "div", "vvc-initialize-actions");
    const initButton = buttonEl(initActions, "Initialize Local Repository", "vvc-button vvc-button-primary vvc-wide-button");
    onAsync(initButton, "click", async () => {
      initButton.disabled = true;
      const originalLabel = initButton.textContent || "Initialize repository";
      const setProgress = (message) => {
        initButton.textContent = message;
        this.setStatusMessage(message);
      };
      try {
        const committed = await this.plugin.initializeRepository(setProgress);
        if (committed) {
          new import_obsidian13.Notice("Git repository initialized and initial commit created.");
        } else {
          new import_obsidian13.Notice("Git repository initialized. Complete the Git author prompt to create the initial commit.");
        }
        await this.refresh();
      } catch (error) {
        initButton.disabled = false;
        initButton.textContent = originalLabel;
        new import_obsidian13.Notice(gitFailureNotice(error, "repository"), 7e3);
        await this.refresh();
      }
    });
    const remoteButton = buttonEl(initActions, "Initialize from Remote\u2026", "vvc-button vvc-wide-button");
    remoteButton.addEventListener("click", () => new InitializeFromRemoteModal(this.plugin).open());
  }
  renderRepository(status, currentBranch, branches, graph) {
    const branchNames = new Set(branches.map((branch) => branch.name));
    const currentChanged = Boolean(this.observedCurrentBranch && this.observedCurrentBranch !== currentBranch);
    if (!this.historyFocusBranch || !branchNames.has(this.historyFocusBranch) || currentChanged && branchNames.has(currentBranch)) {
      this.historyFocusBranch = branchNames.has(currentBranch) ? currentBranch : branches.find((branch) => branch.current)?.name || branches[0]?.name || "";
    }
    this.observedCurrentBranch = currentBranch;
    this.bodyEl.replaceChildren();
    const branchCard = htmlEl(this.bodyEl, "div", "vvc-current-branch");
    const branchToolbar = htmlEl(branchCard, "div", "vvc-current-branch-toolbar");
    const branchInfo = htmlEl(branchToolbar, "div", "vvc-current-branch-info");
    htmlEl(branchInfo, "span", "vvc-small-label vvc-branch-label", "Current branch");
    htmlEl(branchInfo, "span", "vvc-current-name", currentBranch || "(unborn branch)");
    const moreButton = buttonEl(branchToolbar, "", "vvc-icon-button vvc-current-more");
    (0, import_obsidian13.setIcon)(moreButton, "more-vertical");
    moreButton.setAttribute("aria-label", "More actions");
    moreButton.addEventListener("click", (event) => this.showMoreActions(event));
    const remoteLine = htmlEl(branchCard, "div", "vvc-remote-status");
    if (this.remote.configured) {
      const tracking = htmlEl(remoteLine, "span", "vvc-small-label", remoteTrackingStatus(this.remote));
      tracking.setAttribute("title", this.remote.lastFetchedAt ? `Compared with locally stored remote tracking refs. Last fetched: ${new Date(this.remote.lastFetchedAt).toLocaleString()}. Not a live server check.` : "Compared with locally stored remote tracking refs, not a live server check.");
      const push = buttonEl(remoteLine, "Push", "vvc-title-action");
      push.disabled = this.plugin.git.isNetworkBusy() || !currentBranch || currentBranch === "(detached)" || !branches.some((b) => b.current && b.hash);
      onAsync(push, "click", async () => {
        const perform = async () => {
          this.remoteAuthenticationFailure = null;
          push.disabled = true;
          this.setStatusMessage("Pushing to origin\u2026 Complete Git sign-in if requested.");
          window.setTimeout(() => {
            void this.refresh();
          }, 250);
          try {
            await this.plugin.git.pushRemote(currentBranch);
            new import_obsidian13.Notice("Current branch pushed to origin.");
            await this.refresh();
          } catch (error) {
            push.disabled = false;
            throw error;
          }
        };
        if (!this.remote.upstream.startsWith("origin/")) {
          new FirstPushModal(this.plugin, currentBranch, this.remote.displayUrl, perform).open();
        } else {
          try {
            await perform();
          } catch (error) {
            if (error instanceof RemoteGitAuthenticationError) {
              this.remoteAuthenticationFailure = error;
              await this.refresh();
            } else new import_obsidian13.Notice(error instanceof Error ? error.message : "Push failed.", 7e3);
          }
        }
      });
    } else {
      const connect = buttonEl(remoteLine, "Set up remote repository", "vvc-link-button");
      connect.addEventListener("click", () => new RemoteRepositoryModal(this.plugin, this.remote).open());
    }
    if (this.remote.configured && this.remoteAuthenticationFailure) {
      const help = htmlEl(this.bodyEl, "div", "vvc-remote-auth-help");
      showGitAuthenticationFailure(help, this.plugin, this.remoteAuthenticationFailure);
    }
    const commitSection = htmlEl(this.bodyEl, "div", "vvc-section vvc-commit-section");
    const commitHeading = htmlEl(commitSection, "div", "vvc-commit-heading");
    const label = htmlEl(commitHeading, "label", "vvc-field-label vvc-panel-title", "Commit message");
    const commitButton = buttonEl(commitHeading, "Commit", "vvc-title-action vvc-commit-action");
    const textarea = htmlEl(commitSection, "textarea", "vvc-commit-input");
    textarea.rows = 2;
    textarea.placeholder = "Describe this version\u2026";
    textarea.value = this.commitDraft;
    textarea.addEventListener("input", () => {
      this.commitDraft = textarea.value;
      this.commitDraftIsAutomatic = false;
    });
    label.htmlFor = "";
    const hasStaged = status.some((entry) => entry.staged);
    commitButton.disabled = !hasStaged;
    onAsync(commitButton, "click", async () => {
      let message;
      if (this.commitDraftIsAutomatic) {
        message = defaultCommitMessage();
        this.commitDraft = message;
        textarea.value = message;
      } else {
        message = textarea.value.trim();
      }
      if (!message) {
        new import_obsidian13.Notice("Enter a commit message first.");
        textarea.focus();
        return;
      }
      const finishCommit = async () => {
        await this.plugin.git.commit(message);
        this.commitDraft = defaultCommitMessage();
        this.commitDraftIsAutomatic = true;
        textarea.value = this.commitDraft;
        new import_obsidian13.Notice("Commit created.");
        await this.refresh();
      };
      commitButton.disabled = true;
      try {
        await finishCommit();
      } catch (error) {
        commitButton.disabled = false;
        const messageText = error instanceof Error ? error.message : String(error);
        if (/user\.email|user\.name|identity|who you are/i.test(messageText)) {
          new import_obsidian13.Notice("Git author identity is not configured. Set it in Vault Version Control settings or Git config.", 7e3);
        } else {
          new import_obsidian13.Notice(gitFailureNotice(error, "commit"), 7e3);
        }
      }
    });
    this.renderChangeSection(
      "Staged changes",
      status.filter((entry) => entry.staged),
      true
    );
    this.renderChangeSection(
      "Changes",
      status.filter((entry) => entry.changed),
      false
    );
    this.renderVaultHistory(status, currentBranch, branches, graph);
  }
  renderChangeSection(title2, entries, stagedSection) {
    const settingKey = stagedSection ? "stagedChangesCollapsed" : "changesCollapsed";
    const section = htmlEl(this.bodyEl, "div", "vvc-change-section");
    const header = htmlEl(section, "div", "vvc-section-header");
    const toggle = buttonEl(header, "", "vvc-section-toggle");
    const chevron = htmlEl(toggle, "span", "vvc-section-chevron");
    const collapsed = this.plugin.settings[settingKey];
    (0, import_obsidian13.setIcon)(chevron, collapsed ? "chevron-right" : "chevron-down");
    htmlEl(toggle, "span", "vvc-panel-title", title2);
    htmlEl(toggle, "span", "vvc-section-count", String(entries.length));
    toggle.setAttribute("aria-expanded", String(!collapsed));
    toggle.setAttribute("aria-label", `${collapsed ? "Expand" : "Collapse"} ${title2}`);
    const allButton = buttonEl(header, stagedSection ? "Unstage all" : "Stage all", "vvc-title-action");
    allButton.disabled = entries.length === 0;
    onAsync(allButton, "click", async () => {
      allButton.disabled = true;
      try {
        if (stagedSection) {
          await this.plugin.git.unstageAll();
        } else {
          const nestedDirty = entries.filter((entry) => entry.isGitLink && entry.gitLinkDirty);
          await this.plugin.git.stageAll();
          if (nestedDirty.length) {
            const noun = nestedDirty.length === 1 ? "repository has" : "repositories have";
            new import_obsidian13.Notice(
              `Stage all completed. ${nestedDirty.length} nested Git ${noun} uncommitted internal changes that the Vault repository cannot stage. Commit inside ${nestedDirty.length === 1 ? "that repository" : "those repositories"} first, then stage the updated repository reference here.`,
              9e3
            );
          }
        }
        await this.refresh();
      } catch (error) {
        allButton.disabled = false;
        new import_obsidian13.Notice(gitFailureNotice(error, "stage"), 7e3);
      }
    });
    const content2 = htmlEl(section, "div", "vvc-change-content");
    if (collapsed) section.classList.add("is-collapsed");
    onAsync(toggle, "click", async () => {
      const next = !this.plugin.settings[settingKey];
      this.plugin.settings[settingKey] = next;
      section.classList.toggle("is-collapsed", next);
      (0, import_obsidian13.setIcon)(chevron, next ? "chevron-right" : "chevron-down");
      toggle.setAttribute("aria-expanded", String(!next));
      toggle.setAttribute("aria-label", `${next ? "Expand" : "Collapse"} ${title2}`);
      await this.plugin.saveSettings();
    });
    const list = htmlEl(content2, "div", "vvc-file-list");
    if (!entries.length) {
      htmlEl(list, "div", "vvc-empty vvc-empty-compact", stagedSection ? "No staged changes." : "Working tree clean.");
      return;
    }
    for (const entry of entries) this.renderFileRow(list, entry, stagedSection);
  }
  renderFileRow(parent, entry, stagedSection) {
    const row = htmlEl(parent, "div", "vvc-file-row");
    row.dataset.path = entry.path;
    const code = stagedSection ? entry.indexCode : entry.indexCode === "?" ? "?" : entry.workTreeCode;
    const controls = htmlEl(row, "div", "vvc-file-controls");
    const toggle = buttonEl(controls, "", "vvc-icon-button vvc-stage-button");
    (0, import_obsidian13.setIcon)(toggle, stagedSection ? "minus" : "plus");
    const stageLabel = stagedSection ? `Unstage ${entry.path}` : entry.isGitLink && entry.gitLinkDirty && !entry.gitLinkHeadChanged ? `Nested Git repository: commit its internal changes first` : `Stage ${entry.path}`;
    toggle.setAttribute("aria-label", stageLabel);
    const stoppedTracking = stagedSection && code === "D" && fs9.existsSync(path6.join(this.plugin.git.vaultPath, entry.path));
    const status = htmlEl(controls, "span", "vvc-file-status", stoppedTracking ? "I" : statusLetter(code));
    status.setAttribute("aria-label", stoppedTracking ? "Stopped tracking; local file kept" : code === "?" || code === "A" ? "Added" : code === "D" ? "Deleted" : code === "R" ? "Renamed" : code === "C" ? "Copied" : code === "U" ? "Unmerged" : "Modified");
    if (stoppedTracking) {
      row.classList.add("vvc-stopped-tracking");
      row.title = "Stopped tracking \xB7 local file kept";
    }
    const name2 = buttonEl(row, entry.path, "vvc-file-name");
    const pathTitle = entry.originalPath ? `${entry.originalPath} \u2192 ${entry.path}` : entry.path;
    if (entry.isGitLink) {
      const nestedState = entry.gitLinkDirty ? "Nested Git repository \u2014 contains uncommitted internal changes" : "Nested Git repository";
      name2.title = `${pathTitle} \xB7 ${nestedState}`;
      row.classList.add("is-gitlink");
    } else {
      name2.title = pathTitle;
    }
    let hoverTimer = null;
    const cancelOpen = () => {
      if (hoverTimer !== null) {
        window.clearTimeout(hoverTimer);
        hoverTimer = null;
      }
    };
    name2.addEventListener("mouseenter", () => {
      cancelOpen();
      this.plugin.fileHistoryPopover.cancelHide();
      hoverTimer = window.setTimeout(() => {
        hoverTimer = null;
        void this.plugin.fileHistoryPopover.showHover(entry.path, name2.getBoundingClientRect());
      }, HOVER_OPEN_MS);
    });
    name2.addEventListener("mouseleave", () => {
      cancelOpen();
      this.plugin.fileHistoryPopover.scheduleHide();
    });
    row.addEventListener("mouseenter", () => this.plugin.fileHistoryPopover.cancelHide());
    row.addEventListener("mouseleave", () => this.plugin.fileHistoryPopover.scheduleHide());
    onAsync(name2, "click", async () => {
      const file = this.plugin.app.vault.getAbstractFileByPath(entry.path);
      if (file instanceof import_obsidian13.TFile) await this.plugin.app.workspace.getLeaf(false).openFile(file);
    });
    row.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      const menu = new import_obsidian13.Menu();
      menu.addItem((item) => {
        item.setTitle("View File History").setIcon("history").onClick(() => {
          void this.plugin.fileHistoryPopover.showPinned(entry.path, { x: event.clientX, y: event.clientY });
        });
      });
      const currentFile = this.plugin.app.vault.getAbstractFileByPath(entry.path);
      if (currentFile instanceof import_obsidian13.TFile && isTextFile(currentFile)) {
        menu.addItem((item) => {
          item.setTitle("Compare with\u2026").setIcon("diff").onClick(() => {
            void this.plugin.compareFileWith(currentFile);
          });
        });
      }
      menu.showAtMouseEvent(event);
    });
    onAsync(toggle, "click", async () => {
      toggle.disabled = true;
      try {
        if (stagedSection) {
          await this.plugin.git.unstageFile(entry.path);
        } else if (entry.isGitLink && entry.gitLinkDirty && !entry.gitLinkHeadChanged) {
          new import_obsidian13.Notice(
            `${entry.path} is a nested Git repository with uncommitted internal changes. The Vault repository cannot stage those files directly. Commit them inside the nested repository first; then its updated commit reference can be staged here.`,
            9e3
          );
        } else {
          await this.plugin.git.stageFile(entry.path);
          if (entry.isGitLink && entry.gitLinkDirty) {
            new import_obsidian13.Notice(
              `Staged the current commit reference for ${entry.path}. Uncommitted changes inside that nested repository are not included.`,
              7e3
            );
          }
        }
        await this.refresh();
      } catch (error) {
        toggle.disabled = false;
        new import_obsidian13.Notice(gitFailureNotice(error, "stage"), 7e3);
      }
    });
  }
  renderVaultHistory(status, currentBranch, branches, graph) {
    const section = htmlEl(this.bodyEl, "div", "vvc-history-section");
    const header = htmlEl(section, "div", "vvc-history-header vvc-history-toggle-header");
    const toggle = buttonEl(header, "", "vvc-history-toggle");
    const chevron = htmlEl(toggle, "span", "vvc-history-chevron");
    (0, import_obsidian13.setIcon)(chevron, this.plugin.settings.vaultHistoryCollapsed ? "chevron-right" : "chevron-down");
    htmlEl(toggle, "span", "vvc-history-title", "Vault History");
    toggle.setAttribute("aria-expanded", String(!this.plugin.settings.vaultHistoryCollapsed));
    toggle.setAttribute("aria-label", this.plugin.settings.vaultHistoryCollapsed ? "Expand Vault History" : "Collapse Vault History");
    onAsync(toggle, "click", async () => {
      this.plugin.settings.vaultHistoryCollapsed = !this.plugin.settings.vaultHistoryCollapsed;
      await this.plugin.saveSettings();
      this.renderRepository(status, currentBranch, branches, graph);
    });
    if (this.plugin.settings.vaultHistoryCollapsed) return;
    const switchRow = htmlEl(section, "div", "vvc-switch-row");
    const select = htmlEl(switchRow, "select", "vvc-branch-select");
    for (const branch of branches) {
      const option = createEl("option");
      option.value = branch.name;
      option.textContent = branch.name;
      option.selected = branch.name === currentBranch;
      select.appendChild(option);
    }
    if (!branches.length && currentBranch && currentBranch !== "(detached)") {
      const option = createEl("option");
      option.value = currentBranch;
      option.textContent = currentBranch;
      option.selected = true;
      select.appendChild(option);
    }
    const switchButton = buttonEl(switchRow, "Switch", "vvc-button");
    switchButton.disabled = select.options.length === 0 || select.value === currentBranch;
    select.addEventListener("change", () => {
      switchButton.disabled = !select.value || select.value === currentBranch;
    });
    onAsync(switchButton, "click", async () => {
      const branch = select.value;
      if (!branch || branch === currentBranch) return;
      switchButton.disabled = true;
      try {
        if (!await this.plugin.git.isClean()) {
          switchButton.disabled = false;
          new import_obsidian13.Notice(gitFailureNotice(new Error("Working tree not clean"), "branch"), 7e3);
          return;
        }
        await this.plugin.git.switchBranch(branch);
        new import_obsidian13.Notice(`Switched to branch: ${branch}`);
        await this.refresh();
      } catch (error) {
        switchButton.disabled = false;
        new import_obsidian13.Notice(gitFailureNotice(error, "branch"), 7e3);
      }
    });
    const graphEl = htmlEl(section, "div", "vvc-graph");
    if (!graph.length) {
      htmlEl(graphEl, "div", "vvc-empty", "No committed Vault history yet.");
      return;
    }
    const branchesAtHash = /* @__PURE__ */ new Map();
    const localBranchNames = new Set(branches.map((branch) => branch.name));
    for (const branch of branches) {
      if (!branch.hash) continue;
      const list = branchesAtHash.get(branch.hash) ?? [];
      list.push(branch);
      branchesAtHash.set(branch.hash, list);
    }
    const originsAtHash = /* @__PURE__ */ new Map();
    for (const origin of this.branchOrigins) {
      const list = originsAtHash.get(origin.hash) ?? [];
      if (!list.includes(origin.branch)) list.push(origin.branch);
      originsAtHash.set(origin.hash, list);
    }
    for (const laneRow of computeGraphLaneRows(graph, branches, this.historyFocusBranch || currentBranch, this.branchOrigins)) {
      const entry = laneRow.entry;
      const row = htmlEl(graphEl, "div", "vvc-graph-row");
      this.renderGraphLanes(row, laneRow);
      const details = htmlEl(row, "div", "vvc-graph-details");
      const top = htmlEl(details, "div", "vvc-graph-top");
      htmlEl(top, "div", "vvc-history-subject", entry.subject || "(no commit message)");
      const actions = htmlEl(top, "div", "vvc-graph-row-actions");
      const viewMessage = buttonEl(actions, "", "vvc-icon-button vvc-start-button vvc-view-commit-button");
      (0, import_obsidian13.setIcon)(viewMessage, "message-square-text");
      viewMessage.title = "View full message";
      viewMessage.addEventListener("click", (event) => {
        event.stopPropagation();
        new ViewCommitMessageModal(this.plugin, entry).open();
      });
      const currentTip = branches.some((branch) => branch.current && branch.hash === entry.hash);
      if (currentTip) {
        const edit = buttonEl(actions, "Edit message", "vvc-link-button vvc-start-button");
        edit.setAttribute("aria-label", `Edit message for latest commit ${entry.shortHash}`);
        edit.addEventListener("click", () => new EditCommitMessageModal(this.plugin, entry).open());
      }
      const start = buttonEl(actions, "Start Here", "vvc-link-button vvc-start-button");
      onAsync(start, "click", async () => {
        if (!await this.plugin.git.isClean()) {
          new import_obsidian13.Notice("Commit the current changes before starting from a historical version.", 6e3);
          return;
        }
        new StartFromVersionModal(this.plugin, entry).open();
      });
      const originBranches = originsAtHash.get(entry.hash) ?? [];
      if (originBranches.length) {
        htmlEl(
          details,
          "div",
          "vvc-branch-origin-hint",
          `branched to ${originBranches.join(", ")}`
        );
      }
      const tipBranches = branchesAtHash.get(entry.hash) ?? [];
      const extraDecorations = entry.decorations.split(/,\s*/).filter(Boolean).map((raw) => raw.replace(/^HEAD\s*->\s*/, "").trim()).filter((label) => label && label !== "HEAD" && !localBranchNames.has(label));
      const isRoot = !entry.parents.trim();
      if (tipBranches.length || extraDecorations.length || isRoot) {
        const decorations = htmlEl(details, "div", "vvc-history-decorations");
        for (const branch of tipBranches) {
          const chip = buttonEl(
            decorations,
            branch.name,
            "vvc-history-decoration vvc-branch-focus-chip"
          );
          if (branch.current) chip.classList.add("is-current");
          const isFocused = branch.name === this.historyFocusBranch;
          if (isFocused) chip.classList.add("is-focus");
          chip.setAttribute("aria-pressed", String(isFocused));
          chip.setAttribute(
            "aria-label",
            isFocused ? branch.current ? `${branch.name} is the current Git branch and the focused history branch` : `${branch.name} is the focused history branch` : branch.current ? `${branch.name} is the current Git branch; focus Vault History on it` : `Focus Vault History on ${branch.name}`
          );
          chip.title = isFocused ? branch.current ? `${branch.name} \xB7 Current branch \xB7 Focused in Vault History` : `${branch.name} \xB7 Focused in Vault History` : branch.current ? `${branch.name} \xB7 Current branch` : `Focus Vault History on ${branch.name}`;
          chip.addEventListener("click", (event) => {
            event.stopPropagation();
            if (branch.name === this.historyFocusBranch) return;
            const scrollTop = this.bodyEl.scrollTop;
            const scrollLeft = this.bodyEl.scrollLeft;
            this.historyFocusBranch = branch.name;
            this.renderRepository(status, currentBranch, branches, graph);
            this.bodyEl.scrollTop = scrollTop;
            this.bodyEl.scrollLeft = scrollLeft;
          });
        }
        for (const label of extraDecorations) {
          htmlEl(decorations, "span", "vvc-history-decoration", label);
        }
        if (isRoot) {
          htmlEl(decorations, "span", "vvc-history-decoration is-root", "Root");
        }
      }
      const meta2 = [entry.shortHash, entry.timestamp ? formatDate(entry.timestamp) : ""];
      htmlEl(details, "div", "vvc-history-meta", meta2.filter(Boolean).join(" \xB7 "));
    }
  }
  renderGraphLanes(parent, laneRow) {
    const laneCount = Math.min(
      MAX_VISIBLE_GRAPH_LANES,
      Math.max(1, laneRow.beforeCount, laneRow.afterCount, laneRow.nodeLane + 1)
    );
    const laneSpacing = 16;
    const laneInset = 9;
    const nodeCenterY = 15;
    const laneWidth = Math.max(34, laneInset * 2 + (laneCount - 1) * laneSpacing + 2);
    const lanesEl = htmlEl(parent, "div", "vvc-graph-lanes");
    lanesEl.style.width = `${laneWidth}px`;
    const laneX = (lane) => laneInset + lane * laneSpacing;
    const addVertical = (lane, top, bottom, extraClass = "") => {
      const segment = htmlEl(lanesEl, "span", `vvc-lane-line vvc-lane-vertical ${extraClass}`.trim());
      segment.style.left = `${laneX(lane)}px`;
      segment.style.top = top;
      segment.style.bottom = bottom;
      return segment;
    };
    const addHorizontal = (fromLane, toLane, top, extraClass = "") => {
      if (fromLane === toLane) return;
      const left = Math.min(laneX(fromLane), laneX(toLane));
      const right = Math.max(laneX(fromLane), laneX(toLane));
      const segment = htmlEl(lanesEl, "span", `vvc-lane-line vvc-lane-horizontal ${extraClass}`.trim());
      segment.style.left = `${left}px`;
      segment.style.width = `${right - left}px`;
      segment.style.top = top;
    };
    for (const continuation of laneRow.continuations) {
      if (continuation.fromLane === continuation.toLane) {
        addVertical(continuation.fromLane, "0", "0");
      } else {
        addVertical(continuation.fromLane, "0", "50%");
        addHorizontal(continuation.fromLane, continuation.toLane, "50%");
        addVertical(continuation.toLane, "50%", "0");
      }
    }
    if (!laneRow.startsHere) {
      for (const incomingLane of laneRow.incomingLanes) {
        const above = addVertical(incomingLane, "0", "auto", "vvc-lane-incoming");
        above.style.height = `${nodeCenterY}px`;
        addHorizontal(incomingLane, laneRow.nodeLane, `${nodeCenterY}px`, "vvc-lane-incoming");
      }
    }
    for (const parentLane of laneRow.parentLanes) {
      addHorizontal(laneRow.nodeLane, parentLane, `${nodeCenterY}px`, "vvc-lane-parent");
      addVertical(parentLane, `${nodeCenterY}px`, "0", "vvc-lane-parent");
    }
    for (const lane of [SOURCE_GRAPH_LANE, OTHER_GRAPH_LANE]) {
      const count = laneRow.aggregatePathCounts[lane] || 0;
      if (count <= 1) continue;
      const aggregate = htmlEl(lanesEl, "span", "vvc-lane-aggregate", "\u22EF");
      aggregate.style.left = `${laneX(lane)}px`;
      aggregate.title = lane === SOURCE_GRAPH_LANE ? `${count} source / ancestor paths are aggregated in this lane` : `${count} other branch paths are aggregated in this lane`;
    }
    const node = htmlEl(lanesEl, "span", "vvc-lane-node");
    node.style.left = `${laneX(laneRow.nodeLane)}px`;
    node.style.top = `${nodeCenterY}px`;
    node.title = laneRow.entry.shortHash;
    if (/\bHEAD\s*->/.test(laneRow.entry.decorations)) node.classList.add("is-current");
    if (laneRow.isFocusTip) node.classList.add("is-focus");
    if (laneRow.entry.decorations) node.classList.add("is-ref-tip");
    if (!laneRow.entry.parents.trim()) node.classList.add("is-root");
  }
};
var VaultVersionControlSettingTab = class extends import_obsidian13.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  getSettingDefinitions() {
    return [
      { name: "Git executable", aliases: ["Auto detect", "Custom Git path"], render: (row) => this.renderMode(row) },
      {
        name: "Custom Git executable",
        visible: () => this.plugin.settings.gitMode === "custom",
        render: (row) => this.renderPath(row)
      },
      {
        name: "Git environment",
        aliases: ["Git version", "Check again"],
        render: (row) => this.renderEnvironment(this.panel(row))
      },
      {
        name: "Commit identity",
        aliases: ["Author", "Name", "Email"],
        render: (row) => this.renderIdentity(this.panel(row))
      },
      {
        name: "Support development",
        visible: () => !!this.funding(),
        render: (row) => this.renderSupport(this.panel(row))
      }
    ];
  }
  panel(row) {
    row.settingEl.replaceChildren();
    row.settingEl.classList.add("vvc-settings-panel");
    return row.settingEl;
  }
  refreshSettings() {
    if ((0, import_obsidian13.requireApiVersion)("1.13.0")) {
      this.update();
    } else {
      this.renderLegacy();
    }
  }
  // Obsidian before 1.13 calls display directly.
  display() {
    this.renderLegacy();
  }
  renderLegacy() {
    const container = this.containerEl;
    container.replaceChildren();
    const heading2 = htmlEl(container, "h2", "vvc-settings-heading", "Vault Version Control");
    htmlEl(heading2, "span", "vvc-settings-version", `v${this.plugin.manifest.version}`);
    this.renderMode(new import_obsidian13.Setting(container));
    if (this.plugin.settings.gitMode === "custom") this.renderPath(new import_obsidian13.Setting(container));
    this.renderEnvironment(container);
    this.renderIdentity(container);
    this.renderSupport(container);
  }
  renderMode(row) {
    row.setName("Git executable").setDesc("Auto detect is recommended. Use Custom only when you need a specific Git installation.").addDropdown((dropdown2) => {
      dropdown2.addOption("auto", "Auto detect (recommended)").addOption("custom", "Custom").setValue(this.plugin.settings.gitMode).onChange(async (value) => {
        this.plugin.settings.gitMode = value;
        this.plugin.git.invalidateDetection();
        await this.plugin.saveSettings();
        await this.plugin.refreshVersionControlNow();
        this.refreshSettings();
      });
    });
  }
  renderPath(row) {
    row.setName("Custom Git executable").setDesc("Executable name or full path, for example /opt/homebrew/bin/git.").addText((text) => {
      text.setPlaceholder("/path/to/git").setValue(this.plugin.settings.gitExecutable).onChange(async (value) => {
        this.plugin.settings.gitExecutable = value.trim();
        this.plugin.git.invalidateDetection();
        await this.plugin.saveSettings();
      });
    }).addButton((button) => {
      button.setButtonText("Test").onClick(async () => {
        button.setDisabled(true);
        try {
          this.plugin.git.invalidateDetection();
          const environment = await this.plugin.git.detectGit(true);
          if (environment.available) {
            new import_obsidian13.Notice(`Git is available: ${environment.resolvedPath || environment.executable}`);
          } else {
            new import_obsidian13.Notice(environment.message || "Custom Git is unavailable.", 7e3);
          }
          this.refreshSettings();
          await this.plugin.refreshVersionControlNow();
        } finally {
          button.setDisabled(false);
        }
      });
    });
  }
  renderEnvironment(container) {
    const environmentPanel = htmlEl(container, "div", "vvc-settings-status");
    htmlEl(environmentPanel, "div", "vvc-settings-status-title", "Git environment");
    const environmentText = htmlEl(environmentPanel, "div", "vvc-settings-status-copy", "Checking\u2026");
    const environmentActions = htmlEl(environmentPanel, "div", "vvc-settings-actions");
    const checkButton = buttonEl(environmentActions, "Check again", "vvc-button");
    const updateEnvironment = async (force = false) => {
      checkButton.disabled = true;
      try {
        const environment = await this.plugin.git.detectGit(force);
        if (environment.available) {
          const modeLabel = environment.mode === "auto" ? "Auto detected" : "Custom";
          environmentText.textContent = `${modeLabel}: ${environment.resolvedPath || environment.executable} \xB7 ${environment.version}`;
        } else if (environment.kind === "xcode_license") {
          environmentText.textContent = "Apple Git was found, but the Xcode license has not been accepted.";
        } else if (environment.kind === "command_line_tools") {
          environmentText.textContent = "Apple Git requires the macOS Command Line Tools.";
        } else {
          environmentText.textContent = environment.message || "No usable Git installation was found.";
        }
      } catch (error) {
        environmentText.textContent = error instanceof Error ? error.message : String(error);
      } finally {
        checkButton.disabled = false;
      }
    };
    onAsync(checkButton, "click", async () => {
      this.plugin.git.invalidateDetection();
      await updateEnvironment(true);
      await this.plugin.refreshVersionControlNow();
    });
    void updateEnvironment(false);
  }
  renderIdentity(container) {
    const identitySection = htmlEl(container, "section", "vvc-settings-section vvc-identity-section");
    htmlEl(identitySection, "div", "vvc-settings-section-title", "Commit identity");
    htmlEl(
      identitySection,
      "div",
      "vvc-settings-section-copy",
      "Identity used when creating commits in this Vault."
    );
    const identityOptions = htmlEl(identitySection, "div", "vvc-identity-options");
    const gitOption = htmlEl(identityOptions, "label", "vvc-identity-option");
    const gitRadio = htmlEl(gitOption, "input", "vvc-identity-radio");
    gitRadio.type = "radio";
    gitRadio.name = "vvc-identity-mode";
    gitRadio.value = "git";
    gitRadio.checked = this.plugin.settings.identityMode === "git";
    const gitOptionBody = htmlEl(gitOption, "div", "vvc-identity-option-body");
    htmlEl(gitOptionBody, "div", "vvc-identity-option-title", "Use Git configuration (recommended)");
    htmlEl(
      gitOptionBody,
      "div",
      "vvc-identity-option-copy",
      "Use the author identity currently resolved by Git for this Vault."
    );
    const resolvedIdentity = htmlEl(gitOptionBody, "div", "vvc-identity-resolved", "Checking current identity\u2026");
    const vaultOption = htmlEl(identityOptions, "label", "vvc-identity-option");
    const vaultRadio = htmlEl(vaultOption, "input", "vvc-identity-radio");
    vaultRadio.type = "radio";
    vaultRadio.name = "vvc-identity-mode";
    vaultRadio.value = "vault";
    vaultRadio.checked = this.plugin.settings.identityMode === "vault";
    const vaultOptionBody = htmlEl(vaultOption, "div", "vvc-identity-option-body");
    htmlEl(vaultOptionBody, "div", "vvc-identity-option-title", "Override for this Vault");
    htmlEl(
      vaultOptionBody,
      "div",
      "vvc-identity-option-copy",
      "Use a Vault-specific author name and email managed by Vault Version Control."
    );
    const overrideFields = htmlEl(identityOptions, "div", "vvc-identity-fields");
    overrideFields.hidden = this.plugin.settings.identityMode !== "vault";
    new import_obsidian13.Setting(overrideFields).setName("Name").addText((text) => {
      text.setPlaceholder("Your name").setValue(this.plugin.settings.authorName).onChange(async (value) => {
        this.plugin.settings.authorName = value;
        await this.plugin.saveSettings();
      });
    });
    new import_obsidian13.Setting(overrideFields).setName("Email").addText((text) => {
      text.setPlaceholder("you@example.com").setValue(this.plugin.settings.authorEmail).onChange(async (value) => {
        this.plugin.settings.authorEmail = value;
        await this.plugin.saveSettings();
      });
    });
    const updateOptionState = () => {
      gitOption.classList.toggle("is-selected", this.plugin.settings.identityMode === "git");
      vaultOption.classList.toggle("is-selected", this.plugin.settings.identityMode === "vault");
      overrideFields.hidden = this.plugin.settings.identityMode !== "vault";
    };
    updateOptionState();
    const readResolvedIdentity = async () => {
      try {
        const environment = await this.plugin.git.detectGit();
        if (!environment.available) {
          resolvedIdentity.textContent = "Git is unavailable; the current identity cannot be checked yet.";
          return { name: "", email: "" };
        }
        if (!this.plugin.git.hasLocalRepository()) {
          resolvedIdentity.textContent = "No Git repository is initialized in this Vault.";
          return { name: "", email: "" };
        }
        await this.plugin.git.applyConfiguredIdentity();
        const identity = await this.plugin.git.getIdentity();
        if (!identity.name && !identity.email) {
          resolvedIdentity.textContent = "No author identity is currently configured.";
        } else {
          resolvedIdentity.textContent = `${identity.name || "(no name)"} <${identity.email || "no email"}>`;
        }
        return identity;
      } catch (error) {
        resolvedIdentity.textContent = error instanceof Error ? error.message : String(error);
        return { name: "", email: "" };
      }
    };
    let currentIdentityPromise = readResolvedIdentity();
    onAsync(gitRadio, "change", async () => {
      if (!gitRadio.checked) return;
      this.plugin.settings.identityMode = "git";
      await this.plugin.saveSettings();
      updateOptionState();
      currentIdentityPromise = readResolvedIdentity();
    });
    onAsync(vaultRadio, "change", async () => {
      if (!vaultRadio.checked) return;
      if (!this.plugin.settings.authorName.trim() && !this.plugin.settings.authorEmail.trim()) {
        const identity = await currentIdentityPromise;
        this.plugin.settings.authorName = identity.name;
        this.plugin.settings.authorEmail = identity.email;
      }
      this.plugin.settings.identityMode = "vault";
      await this.plugin.saveSettings();
      this.refreshSettings();
    });
  }
  funding() {
    return fundingLinkFromManifest(
      this.plugin.manifest.fundingUrl
    );
  }
  renderSupport(container) {
    const funding = this.funding();
    if (funding) {
      const supportSection = htmlEl(container, "section", "vvc-settings-section vvc-support-section");
      htmlEl(supportSection, "div", "vvc-settings-section-title", "Support Development");
      htmlEl(
        supportSection,
        "div",
        "vvc-settings-section-copy",
        "Vault Version Control is free to use. If you find it useful, you can support its continued development."
      );
      new import_obsidian13.Setting(supportSection).setName(funding.label).setDesc("Optional support. Opens in your system's default browser.").addButton((button) => {
        button.setButtonText("Open in browser").onClick(async () => {
          try {
            await this.plugin.openFundingPage(funding.url);
          } catch (error) {
            new import_obsidian13.Notice(error instanceof Error ? error.message : "Unable to open funding page.", 7e3);
          }
        });
      });
    }
  }
};
function hasSaveDialog(value) {
  return isRecord(value) && isRecord(value.dialog) && typeof value.dialog.showSaveDialog === "function";
}
var VaultVersionControlPlugin = class extends import_obsidian13.Plugin {
  constructor() {
    super(...arguments);
    this.settings = { ...DEFAULT_SETTINGS };
    this.refreshTimer = null;
    this.unloaded = false;
    this.attachmentBatch = new AttachmentBatch(() => this.requestRefresh(0));
    this.attachmentRevision = 0;
    this.attachmentModal = null;
    this.repositoryInitializationPromise = null;
    this.lastContextMenuPoint = { x: 24, y: 24 };
    this.lastMarkdownTypography = null;
    this.typographyRefreshRaf = null;
    this.historyPreviewPaths = /* @__PURE__ */ new Set();
    this.historyPreviewInfo = /* @__PURE__ */ new Map();
    this.historyPreviewMaintenanceTimer = null;
    this.ignoreConfirmationThreshold = 100;
  }
  attachmentHost() {
    const root = this.git.vaultPath;
    return {
      app: this.app,
      root,
      batch: this.attachmentBatch,
      readView: () => this.settings.attachmentView,
      saveView: async (view) => {
        this.settings.attachmentView = view;
        await this.saveData(this.settings);
      },
      openTrash: () => this.manageAttachments(void 0, "Trash"),
      checkedPath: (name2) => checkedVaultFilePath(root, name2),
      gitStates: () => this.git.attachmentGitStates(),
      ignoredPath: async (name2) => (await this.git.run(
        ["check-ignore", "--no-index", "-q", "--", "./" + name2],
        [0, 1]
      )).code === 0,
      revision: () => this.attachmentRevision,
      isPreview: (name2) => this.isHistoryPreviewFilePath(name2),
      checkReady: (notePaths) => {
        if (this.unloaded || this.repositoryInitializationPromise != null || this.git.isNetworkBusy() || fs9.existsSync(path6.join(root, ".vvc-remote-import-pending")) || fs9.existsSync(path6.join(root, ".git", "vvc-import-pending"))) {
          throw new Error("Wait for repository operations to finish before checking attachments.");
        }
        assertNoUnsavedMarkdownViews(this.app, root, notePaths);
      }
    };
  }
  localizeAttachments(file) {
    if (file instanceof import_obsidian13.TFile && (!isMarkdownPath(file.path) || this.isHistoryPreviewFilePath(file.path))) {
      new import_obsidian13.Notice("Choose a saved Markdown note.");
      return;
    }
    this.manageAttachments(file);
  }
  // An explicit null opens remote attachments for the entire vault.
  manageAttachments(remoteSource, start) {
    if (this.attachmentBatch.active) {
      new import_obsidian13.Notice("An attachment task is already running.");
      return;
    }
    this.attachmentModal?.close();
    const modal = new AttachmentManagerModal(this.attachmentHost(), () => {
      if (this.attachmentModal === modal) this.attachmentModal = null;
    }, remoteSource, start);
    this.attachmentModal = modal;
    modal.open();
  }
  isHistoryPreviewFilePath(filePath) {
    return this.historyPreviewPaths.has(filePath);
  }
  needsIgnoreConfirmation(items) {
    return items.reduce((count, entry) => count + entry.trackedFiles, 0) >= this.ignoreConfirmationThreshold;
  }
  showIgnoreResult(result) {
    if (!result.changed) return;
    const label = `Ignored ${result.changed} ${result.changed === 1 ? "item" : "items"} \xB7 Local files kept`;
    const detail = result.trackedFiles > 0 ? `${result.trackedFiles} ${result.trackedFiles === 1 ? "file" : "files"} stopped tracking. Local files kept.` : "Local files kept.";
    const content2 = createFragment();
    const row = htmlEl(content2, "div", "vvc-ignore-notice");
    const message = htmlEl(row, "span", "vvc-ignore-notice-message", label);
    message.title = detail;
    let undo = null;
    if (result.undoId !== void 0) {
      undo = buttonEl(row, "Undo", "vvc-ignore-notice-undo");
      undo.title = "Undo this Ignore from Git action";
      undo.setAttribute("aria-label", "Undo last Ignore from Git action");
    }
    const notice = new import_obsidian13.Notice(content2, 8500);
    if (undo) {
      onAsync(undo, "click", async (event) => {
        event.stopPropagation();
        if (undo.disabled) return;
        undo.disabled = true;
        try {
          await this.git.undoLastIgnore(result.undoId);
        } catch (error) {
          undo.disabled = false;
          new import_obsidian13.Notice(error instanceof Error ? error.message : "Unable to undo Ignore safely.", 8e3);
          return;
        }
        notice.hide();
        new import_obsidian13.Notice("Ignore undone. Local files kept.");
        try {
          await this.refreshVersionControlNow();
        } catch {
          new import_obsidian13.Notice("Ignore was undone, but the Git status view could not refresh.", 8e3);
        }
      });
    }
  }
  async ignoreSinglePathFromGit(filePath) {
    try {
      const [file] = await this.git.inspectIgnoreFiles([filePath]);
      if (this.needsIgnoreConfirmation([file])) {
        new ConfirmExcludeFilesModal(this, [file], false).open();
        return;
      }
      const result = await this.git.ignoreFiles([filePath]);
      this.showIgnoreResult(result);
      await this.refreshVersionControlNow();
    } catch (error) {
      new import_obsidian13.Notice(error instanceof Error ? error.message : "Unable to ignore path.", 7e3);
    }
  }
  async onload() {
    await this.loadSettings();
    this.git = new GitService(this);
    this.fileHistoryPopover = new FileHistoryPopover(this);
    this.registerEditorExtension(historyPreviewReadOnlyExtension);
    this.registerView(VIEW_TYPE, (leaf) => new VersionControlView(leaf, this));
    this.registerView(DIFF_VIEW_TYPE, (leaf) => new DiffView(leaf, this));
    this.addSettingTab(new VaultVersionControlSettingTab(this.app, this));
    this.addRibbonIcon("git-branch", "Open Version Control", async () => {
      await this.activateVersionControlView();
    });
    this.addCommand({
      id: "open-version-control",
      name: "Open Version Control",
      callback: async () => {
        await this.activateVersionControlView();
      }
    });
    this.addCommand({
      id: "manage-attachments",
      name: "Manage attachments",
      callback: () => this.manageAttachments()
    });
    this.addCommand({
      id: "scan-orphaned-attachments",
      name: "Scan orphaned attachments",
      callback: () => this.manageAttachments(void 0, "Orphaned")
    });
    this.addCommand({
      id: "localize-remote-images",
      name: "Localize remote images and PDFs in current note",
      checkCallback: (checking) => {
        const file = this.app.workspace.getActiveFile();
        if (!file || !isMarkdownPath(file.path) || this.isHistoryPreviewFilePath(file.path)) return false;
        if (!checking) this.localizeAttachments(file);
        return true;
      }
    });
    this.addCommand({
      id: "scan-remote-attachments",
      name: "Scan remote attachments in vault",
      callback: () => this.localizeAttachments(null)
    });
    this.addCommand({
      id: "refresh-git-status",
      name: "Refresh Git Status",
      callback: async () => {
        await this.refreshVersionControlNow(true);
      }
    });
    registerNoteMenu(this, () => this.attachmentHost());
    registerImageMenu(this, () => this.attachmentHost());
    this.registerDomEvent(document, "contextmenu", (event) => {
      this.lastContextMenuPoint = { x: event.clientX, y: event.clientY };
    }, true);
    const blockHistoryPreviewTitlePointer = (event) => {
      if (!isHistoryPreviewHeaderTitleTarget(event.target)) return;
      event.preventDefault();
      event.stopPropagation();
    };
    for (const type of ["pointerdown", "mousedown", "click", "dblclick"]) {
      this.registerDomEvent(document, type, blockHistoryPreviewTitlePointer, true);
    }
    const blockHistoryPreviewTitleEdit = (event) => {
      if (!isHistoryPreviewHeaderTitleTarget(event.target)) return;
      event.preventDefault();
      event.stopPropagation();
    };
    for (const type of ["beforeinput", "paste", "cut", "drop"]) {
      this.registerDomEvent(document, type, blockHistoryPreviewTitleEdit, true);
    }
    this.registerDomEvent(document, "keydown", (event) => {
      if (!isHistoryPreviewHeaderTitleTarget(event.target)) return;
      if (!["Enter", "F2", "Backspace", "Delete"].includes(event.key)) return;
      event.preventDefault();
      event.stopPropagation();
    }, true);
    this.registerEvent(
      this.app.workspace.on("file-menu", (menu, file) => {
        const isFolder = file instanceof import_obsidian13.TFolder;
        if (!(file instanceof import_obsidian13.TFile) && !isFolder) return;
        if (isFolder) {
          menu.addItem((item) => item.setTitle("Localize remote attachments in folder\u2026").setIcon("download").onClick(() => this.localizeAttachments(file)));
          if (file.path && file.path !== "/" && this.git.hasLocalRepository()) {
            menu.addItem((item) => {
              item.setTitle("Ignore from Git").setIcon("folder-minus").onClick(() => {
                void this.ignoreSinglePathFromGit(file.path);
              });
            });
          }
          return;
        }
        if (this.historyPreviewPaths.has(file.path)) {
          const info = this.historyPreviewInfo.get(file.path);
          if (info) {
            menu.addItem((item) => {
              item.setTitle("Save a copy as...").setIcon("copy").onClick(() => {
                void this.saveHistoricalCopyAs(file.path, info.filePath, info.entry);
              });
            });
          }
          return;
        }
        if (isMarkdownPath(file.path)) {
          menu.addItem((item) => item.setTitle("Localize remote images and PDFs\u2026").setIcon("download").onClick(() => this.localizeAttachments(file)));
        }
        menu.addItem((item) => {
          item.setTitle("View File History").setIcon("history").onClick(() => {
            void this.fileHistoryPopover.showPinned(file.path, this.lastContextMenuPoint);
          });
        });
        if (isTextFile(file)) {
          menu.addItem((item) => {
            item.setTitle("Compare with\u2026").setIcon("diff").onClick(() => {
              void this.compareFileWith(file);
            });
          });
        }
        if (this.git.hasLocalRepository() && file.path !== ".gitignore") {
          menu.addItem((item) => {
            item.setTitle("Ignore from Git").setIcon("file-minus").onClick(() => {
              void this.ignoreSinglePathFromGit(file.path);
            });
          });
        }
      })
    );
    this.app.workspace.onLayoutReady(() => {
      const refresh = () => {
        this.attachmentRevision++;
        this.attachmentModal?.invalidate();
        this.requestRefresh();
      };
      void this.removeStaleHistoryPreviewFiles();
      this.registerEvent(this.app.vault.on("create", refresh));
      this.registerEvent(this.app.vault.on("modify", refresh));
      this.registerEvent(this.app.vault.on("delete", (file) => {
        if (file instanceof import_obsidian13.TFolder || /\.(md|markdown|canvas|excalidraw)$/i.test(file.path)) this.attachmentRevision++;
        this.attachmentModal?.invalidate();
        this.requestRefresh();
      }));
      this.registerEvent(this.app.vault.on("rename", refresh));
      this.registerEvent(this.app.workspace.on("editor-change", () => {
        this.attachmentRevision++;
        this.attachmentModal?.invalidate();
        this.requestRefresh(EDITOR_STATUS_DEBOUNCE_MS);
      }));
      this.registerEvent(this.app.workspace.on("file-open", () => {
        this.scheduleHistoryPreviewMaintenance(0);
        window.requestAnimationFrame(() => this.scheduleHistoryPreviewMaintenance(0));
      }));
      this.registerEvent(this.app.workspace.on("active-leaf-change", () => {
        this.scheduleDiffTypographyRefresh();
        this.scheduleHistoryPreviewMaintenance();
      }));
      this.registerEvent(this.app.workspace.on("layout-change", () => {
        this.scheduleDiffTypographyRefresh();
        this.scheduleHistoryPreviewMaintenance();
      }));
      this.registerEvent(this.app.workspace.on("css-change", () => {
        this.lastMarkdownTypography = null;
        this.scheduleDiffTypographyRefresh();
      }));
      this.registerDomEvent(window, "focus", () => this.requestRefresh(120));
    });
  }
  onunload() {
    this.unloaded = true;
    this.attachmentModal?.close();
    this.attachmentBatch?.cancel();
    this.git?.cancelNetwork();
    if (this.refreshTimer !== null) window.clearTimeout(this.refreshTimer);
    if (this.typographyRefreshRaf !== null) window.cancelAnimationFrame(this.typographyRefreshRaf);
    if (this.historyPreviewMaintenanceTimer !== null) window.clearTimeout(this.historyPreviewMaintenanceTimer);
    this.closeHistoryPreviewLeaves();
    void this.removeAllHistoryPreviewFiles();
    this.fileHistoryPopover?.destroy();
  }
  captureTypographyFromElement(element) {
    const style = window.getComputedStyle(element);
    const size2 = (style.fontSize || "").trim();
    const family = (style.fontFamily || "").trim();
    if (!size2 || !family) return null;
    const parsedSize = Number.parseFloat(size2);
    if (!Number.isFinite(parsedSize) || parsedSize <= 0) return null;
    return {
      fontFamily: family,
      fontSize: size2,
      fontWeight: (style.fontWeight || "400").trim() || "400",
      lineHeight: (style.lineHeight || "normal").trim() || "normal",
      letterSpacing: (style.letterSpacing || "normal").trim() || "normal"
    };
  }
  findMarkdownTypographyTarget() {
    const activeLeaf = document.querySelector(".workspace-leaf.mod-active");
    const roots = [];
    if (activeLeaf) roots.push(activeLeaf);
    for (const root of Array.from(document.querySelectorAll(".workspace-leaf"))) {
      if (root !== activeLeaf) roots.push(root);
    }
    for (const root of roots) {
      if (root.querySelector(".vvc-diff-view")) continue;
      const source2 = root.querySelector(".markdown-source-view");
      if (source2) {
        const target = source2.querySelector(".cm-content") || source2.querySelector(".cm-scroller") || source2;
        if (target) return target;
      }
      const preview = root.querySelector(".markdown-preview-view");
      if (preview) {
        const target = preview.querySelector("p, li") || preview;
        if (target) return target;
      }
    }
    return null;
  }
  probeMarkdownTypography(host) {
    const probe = createDiv();
    probe.className = "workspace-leaf-content vvc-markdown-typography-probe";
    probe.setAttribute("data-type", "markdown");
    const source2 = createDiv();
    source2.className = "view-content markdown-source-view mod-cm6 is-live-preview";
    const editor = createDiv();
    editor.className = "cm-editor cm-s-obsidian";
    const scroller = createDiv();
    scroller.className = "cm-scroller";
    const content2 = createDiv();
    content2.className = "cm-content";
    scroller.appendChild(content2);
    editor.appendChild(scroller);
    source2.appendChild(editor);
    probe.appendChild(source2);
    host.appendChild(probe);
    try {
      return this.captureTypographyFromElement(content2);
    } finally {
      probe.remove();
    }
  }
  resolveMarkdownTypography(probeHost) {
    const target = this.findMarkdownTypographyTarget();
    if (target) {
      const captured = this.captureTypographyFromElement(target);
      if (captured) {
        this.lastMarkdownTypography = captured;
        return captured;
      }
    }
    if (this.lastMarkdownTypography) return this.lastMarkdownTypography;
    return probeHost ? this.probeMarkdownTypography(probeHost) : null;
  }
  scheduleDiffTypographyRefresh() {
    if (this.typographyRefreshRaf !== null) return;
    this.typographyRefreshRaf = window.requestAnimationFrame(() => {
      this.typographyRefreshRaf = null;
      for (const leaf of this.app.workspace.getLeavesOfType(DIFF_VIEW_TYPE)) {
        const view = leaf.view;
        if (view instanceof DiffView) view.refreshTypography();
      }
    });
  }
  async loadSettings() {
    const data = await this.loadData();
    const loaded = isRecord(data) ? data : {};
    delete loaded.diffFontSize;
    let gitMode = loaded.gitMode === "custom" ? "custom" : "auto";
    let gitExecutable = typeof loaded.gitExecutable === "string" ? loaded.gitExecutable : "";
    if (!loaded.gitMode) {
      const legacy = gitExecutable.trim();
      if (legacy && legacy !== "git") gitMode = "custom";
      else {
        gitMode = "auto";
        gitExecutable = "";
      }
    }
    const identityMode = loaded.identityMode === "vault" || loaded.identityMode === "git" ? loaded.identityMode : typeof loaded.authorName === "string" && loaded.authorName.trim() || typeof loaded.authorEmail === "string" && loaded.authorEmail.trim() ? "vault" : "git";
    this.settings = Object.assign({}, DEFAULT_SETTINGS, loaded, { gitMode, gitExecutable, identityMode });
  }
  async rememberDetectedGitPath(resolvedPath) {
    if (this.settings.gitMode !== "auto") return;
    const value = (resolvedPath || "").trim();
    if (!value || this.settings.lastDetectedGitPath === value) return;
    this.settings.lastDetectedGitPath = value;
    await this.saveData(this.settings);
  }
  async saveSettings() {
    await this.saveData(this.settings);
    if (this.git?.hasLocalRepository()) {
      try {
        await this.git.applyConfiguredIdentity();
      } catch {
      }
    }
  }
  async createInitialCommit(onProgress) {
    if (!this.git.hasLocalRepository()) throw new Error("Initialize the Git repository first.");
    if (await this.git.hasHead()) return true;
    onProgress?.("Staging initial snapshot\u2026");
    await this.git.stageAll();
    const identity = await this.git.getIdentity();
    if (identity.name && identity.email) {
      onProgress?.("Creating initial commit\u2026");
      await this.git.commit(initialCommitMessage());
      return true;
    }
    new InitialCommitIdentityModal(
      this,
      identity.name || (this.settings.identityMode === "vault" ? this.settings.authorName : ""),
      identity.email || (this.settings.identityMode === "vault" ? this.settings.authorEmail : ""),
      async () => {
        await this.git.stageAll();
        await this.git.commit(initialCommitMessage());
        new import_obsidian13.Notice("Initial commit created.");
        await this.refreshVersionControlNow();
      }
    ).open();
    return false;
  }
  async initializeRepository(onProgress) {
    if (this.git.isRemoteImportInProgress()) throw new Error("Remote initialization is in progress.");
    if (this.repositoryInitializationPromise != null) return await this.repositoryInitializationPromise;
    if (this.refreshTimer !== null) {
      window.clearTimeout(this.refreshTimer);
      this.refreshTimer = null;
    }
    const operation = (async () => {
      onProgress?.("Initializing repository\u2026");
      await this.git.initRepository();
      return await this.createInitialCommit(onProgress);
    })();
    this.repositoryInitializationPromise = operation;
    try {
      return await operation;
    } finally {
      this.repositoryInitializationPromise = null;
    }
  }
  async openFundingPage(url) {
    if (!fundingLinkFromManifest(url)) throw new Error("Invalid funding URL.");
    const { default: electron } = await Promise.resolve().then(() => __toESM(require("electron")));
    if (typeof electron?.shell?.openExternal !== "function") {
      throw new Error("The system browser is unavailable in this Obsidian desktop build.");
    }
    await electron.shell.openExternal(url);
  }
  openPluginSettings() {
    const setting = this.app.setting;
    if (typeof setting?.open !== "function") {
      new import_obsidian13.Notice("Open Settings \u2192 Community plugins \u2192 Vault Version Control.");
      return;
    }
    setting.open();
    if (typeof setting.openTabById === "function") setting.openTabById(this.manifest.id);
  }
  async copyText(text) {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return;
      }
    } catch {
    }
    try {
      const { default: electron } = await Promise.resolve().then(() => __toESM(require("electron")));
      if (typeof electron?.clipboard?.writeText === "function") {
        electron.clipboard.writeText(text);
        return;
      }
    } catch {
    }
    throw new Error("Unable to copy the command automatically. Select and copy it manually.");
  }
  async openTerminal() {
    if (process.platform !== "darwin") throw new Error("Open Terminal manually on this platform.");
    await new Promise((resolve2, reject2) => {
      (0, import_child_process2.execFile)("/usr/bin/open", ["-a", "Terminal"], { windowsHide: true }, (error) => {
        if (error) reject2(new Error(error.message || "Unable to open Terminal."));
        else resolve2();
      });
    });
  }
  async startCommandLineToolsInstall() {
    if (process.platform !== "darwin") throw new Error("Command Line Tools installation is only available on macOS.");
    await new Promise((resolve2, reject2) => {
      (0, import_child_process2.execFile)("/usr/bin/xcode-select", ["--install"], { encoding: "utf8", windowsHide: true }, (error, stdout, stderr) => {
        if (error) {
          const message = (stderr || stdout || error.message || "Unable to start Command Line Tools installation.").trim();
          reject2(new Error(message));
          return;
        }
        resolve2();
      });
    });
  }
  async activateVersionControlView() {
    const existingLeaves = this.app.workspace.getLeavesOfType(VIEW_TYPE);
    if (existingLeaves.length) {
      await this.app.workspace.revealLeaf(existingLeaves[0]);
      return;
    }
    const leaf = this.app.workspace.getRightLeaf(false) || this.app.workspace.getRightLeaf(true);
    if (!leaf) {
      new import_obsidian13.Notice("Unable to open the Version Control sidebar.");
      return;
    }
    await leaf.setViewState({ type: VIEW_TYPE, active: true });
    await this.app.workspace.revealLeaf(leaf);
  }
  requestRefresh(delay = STATUS_DEBOUNCE_MS) {
    if (this.unloaded || this.attachmentBatch?.active) return;
    if (this.refreshTimer !== null) window.clearTimeout(this.refreshTimer);
    this.refreshTimer = window.setTimeout(() => {
      this.refreshTimer = null;
      if (!this.attachmentBatch?.active && !this.unloaded) void this.refreshVersionControlNow();
    }, delay);
  }
  async refreshVersionControlNow(manual = false) {
    if (this.repositoryInitializationPromise != null && !manual) return;
    const leaves = this.app.workspace.getLeavesOfType(VIEW_TYPE);
    for (const leaf of leaves) {
      if (leaf.view instanceof VersionControlView) await leaf.view.refresh(manual);
    }
  }
  historyPreviewFileName(filePath, entry) {
    const slash = filePath.lastIndexOf("/");
    const directory = slash >= 0 ? filePath.slice(0, slash + 1) : "";
    const nonce = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    return `${directory}~vault-version-control-history-preview-${entry.shortHash}-${nonce}.md`;
  }
  historyPreviewOpenPaths() {
    const openPaths = /* @__PURE__ */ new Set();
    for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
      const file = leaf.view?.file;
      if (file instanceof import_obsidian13.TFile) openPaths.add(file.path);
    }
    return openPaths;
  }
  decorateHistoryPreviewFile(pathValue) {
    const info = this.historyPreviewInfo.get(pathValue);
    if (!info) return;
    for (const node of Array.from(document.querySelectorAll("[data-path]"))) {
      if (node.getAttribute("data-path") === pathValue) {
        node.classList.add("vvc-history-preview-file");
      }
    }
    for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
      const view = leaf.view;
      if (!(view?.file instanceof import_obsidian13.TFile) || view.file.path !== pathValue) continue;
      const container = view.containerEl;
      if (!container) continue;
      const markerRoot = container.closest(".workspace-leaf-content") || container;
      markerRoot.classList.add("vvc-history-preview-view");
      markerRoot.setAttribute("data-vvc-history-preview-path", pathValue);
      const label = `${info.filePath} \xB7 Historical version (read-only) \xB7 ${info.entry.shortHash} \xB7 ${formatDate(info.entry.timestamp)}`;
      if (!view.__vvcOriginalGetDisplayText) {
        view.__vvcOriginalGetDisplayText = view.getDisplayText.bind(view);
      }
      view.getDisplayText = () => label;
      refreshLeafHeader(leaf);
      const title2 = container.querySelector(".view-header-title");
      if (title2) {
        title2.textContent = label;
        title2.title = label;
        title2.setAttribute("aria-readonly", "true");
        title2.classList.add("vvc-history-preview-title-readonly");
      }
      const actions = container.querySelector(".view-actions");
      if (actions && !actions.querySelector(".vvc-history-preview-use-button")) {
        const useButton = buttonEl(actions, "Use this version", "vvc-history-preview-use-button");
        useButton.title = `Use ${info.filePath} from ${info.entry.shortHash}`;
        onAsync(useButton, "click", async () => {
          useButton.disabled = true;
          try {
            await this.restoreFileFromHistory(info.filePath, info.entry);
          } catch (error) {
            showRestoreFailure(error);
          } finally {
            useButton.disabled = false;
          }
        });
      }
    }
  }
  scheduleHistoryPreviewMaintenance(delay = 80) {
    if (this.historyPreviewMaintenanceTimer !== null) {
      if (delay > 0) return;
      window.clearTimeout(this.historyPreviewMaintenanceTimer);
      this.historyPreviewMaintenanceTimer = null;
    }
    this.historyPreviewMaintenanceTimer = window.setTimeout(() => {
      this.historyPreviewMaintenanceTimer = null;
      void this.maintainHistoryPreviews();
    }, delay);
  }
  async maintainHistoryPreviews() {
    for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
      const view = leaf.view;
      const file = view?.file;
      const container = view?.containerEl;
      if (!container) continue;
      const isHistoryPreview = file instanceof import_obsidian13.TFile && this.historyPreviewPaths.has(file.path);
      if (isHistoryPreview) continue;
      const markerRoot = container.closest(".workspace-leaf-content") || container;
      markerRoot.classList.remove("vvc-history-preview-view");
      markerRoot.removeAttribute("data-vvc-history-preview-path");
      container.classList.remove("vvc-history-preview-view");
      container.removeAttribute("data-vvc-history-preview-path");
      container.querySelector(".vvc-history-preview-use-button")?.remove();
      const title2 = container.querySelector(".view-header-title.vvc-history-preview-title-readonly");
      if (title2) {
        title2.classList.remove("vvc-history-preview-title-readonly");
        title2.removeAttribute("aria-readonly");
      }
      if (view.__vvcOriginalGetDisplayText) {
        view.getDisplayText = view.__vvcOriginalGetDisplayText;
        delete view.__vvcOriginalGetDisplayText;
        refreshLeafHeader(leaf);
      }
    }
    const openPaths = this.historyPreviewOpenPaths();
    for (const pathValue of Array.from(this.historyPreviewPaths)) {
      if (openPaths.has(pathValue)) {
        this.decorateHistoryPreviewFile(pathValue);
        continue;
      }
      const info = this.historyPreviewInfo.get(pathValue);
      if (info && Date.now() - info.createdAt < 1200) continue;
      await this.removeOwnedHistoryPreview(pathValue);
    }
  }
  async removeStaleHistoryPreviewFiles() {
    const previewName = /(?:^|\/)~vault-version-control-history-preview-[0-9a-f]{7,40}-\d{13}-[a-z0-9]{6}\.md$/;
    const count = this.app.vault.getMarkdownFiles().filter(
      (file) => previewName.test(file.path) && !this.historyPreviewPaths.has(file.path)
    ).length;
    if (count) new import_obsidian13.Notice(`Vault Version Control: preserved ${count} possible historical previews from an earlier session; review them manually.`);
  }
  async removeOwnedHistoryPreview(pathValue) {
    const info = this.historyPreviewInfo.get(pathValue);
    this.historyPreviewPaths.delete(pathValue);
    this.historyPreviewInfo.delete(pathValue);
    if (!info) return;
    try {
      const file = this.app.vault.getAbstractFileByPath(pathValue);
      if (file !== info.file || !(file instanceof import_obsidian13.TFile)) return;
      assertNoUnsavedMarkdownViews(this.app, this.git.vaultPath, /* @__PURE__ */ new Set([pathValue]));
      const current = this.git.captureWorkingFileSnapshot(pathValue);
      if (JSON.stringify(current) !== JSON.stringify(info.snapshot)) return;
      await this.app.fileManager.trashFile(file);
    } catch (error) {
      console.warn("Vault Version Control: preserved changed or unverifiable preview", pathValue, error);
    }
  }
  closeHistoryPreviewLeaves() {
    for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
      const file = leaf.view?.file;
      if (!(file instanceof import_obsidian13.TFile) || !this.historyPreviewPaths.has(file.path)) continue;
      const info = this.historyPreviewInfo.get(file.path);
      try {
        assertNoUnsavedMarkdownViews(this.app, this.git.vaultPath, /* @__PURE__ */ new Set([file.path]));
        if (!info || file !== info.file || JSON.stringify(this.git.captureWorkingFileSnapshot(file.path)) !== JSON.stringify(info.snapshot)) continue;
      } catch {
        continue;
      }
      leaf.detach();
    }
  }
  async removeAllHistoryPreviewFiles() {
    for (const pathValue of Array.from(this.historyPreviewPaths)) await this.removeOwnedHistoryPreview(pathValue);
  }
  async viewFileFromHistory(filePath, entry) {
    if (!isMarkdownPath(filePath)) {
      throw new Error("Historical View currently supports Markdown files.");
    }
    const blob = await this.git.readFileVersion(entry);
    const content2 = blob.toString("utf8");
    this.git.ensureHistoryPreviewIgnored();
    const previewPath = this.historyPreviewFileName(filePath, entry);
    const previewFile = await this.app.vault.create(previewPath, content2);
    const snapshot = this.git.captureWorkingFileSnapshot(previewPath);
    if (snapshot.sha256 !== crypto2.createHash("sha256").update(content2, "utf8").digest("hex")) {
      throw new Error("Historical preview changed during creation; the file was preserved.");
    }
    this.historyPreviewPaths.add(previewPath);
    this.historyPreviewInfo.set(previewPath, { filePath, entry, createdAt: Date.now(), file: previewFile, snapshot });
    try {
      const leaf = this.app.workspace.getLeaf("tab");
      await leaf.setViewState({
        type: "markdown",
        active: true,
        state: { file: previewPath, mode: "preview", source: false }
      });
      await this.app.workspace.revealLeaf(leaf);
      window.requestAnimationFrame(() => this.decorateHistoryPreviewFile(previewPath));
      window.setTimeout(() => this.decorateHistoryPreviewFile(previewPath), 250);
    } catch (error) {
      await this.removeOwnedHistoryPreview(previewPath);
      throw error;
    }
  }
  historyCopyDefaultFileName(sourcePath, entry) {
    const fileName = sourcePath.split("/").pop() || "historical-version.md";
    const dot = fileName.lastIndexOf(".");
    const stem = dot > 0 ? fileName.slice(0, dot) : fileName;
    const extension = dot > 0 ? fileName.slice(dot) : ".md";
    return `${stem} - ${entry.shortHash}${extension}`;
  }
  vaultBasePath() {
    const adapter = this.app.vault.adapter;
    if (typeof adapter?.getBasePath !== "function") {
      throw new Error("The current Vault does not expose a local filesystem path.");
    }
    return path6.resolve(adapter.getBasePath());
  }
  vaultRelativePathForAbsolutePath(absolutePath) {
    const basePath = fs9.realpathSync(this.vaultBasePath());
    const resolved = path6.join(fs9.realpathSync(path6.dirname(absolutePath)), path6.basename(absolutePath));
    const relative3 = path6.relative(basePath, resolved);
    if (!relative3 || relative3 === ".") return null;
    if (relative3 === ".." || relative3.startsWith(`..${path6.sep}`) || path6.isAbsolute(relative3)) return null;
    return relative3.split(path6.sep).join("/");
  }
  sameFilesystemPath(left, right) {
    const resolve2 = (value) => {
      try {
        return fs9.realpathSync(value);
      } catch (error) {
        if (errorCode(error) !== "ENOENT") throw error;
        return path6.join(fs9.realpathSync(path6.dirname(value)), path6.basename(value));
      }
    };
    const a = resolve2(left), b = resolve2(right);
    if (a === b || process.platform === "win32" && a.toLowerCase() === b.toLowerCase()) return true;
    try {
      const sa = fs9.statSync(left), sb = fs9.statSync(right);
      return sa.ino !== 0 && sa.dev === sb.dev && sa.ino === sb.ino;
    } catch (error) {
      if (errorCode(error) !== "ENOENT") throw error;
      return false;
    }
  }
  async writeHistoricalCopyAtomic(absolute, bytes, expected) {
    const temp = path6.join(path6.dirname(absolute), `.vvc-copy-${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2)}.tmp`);
    const handle = await fs9.promises.open(temp, "wx", expected.mode ?? 420);
    try {
      await fs9.promises.writeFile(handle, bytes);
      await handle.sync();
      if (JSON.stringify(snapshotRegularFile(absolute)) !== JSON.stringify(expected)) {
        throw new Error("Save target changed. Choose the file again.");
      }
      if (expected.exists) fs9.renameSync(temp, absolute);
      else {
        fs9.linkSync(temp, absolute);
        fs9.unlinkSync(temp);
      }
    } finally {
      await handle.close();
      try {
        fs9.unlinkSync(temp);
      } catch (error) {
        if (errorCode(error) !== "ENOENT") console.warn("Retained historical copy temp", temp, error);
      }
    }
  }
  async nativeSaveDialog() {
    try {
      const bridge = await Promise.resolve().then(() => __toESM(require("@electron/remote")));
      const remote = bridge.default;
      if (hasSaveDialog(remote)) return remote;
      if (hasSaveDialog(bridge)) return bridge;
    } catch {
    }
    try {
      const { default: electron } = await Promise.resolve().then(() => __toESM(require("electron")));
      if (hasSaveDialog(electron?.remote)) return electron.remote;
    } catch {
    }
    const windowRemote = window?.electron?.remote;
    if (hasSaveDialog(windowRemote)) return windowRemote;
    throw new Error("The system Save dialog is not available in this Obsidian desktop build.");
  }
  async saveHistoricalCopyAs(previewPath, sourcePath, entry) {
    const basePath = this.vaultBasePath();
    const sourceAbsolutePath = path6.resolve(basePath, ...sourcePath.split("/"));
    const previewAbsolutePath = path6.resolve(basePath, ...previewPath.split("/"));
    const sourceDirectory = path6.dirname(sourceAbsolutePath);
    const defaultPath = path6.join(sourceDirectory, this.historyCopyDefaultFileName(sourcePath, entry));
    const remote = await this.nativeSaveDialog();
    const options = {
      title: "Save a copy as...",
      defaultPath,
      buttonLabel: "Save",
      filters: [{ name: "Markdown", extensions: ["md", "markdown"] }],
      properties: process.platform === "darwin" ? ["createDirectory"] : process.platform === "linux" ? ["showOverwriteConfirmation"] : []
    };
    try {
      const currentWindow = typeof remote.getCurrentWindow === "function" ? remote.getCurrentWindow() : null;
      const result = currentWindow ? await remote.dialog.showSaveDialog(currentWindow, options) : await remote.dialog.showSaveDialog(options);
      if (!isRecord(result) || result.canceled || typeof result.filePath !== "string" || !result.filePath) return;
      let targetAbsolutePath = path6.resolve(result.filePath);
      const extension = path6.extname(targetAbsolutePath);
      if (!extension) {
        const sourceExtension = /\.(markdown|md)$/i.exec(sourcePath)?.[0] || ".md";
        targetAbsolutePath += sourceExtension;
      } else if (!/\.(markdown|md)$/i.test(targetAbsolutePath)) {
        new import_obsidian13.Notice("Historical Markdown copies must use a .md or .markdown extension.");
        return;
      }
      if (this.sameFilesystemPath(targetAbsolutePath, sourceAbsolutePath)) {
        new import_obsidian13.Notice('Choose a different file from the current working file. Use "Use this version" to replace it.');
        return;
      }
      if (this.sameFilesystemPath(targetAbsolutePath, previewAbsolutePath)) {
        new import_obsidian13.Notice("Choose a different file from the temporary historical preview.");
        return;
      }
      const expected = snapshotRegularFile(targetAbsolutePath);
      if (!extension && expected.exists) throw new Error("Choose the existing target with its complete extension to confirm replacement.");
      const blob = await this.git.readFileVersion(entry);
      if (this.sameFilesystemPath(targetAbsolutePath, sourceAbsolutePath) || this.sameFilesystemPath(targetAbsolutePath, previewAbsolutePath) || JSON.stringify(snapshotRegularFile(targetAbsolutePath)) !== JSON.stringify(expected)) {
        throw new Error("Save target changed or points to a protected source. Choose the file again.");
      }
      const content2 = blob.toString("utf8");
      const vaultRelativePath = this.vaultRelativePathForAbsolutePath(targetAbsolutePath);
      let targetFile = null;
      if (vaultRelativePath) {
        assertNoUnsavedMarkdownViews(this.app, basePath, /* @__PURE__ */ new Set([vaultRelativePath]));
      }
      if (vaultRelativePath) {
        const existing = this.app.vault.getAbstractFileByPath(vaultRelativePath);
        if (existing instanceof import_obsidian13.TFile) {
          assertNoUnsavedMarkdownViews(this.app, basePath, /* @__PURE__ */ new Set([vaultRelativePath]));
          await this.app.vault.modify(existing, content2);
          targetFile = existing;
        } else if (existing) {
          throw new Error(`A folder already exists at: ${vaultRelativePath}`);
        } else {
          const slash = vaultRelativePath.lastIndexOf("/");
          const parentPath = slash >= 0 ? vaultRelativePath.slice(0, slash) : "";
          const parent = parentPath ? this.app.vault.getAbstractFileByPath(parentPath) : this.app.vault.getRoot();
          if (parent instanceof import_obsidian13.TFolder) {
            targetFile = await this.app.vault.create(vaultRelativePath, content2);
          } else {
            await this.writeHistoricalCopyAtomic(targetAbsolutePath, blob, expected);
          }
        }
      } else {
        await this.writeHistoricalCopyAtomic(targetAbsolutePath, blob, expected);
      }
      if (targetFile) {
        const leaf = this.app.workspace.getLeaf("tab");
        await leaf.openFile(targetFile);
        await this.app.workspace.revealLeaf(leaf);
      }
      new import_obsidian13.Notice(`Saved historical copy: ${targetAbsolutePath}`);
    } catch (error) {
      new import_obsidian13.Notice(error instanceof Error ? error.message : String(error));
    }
  }
  async restoreFileFromHistory(filePath, entry) {
    if (entry.contentAvailable === false) {
      throw new Error("This commit removed the file from Git; it is not a file version. Local files were not changed.");
    }
    assertNoUnsavedMarkdownViews(this.app, this.git.vaultPath, /* @__PURE__ */ new Set([filePath]));
    const expected = await this.git.captureRestoreState(filePath);
    const dirty = await this.git.fileHasChanges(filePath);
    const tracked = expected.git.index;
    const execute = async () => {
      await this.git.restoreFile(filePath, entry, expected);
      new import_obsidian13.Notice(`Using ${filePath} from ${entry.shortHash}.`);
      await this.refreshVersionControlNow();
    };
    if (dirty || expected.file.exists && !tracked) {
      new ConfirmRestoreModal(this.app, filePath, entry, execute).open();
      return;
    }
    await execute();
  }
  async makeDefaultBranchName(shortHash) {
    const base2 = `from-${shortHash.replace(/[^A-Za-z0-9._-]/g, "-") || "version"}`;
    const existing = new Set((await this.git.branches()).map((branch) => branch.name));
    if (!existing.has(base2)) return base2;
    for (let i = 2; i < 1e3; i += 1) {
      const candidate = `${base2}-${i}`;
      if (!existing.has(candidate)) return candidate;
    }
    return `${base2}-${Date.now()}`;
  }
  async chooseTextFile(excludedPath) {
    return await new Promise((resolve2) => {
      const modal = new TextFileSuggestModal(this, excludedPath, resolve2);
      modal.open();
    });
  }
  async openDiffView(left, right, diffText) {
    this.resolveMarkdownTypography();
    const leaf = this.app.workspace.getLeaf("tab");
    await leaf.setViewState({
      type: DIFF_VIEW_TYPE,
      active: true,
      state: { left, right, diffText: typeof diffText === "string" ? diffText : "", wrapLines: true }
    });
    const diffView = leaf.view;
    if (diffView?.getViewType?.() !== DIFF_VIEW_TYPE || typeof diffView.startComparison !== "function") {
      throw new Error("Unable to initialize the comparison view.");
    }
    diffView.startComparison();
    await this.app.workspace.revealLeaf(leaf);
  }
  async compareHistorySources(left, right) {
    try {
      await this.openDiffView(left, right);
    } catch (error) {
      new import_obsidian13.Notice(gitFailureNotice(error, "diff"), 7e3);
    }
  }
  async compareFileWith(first) {
    if (!isTextFile(first)) {
      new import_obsidian13.Notice("Only text files can be compared.");
      return;
    }
    const second = await this.chooseTextFile(first.path);
    if (!second) return;
    try {
      const left = workingTreeDiffSource(first.path);
      const right = workingTreeDiffSource(second.path);
      await this.openDiffView(left, right);
    } catch (error) {
      new import_obsidian13.Notice(gitFailureNotice(error, "diff"), 7e3);
    }
  }
};
/*! Bundled license information:

xmlchars/xml/1.0/ed5.js:
  (**
   * Character classes and associated utilities for the 5th edition of XML 1.0.
   *
   * @author Louis-Dominique Dubeau
   * @license MIT
   * @copyright Louis-Dominique Dubeau
   *)

xmlchars/xml/1.1/ed2.js:
  (**
   * Character classes and associated utilities for the 2nd edition of XML 1.1.
   *
   * @author Louis-Dominique Dubeau
   * @license MIT
   * @copyright Louis-Dominique Dubeau
   *)

xmlchars/xmlns/1.0/ed3.js:
  (**
   * Character class utilities for XML NS 1.0 edition 3.
   *
   * @author Louis-Dominique Dubeau
   * @license MIT
   * @copyright Louis-Dominique Dubeau
   *)
*/
/*! @lezer/common
MIT License

Copyright (C) 2018 by Marijn Haverbeke <marijn@haverbeke.berlin> and others

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
/*! @lezer/highlight
MIT License

Copyright (C) 2018 by Marijn Haverbeke <marijn@haverbeke.berlin> and others

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
/*! @lezer/markdown
MIT License

Copyright (C) 2020 by Marijn Haverbeke <marijn@haverbeke.berlin> and others

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
/*! ipaddr.js
Copyright (C) 2011-2017 whitequark <whitequark@whitequark.org>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
/*! entities
Copyright (c) Felix Böhm
All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.

Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

THIS IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS,
EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
*/
/*! xmlchars
Copyright Louis-Dominique Dubeau and contributors to xmlchars

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
/*! saxes
The ISC License

Copyright (c) Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR
IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

====

The following license is the one that governed sax, from which saxes
was forked. Isaac Schlueter is not *directly* involved with saxes so
don't go bugging him for saxes issues.

The ISC License

Copyright (c) Isaac Z. Schlueter and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR
IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

====

`String.fromCodePoint` by Mathias Bynens is no longer used, but it can
still be found in old commits. It was once used according to terms of
MIT License, as follows:

    Copyright Mathias Bynens <https://mathiasbynens.be/>

    Permission is hereby granted, free of charge, to any person obtaining
    a copy of this software and associated documentation files (the
    "Software"), to deal in the Software without restriction, including
    without limitation the rights to use, copy, modify, merge, publish,
    distribute, sublicense, and/or sell copies of the Software, and to
    permit persons to whom the Software is furnished to do so, subject to
    the following conditions:

    The above copyright notice and this permission notice shall be
    included in all copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
    EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
    MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
    NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
    LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
    OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
    WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
