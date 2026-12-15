<?php

declare(strict_types=1);

it('never disables TLS certificate verification', function (): void {
    $files = new RegexIterator(
        new RecursiveIteratorIterator(new RecursiveDirectoryIterator(dirname(__DIR__, 2).'/src')),
        '/\.php$/',
    );

    $offenders = [];

    foreach ($files as $file) {
        if (preg_match('/[\'"]verify[\'"]\s*=>\s*false|withoutVerifying\(/', (string) file_get_contents((string) $file))) {
            $offenders[] = (string) $file;
        }
    }

    expect(iterator_count($files))->toBeGreaterThan(0)
        ->and($offenders)->toBe([]);
});
