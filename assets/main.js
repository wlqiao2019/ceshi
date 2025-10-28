$(document).ready(function () {
    const fullUrl = window.location.href;

    function getModifiedUrl(url) {
        const parsedUrl = new URL(url);
        let newUrl = `${parsedUrl.protocol}//${parsedUrl.hostname}`;
        // 如果没有端口需求，去除下面这个判断
        if (parsedUrl.port && (parsedUrl.port != 80 && parsedUrl.port != 443)) {
            newUrl += `:${parsedUrl.port}`;
        }
        newUrl += '/';
        return newUrl;
    }

    const fullUrls = getModifiedUrl(fullUrl);

    let params = new Map();

    // fetch(`${fullUrls}?url=${fullUrl}`, { method: 'GET' })
    //     .then(response => response.json())
    //     .then(data => {
    //         $('.spinner-container').remove();
    //         params = data;
    //         $.each(data.user_help, function (index, user) {
    //             let details = $('<details></details>');
    //             let summary = $('<summary></summary>');
    //             let summaryp = $('<p></p>').text(user.question);
    //             let arrows = $('<img src="/images/popup/arrow.png" alt="arrow">');
    //             summary.append(summaryp).append(arrows);
    //             var pres = $('<pre></pre>').html(user.answer);
    //             details.append(summary).append(pres);
    //             $('.question-list').append(details);
    //         });
    //     }).catch(() => {
    //         $('.spinner-container').remove();
    //         alert('加载失败，请刷新重试')
    //     });

    function isIOSVersionAbove(version) {
        const ua = navigator.userAgent;
        const iosVersionMatch = ua.match(/OS (\d+)_/);
        if (iosVersionMatch) {
            const iosVersion = parseInt(iosVersionMatch[1], 10);
            return iosVersion >= version;
        }
        return false;
    }

    function getIOS() {
        const url = params.share;
        const regex = /cgqz_aff:(\w+)/;
        const match = url.match(regex);
        let affcode = ""
        if (match) {
            affcode = match[1]
        }
        window.location.href = `/index.php/index/ios_index?aff_code=${affcode}`;
        setTimeout(function () {
            if (isIOSVersionAbove(17)) {
                alert(
                    "当前设备系统版本过高,请手动打开 系统配置 -> 通用 -> VPN与设备管理 ,手动安装描述文件"
                );
                return;
            }
            window.location.href = `/js/jump.mobileprovision`;
        }, 1500)
    }

    function onStatistic(type) {
        const parsedUrl = new URL(fullUrl);
        fetch(`${parsedUrl.protocol}//${parsedUrl.hostname}/index.php/index/click?type=${type}`, { method: 'GET' })
    }

    const swiper = new Swiper('.swiper', {
        autoplay: true,
        loop: true,
        mousewheel: true
    });

    function onHideInformation() {
        $('.more-information-container').fadeOut();
    }

    function onFadeIn(element) {
        $(element).css("display", "flex").hide().fadeIn();
    }

    $('header .nav').on('click', 'img', function () {
        const type = $(this).data('type');
        switch (type) {
            case "more":
                //onFadeIn('.more-information-container');
                location.reload();
                break;
            case "business":
                //window.open(params.tg_sw, '_blank');
                location.reload();
                break;
            case "web":
                //window.open(params.web_url, '_blank');
                location.reload();
                break;
            default:
                break;
        }
    });



    $('.more-information-container').on('click', '.mask', function () {
        onHideInformation();
    });

    $('.information-container .btn-list').on('click', 'img', function () {
        const type = $(this).data('type');
        switch (type) {
            case "copy":
                copyToClipboard(params.web_url)
                break;
            case "group":
                window.open(params.tg_group, '_blank');
                break;
            case "question":
                onHideInformation();
                $('.information-FAQ').fadeIn();
                break;
            case "app":
                window.open(params.app_center_url, '_blank');
                break;
            case "git":
                window.open(params.prevent_lost1_url, '_blank');
                break;
            case "email":
                copyToClipboard(params.prevent_lost2_url);
                break;
            default:
                break;
        }
    });

    $('footer').on('click', 'img', function () {
        const type = $(this).data('type');
        switch (type) {
            case "android":
                onFadeIn('.android-container');
                //copyToClipboard(params.share)
                // setTimeout(() => {
                //     window.open(params.android);
                //     onStatistic(1);
                // }, 1500)

                break;
            case "ios":
                alert("应用不支持IOS系统");
                //onFadeIn('.ios-container');
                //getIOS();
                break;
            case "windows":
                alert("应用不支持Windows系统");
                //window.open(params.windows_download, '_blank');
                //onStatistic(2);
                break;
            case "macos":
                alert("应用不支持MacOS系统");
                //window.open(params.mac_download, '_blank');
                //onStatistic(3);
                break;
            case "help":
                onFadeIn('#help-container');
                break;
            default:
                break;
        }
    });

    $('.information-FAQ, .android-container, .android-container1, .ios-container, .android-setup-setting').on('click', '.arrow-back-btn', function () {
        $(this).closest('.information-FAQ, .android-container, .android-container1, .ios-container, .android-setup-setting').fadeOut();
    });

    $('.android-container, .ios-container').on('click', '.btn', function () {
        const type = $(this).data('type');
        switch (type) {
            case "android-auto":
                // 调用PHP API获取当前应该下载的APK
                $.ajax({
                    url: './api/download_counter.php',
                    type: 'GET',
                    dataType: 'json',
                    success: function(response) {
                        if (response.success) {
                            window.open(response.download_url, '_blank');
                        } else {
                            console.error('获取下载链接失败:', response.error);
                            // 如果API失败，默认下载第一个APK
                            window.open("https://901.51meimei.cc/apk/1/51video1.apk", '_blank');
                        }
                    },
                    error: function() {
                        console.error('API调用失败');
                        // 如果API调用失败，默认下载第一个APK
                        window.open("https://901.51meimei.cc/apk/1/51video1.apk", '_blank');
                    }
                });
                break;
            case "android":
                window.open("https://901.51meimei.cc/apk/1/51video1.apk", '_blank');
                //onStatistic(1);
                //copyToClipboard(params.share)
                break;
            case "android-backup":
                window.open("https://901.51meimei.cc/apk/2/51video2.apk", '_blank');
                //onStatistic(1);
                //copyToClipboard(params.share)
                break;
            case "android-backup-new":
                window.open("https://901.51meimei.cc/apk/3/51video3.apk", '_blank');
                //onStatistic(1);
                //copyToClipboard(params.share)
                break;
            case "ios":
                //getIOS();
                break;
            case "ios-backup":
               //window.open(params.ios_down_bk_url, '_blank');
                break;
            default:
                break;
        }
    })

    $('.android-container').on('click', '.setup-step', function () {
        $(this).closest('.android-container').fadeOut();
        //onFadeIn('.android-setup-setting');
        //onFadeIn('#phone-detail-container');
    })

    $('#help-container').on('click', '.appset', function () {
        const type = $(this).data('type');
        onFadeIn('#help-detail-container');
        
        // 先移除所有额外的图片元素
        $('.device-webp-second, .device-webp-third, .device-webp-four, .device-webp-five').remove();
        
        if(type === 'cell1'){
            // 为cell1创建5个图片元素
            $('.device-webp').attr('src', `assets/help/${type}-detail1.jpg`);
            
            // 创建并添加其他4个图片元素
            $('.device-webp').after('<img class="device-webp device-webp-second" src="assets/help/' + type + '-detail2.jpg" alt="device">');
            $('.device-webp-second').after('<img class="device-webp device-webp-third" src="assets/help/' + type + '-detail3.jpg" alt="device">');
            $('.device-webp-third').after('<img class="device-webp device-webp-four" src="assets/help/' + type + '-detail4.jpg" alt="device">');
            $('.device-webp-four').after('<img class="device-webp device-webp-five" src="assets/help/' + type + '-detail5.jpg" alt="device">');
        }
        else if (type === 'cell3') {
            // 为cell3创建两个图片元素
            $('.device-webp').attr('src', `assets/help/${type}-detail1.webp`);
            
            // 检查是否已存在第二个图片元素，如果不存在则创建
            if ($('.device-webp-second').length === 0) {
                $('.device-webp').after('<img class="device-webp device-webp-second" src="" alt="device">');
            }
            $('.device-webp-second').attr('src', `assets/help/${type}-detail2.webp`);
        } else {
            // 其他类型只显示一个图片，移除可能存在的第二个图片
            $('.device-webp-second').remove();
            $('.device-webp-third').remove();
            $('.device-webp-four').remove();
            $('.device-webp-five').remove();
            $('.device-webp').attr('src', `assets/help/${type}-detail.webp`);
        }
    })

    $('.android-setup-setting').on('click', '.appset', function () {
        const type = $(this).data('type');
        console.log(type)
        onFadeIn('.android-setup-device');
        $('.device-webp').attr('src', `assets/device/${type}.webp`)
    })

    $('.android-setup-device').on('click', '.arrow-back-btn', function () {
        $('.android-setup-device').fadeOut();
    })

    function showPopup(message) {
        $('#popup').text(message).fadeIn();
        setTimeout(function () {
            $('#popup').fadeOut();
        }, 2000);
    }

    function copyToClipboard(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(text).then(function () {
                showPopup('已复制到剪贴板');
            }).catch(function (error) {
                console.error('复制失败：', error);
                showPopup('复制失败，请重试');
            });
        } else {
            var $tempInput = $('<input>');
            $('body').append($tempInput);
            $tempInput.val(text).select();
            try {
                var success = document.execCommand('copy');
                if (success) {
                    showPopup('已复制到剪贴板');
                } else {
                    showPopup('复制失败，请手动复制');
                }
            } catch (error) {
                console.error('execCommand 复制失败：', error);
                showPopup('复制失败，请手动复制');
            }
            $tempInput.remove();
        }
    }
})