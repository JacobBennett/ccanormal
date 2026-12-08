
/*!

    Copyright (c) 2011 Peter van der Spek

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
(function(a){var b={};var c;var d=false;var e={ellipsis:'...',setTitle:'never',live:false};a.fn.ellipsis=function(b,c){var d,g;d=a(this);if(typeof b!=='string'){c=b;b=undefined;}g=a.extend({},e,c);g.selector=b;d.each(function(){var b=a(this);f(b,g);});if(g.live)k(d.selector,g);else l(d.selector);return this;};function f(b,c){var d=b.data('jqae');if(!d)d={};var e=d.wrapperElement;if(!e){e=b.wrapInner('<div/>').find('>div');e.css({margin:0,padding:0,border:0});}var f=e.data('jqae');if(!f)f={};var j=f.originalContent;if(j)e=f.originalContent.clone(true).data('jqae',{originalContent:j}).replaceAll(e);else e.data('jqae',{originalContent:e.clone(true)});b.data('jqae',{wrapperElement:e,containerWidth:b.width(),containerHeight:b.height()});var k=b.height();var l=(parseInt(b.css('padding-top'),10)||0)+(parseInt(b.css('border-top-width'),10)||0)-(e.offset().top-b.offset().top);var m=false;var n=e;if(c.selector)n=a(e.find(c.selector).get().reverse());n.each(function(){var b=a(this),d=b.text(),f=false;if(e.innerHeight()-b.innerHeight()>k+l)b.remove();else{i(b);if(b.contents().length){if(m){h(b).get(0).nodeValue+=c.ellipsis;m=false;}while(e.innerHeight()>k+l){f=g(b);if(f){i(b);if(b.contents().length)h(b).get(0).nodeValue+=c.ellipsis;else{m=true;b.remove();break;}}else{m=true;b.remove();break;}}if(((c.setTitle=='onEllipsis')&&f)||(c.setTitle=='always'))b.attr('title',d);else if(c.setTitle!='never')b.removeAttr('title');}}});}function g(b){var c=h(b);if(c.length){var d=c.get(0).nodeValue;var e=d.lastIndexOf(' ');if(e>-1){d=a.trim(d.substring(0,e));c.get(0).nodeValue=d;}else c.get(0).nodeValue='';return true;}return false;}function h(a){if(a.contents().length){var b=a.contents();var c=b.eq(b.length-1);if(c.filter(j).length)return c;else return h(c);}else{a.append('');var b=a.contents();return b.eq(b.length-1);}}function i(b){if(b.contents().length){var c=b.contents();var d=c.eq(c.length-1);if(d.filter(j).length){var e=d.get(0).nodeValue;e=a.trim(e);if(e==''){d.remove();return true;}else return false;}else{while(i(d)){}if(d.contents().length)return false;else{d.remove();return true;}}}return false;}function j(){return this.nodeType===3;}function k(a,d){b[a]=d;if(!c){var e=jQuery(window).width();c=jQuery(window).resize(_.throttle(function(){if(jQuery(window).width()!==e)m();},1000,{leading:false}));}}function l(a){if(b[a]){delete b[a];if(!b.length)if(c){window.clearInterval(c);c=undefined;}}};function m(){if(!d){d=true;for(var c in b)a(c).each(function(){var d,e;d=a(this);e=d.data('jqae');if((e.containerWidth!=d.width())||(e.containerHeight!=d.height()))f(d,b[c]);});d=false;}};})(jQuery);